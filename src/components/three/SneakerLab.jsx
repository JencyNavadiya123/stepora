import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";
import { componentOf, COMPONENTS, CAMERA_VIEWS } from "./sneakerParts";

const MODEL = "/Seam_XVIII_OG.glb";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded-full border border-white/10 bg-[#10141f]/80 px-4 py-2 text-xs font-medium text-white/75 backdrop-blur">
        Building the 3D sneaker · {Math.round(progress)}%
      </div>
    </Html>
  );
}

function OrbitRing({ radius, speed, tilt, color, baseOpacity = 0.22, pulse = 0 }) {
  const ring = useRef(null);
  const mat = useRef(null);
  useFrame((state, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed;
    if (mat.current && pulse)
      mat.current.opacity = baseOpacity + Math.sin(state.clock.elapsedTime * 1.1 + pulse) * baseOpacity * 0.5;
  });
  return (
    <mesh ref={ring} rotation={[tilt, 0, 0]} position={[0, 0, -1.3]}>
      <torusGeometry args={[radius, 0.006, 8, 180]} />
      <meshBasicMaterial ref={mat} color={color} transparent opacity={baseOpacity} depthWrite={false} />
    </mesh>
  );
}

function Particles({ count = 90, reduceMotion }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 0.8;
    }
    return arr;
  }, [count]);
  useFrame((state, delta) => {
    if (!points.current || reduceMotion) return;
    points.current.rotation.y += delta * 0.015;
    points.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.06;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.027} color="#f4d7be" transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Sneaker({ spread, autoPlay, tint, hovered, selected, onHover, onSelect, reduceMotion }) {
  const source = useGLTF(MODEL).scene;
  const group = useRef(null);
  const amt = useRef(0);

  // Clone once; build a registry grouping meshes by component, cloning materials
  // so each component can be tinted / highlighted independently.
  const { model, registry, unit } = useMemo(() => {
    const clone = source.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const u = size.y || 1;

    const reg = {}; // compKey -> { meshes:[{mesh, original, mats, leatherMats}] }
    clone.traverse((o) => {
      if (!o.isMesh) return;
      // Hide the model's printed brand logos (TonguePrint / HeelPrint) so no
      // baked-in wordmark shows on the shoe.
      if (/print/i.test(o.name)) {
        o.visible = false;
        return;
      }
      o.castShadow = true;
      o.receiveShadow = true;
      const key = componentOf(o.name);
      const mats = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => m.clone());
      const leatherMats = [];
      mats.forEach((m, i) => {
        const origName = (Array.isArray(o.material) ? o.material[i] : o.material)?.name || "";
        const nm = origName.toLowerCase();
        // Tint the main shell: the whole leather upper + collar + tongue (every
        // panel sharing the "Leather_White" material), plus anything a model
        // explicitly names as leather/upper. Lining/laces/sole/stitch stay as
        // they are so it reads like a real colourway.
        const tintable =
          key === "upper" ||
          key === "collar" ||
          key === "tongue" ||
          (nm.includes("leather") && !nm.includes("lining")) ||
          nm.includes("upper");
        if (tintable && m.color) {
          m.userData.baseColor = m.color.clone();
          // Make the colour read clearly: neutralise the near-white base and
          // calm reflections so the chosen hue isn't washed out by the studio env.
          m.metalness = Math.min(m.metalness ?? 0.2, 0.25);
          if (m.roughness != null) m.roughness = Math.min(Math.max(m.roughness, 0.45), 0.8);
          leatherMats.push(m);
        }
        m.userData.baseEmissive = m.emissive ? m.emissive.clone() : new THREE.Color(0, 0, 0);
        m.userData.baseEmissiveIntensity = m.emissiveIntensity ?? 1;
        // Lift reflections so the studio env reads — but keep them calmer on the
        // tinted shell so the chosen colour stays saturated and obvious.
        if ("envMapIntensity" in m) m.envMapIntensity = m.userData.baseColor ? 0.7 : 1.15;
        m.needsUpdate = true;
      });
      o.material = Array.isArray(o.material) ? mats : mats[0];
      (reg[key] ||= { meshes: [] }).meshes.push({
        mesh: o,
        original: o.position.clone(),
        mats,
        leatherMats,
      });
    });
    return { model: clone, registry: reg, unit: u };
  }, [source]);

  // Tint the leather (upper) when the color selector changes. Runs on mount too,
  // so the shoe shows the active colourway immediately.
  useEffect(() => {
    if (!tint) return;
    Object.values(registry).forEach(({ meshes }) =>
      meshes.forEach(({ leatherMats }) =>
        leatherMats.forEach((m) => {
          m.color.set(tint);
          m.needsUpdate = true;
        })
      )
    );
  }, [registry, tint]);

  // Highlight: raise emissive on the active component's materials, reset others.
  useEffect(() => {
    const active = selected || hovered;
    Object.entries(registry).forEach(([key, { meshes }]) => {
      const on = key === active;
      const accent = new THREE.Color(COMPONENTS[key]?.accent || "#d97745");
      meshes.forEach(({ mats }) =>
        mats.forEach((m) => {
          if (!m.emissive) return;
          if (on) {
            m.emissive.copy(accent);
            m.emissiveIntensity = 0.45;
          } else {
            m.emissive.copy(m.userData.baseEmissive);
            m.emissiveIntensity = m.userData.baseEmissiveIntensity;
          }
        })
      );
    });
  }, [registry, hovered, selected]);

  useFrame((state, delta) => {
    // Default idle loop: parts drift apart and reassemble on their own. Any manual
    // control (slider / buttons / selecting a part) sets autoPlay=false and the
    // shoe follows the `spread` value instead.
    const t = state.clock.elapsedTime;
    const target =
      autoPlay && !reduceMotion
        ? 0.5 - 0.5 * Math.cos(t * 0.45) // 0 → 1 → 0, slow breathing
        : spread;
    amt.current = THREE.MathUtils.damp(amt.current, target, 4, delta);
    Object.entries(registry).forEach(([key, { meshes }]) => {
      const off = COMPONENTS[key]?.explode || [0, 0, 0];
      meshes.forEach(({ mesh, original }) => {
        mesh.position.x = original.x + off[0] * unit * amt.current;
        mesh.position.y = original.y + off[1] * unit * amt.current;
        mesh.position.z = original.z + off[2] * unit * amt.current;
      });
    });
    if (group.current && !reduceMotion && amt.current < 0.02) {
      // gentle idle breathing only when assembled (OrbitControls handles rotation)
    }
  });

  return (
    <group ref={group} scale={3.4} position={[0, -0.15, 0]}>
      <primitive
        object={model}
        dispose={null}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(componentOf(e.object.name));
        }}
        onPointerOut={() => onHover(null)}
        onPointerDown={(e) => {
          e.stopPropagation();
          onSelect(componentOf(e.object.name));
        }}
      />
    </group>
  );
}

function Rig({ view, autoRotate }) {
  const { camera } = useThree();
  const controls = useRef(null);
  const target = useRef(null);

  useEffect(() => {
    target.current = CAMERA_VIEWS[view] ? new THREE.Vector3(...CAMERA_VIEWS[view]) : null;
  }, [view]);

  useFrame((_, delta) => {
    const c = controls.current;
    if (!c) return;
    if (target.current) {
      c.enabled = false;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, target.current.x, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, target.current.y, 3.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, target.current.z, 3.5, delta);
      camera.lookAt(0, 0, 0);
      if (camera.position.distanceTo(target.current) < 0.03) {
        target.current = null;
        c.target.set(0, 0, 0);
        c.enabled = true;
        c.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      enableDamping
      autoRotate={autoRotate}
      autoRotateSpeed={1.1}
      minDistance={3}
      maxDistance={9}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 1.6}
    />
  );
}

function Scene({ spread, autoPlay, tint, view, autoRotate, hovered, selected, onHover, onSelect, reduceMotion }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <pointLight position={[-3, 1.5, 2]} color="#d97745" intensity={3.2} distance={9} />
      <pointLight position={[3, 2, -1]} color="#b6c8ed" intensity={2.4} distance={9} />

      {/* Procedural studio lighting — real reflections, no external HDR download. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#0b0e16"]} />
        <Lightformer form="rect" intensity={6} position={[0, 4, 2]} scale={[8, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3} position={[-4, 1, 3]} scale={[3, 4, 1]} color="#ffd9bf" />
        <Lightformer form="rect" intensity={2.5} position={[4, 0.5, -3]} scale={[3, 4, 1]} color="#b6c8ed" />
        <Lightformer form="ring" intensity={2} position={[0, -2, -4]} scale={4} color="#d97745" />
      </Environment>

      <mesh position={[0, 0, -1.6]}>
        <circleGeometry args={[2.3, 64]} />
        <meshBasicMaterial color="#d97745" transparent opacity={0.14} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <OrbitRing radius={1.7} speed={reduceMotion ? 0 : 0.09} tilt={0.5} color="#f4d7be" baseOpacity={0.16} pulse={1.5} />
      <OrbitRing radius={2.0} speed={reduceMotion ? 0 : 0.06} tilt={0.3} color="#d97745" baseOpacity={0.24} pulse={3} />
      <OrbitRing radius={2.35} speed={reduceMotion ? 0 : -0.04} tilt={-0.2} color="#cad4e8" baseOpacity={0.2} />
      <Particles reduceMotion={reduceMotion} />

      <Sneaker
        spread={spread}
        autoPlay={autoPlay}
        tint={tint}
        hovered={hovered}
        selected={selected}
        onHover={onHover}
        onSelect={onSelect}
        reduceMotion={reduceMotion}
      />

      <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={6} blur={2.6} far={3} resolution={256} />
      <Rig view={view} autoRotate={autoRotate} />
    </>
  );
}

export default function SneakerLab(props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 38, position: [3.6, 1.6, 3.8] }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      <Suspense fallback={<Loader />}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL);
