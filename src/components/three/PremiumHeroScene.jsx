import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Html, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/Seam_XVIII_OG.glb";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded-full border border-white/10 bg-[#10141f]/80 px-4 py-2 text-xs font-medium text-white/75 backdrop-blur">
        Preparing the 3D edit · {Math.round(progress)}%
      </div>
    </Html>
  );
}

function OrbitRing({ radius, speed, tilt, color, baseOpacity = 0.24, pulse = 0 }) {
  const ring = useRef(null);
  const mat = useRef(null);

  useFrame((state, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed;
    if (mat.current && pulse) {
      mat.current.opacity = baseOpacity + Math.sin(state.clock.elapsedTime * 1.1 + pulse) * baseOpacity * 0.5;
    }
  });

  return (
    <mesh ref={ring} rotation={[tilt, 0, 0]} position={[0, 0.05, -0.95]}>
      <torusGeometry args={[radius, 0.006, 8, 160]} />
      <meshBasicMaterial ref={mat} color={color} transparent opacity={baseOpacity} depthWrite={false} />
    </mesh>
  );
}

// Soft additive glow disc — a cinematic spotlight behind the main sneaker.
function GlowDisc({ reduceMotion }) {
  const mesh = useRef(null);
  useFrame((state) => {
    if (!mesh.current || reduceMotion) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
    mesh.current.scale.set(s, s, 1);
  });
  return (
    <mesh ref={mesh} position={[0, 0.02, -1.2]}>
      <circleGeometry args={[2.1, 64]} />
      <meshBasicMaterial color="#d97745" transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

// Subtle camera drift that follows the pointer — adds parallax depth to the whole scene.
function CameraRig({ pointer, reduceMotion }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    if (reduceMotion) return;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.4, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.current.y * 0.25, 2.5, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Particles({ count = 110, reduceMotion }) {
  const points = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 0.6;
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
      <pointsMaterial
        size={0.028}
        color="#f4d7be"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingShoe({
  source,
  config,
  index,
  selected,
  hovered,
  tint,
  reduceMotion,
  pointer,
  onSelect,
  onHover,
}) {
  const group = useRef(null);
  const drag = useRef(null);
  const appear = useRef(0);
  const { size } = useThree();
  const isSmall = size.width < 560;

  const model = useMemo(() => {
    const clone = source.clone(true);
    clone.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
      const tintMaterial = (material) => {
        const copy = material.clone();
        if (copy.name === "Leather_White") copy.color.set(tint);
        return copy;
      };
      object.material = Array.isArray(object.material)
        ? object.material.map(tintMaterial)
        : tintMaterial(object.material);
    });
    return clone;
  }, [source, tint]);

  useFrame((state, delta) => {
    const object = group.current;
    if (!object) return;

    // Start from collapsed so the entrance grows outward instead of shrinking in.
    if (appear.current === 0) object.scale.setScalar(0.0001);

    // Entrance "pop": ramp 0 → 1 over the first ~0.9s, eased, staggered per shoe.
    if (appear.current < 1) {
      appear.current = Math.min(1, appear.current + delta / 0.9);
    }
    const eased = 1 - Math.pow(1 - appear.current, 3);
    const entrance = reduceMotion ? 1 : eased;

    const spacing = isSmall ? 0.67 : 1;
    const sizeScale = isSmall ? 0.76 : 1;
    const baseX = config.position[0] * spacing;
    const targetZ = config.position[2] + (selected ? 0.48 : 0);
    const targetScale =
      config.scale * sizeScale * (selected ? 1.1 : 0.84) * (hovered ? 1.08 : 1) * entrance;
    const float = reduceMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.8 + config.phase) * 0.07;

    object.position.x = THREE.MathUtils.damp(object.position.x, baseX + pointer.current.x * 0.08, 4, delta);
    object.position.y = THREE.MathUtils.damp(object.position.y, config.position[1] + float, 4, delta);
    object.position.z = THREE.MathUtils.damp(object.position.z, targetZ, 4, delta);

    const nextScale = THREE.MathUtils.damp(object.scale.x, targetScale, 4, delta);
    object.scale.setScalar(nextScale);

    if (!drag.current && !reduceMotion) {
      object.rotation.y += delta * config.spin;
      object.rotation.x = THREE.MathUtils.damp(
        object.rotation.x,
        config.tilt + pointer.current.y * 0.06,
        3,
        delta
      );
      object.rotation.z = THREE.MathUtils.damp(
        object.rotation.z,
        config.tilt * 0.7 + pointer.current.x * 0.04 + (hovered ? 0.035 : 0),
        3,
        delta
      );
    }
  });

  const onPointerDown = (event) => {
    event.stopPropagation();
    onSelect(index);
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      rotationX: group.current.rotation.x,
      rotationY: group.current.rotation.y,
    };
    event.target.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    pointer.current.set(event.pointer.x, event.pointer.y);
    if (!drag.current || !group.current) return;

    group.current.rotation.y = drag.current.rotationY + (event.clientX - drag.current.x) * 0.012;
    group.current.rotation.x = drag.current.rotationX + (event.clientY - drag.current.y) * 0.009;
  };

  const onPointerUp = (event) => {
    drag.current = null;
    event.target.releasePointerCapture?.(event.pointerId);
  };

  return (
    <group ref={group} position={config.position}>
      <primitive
        object={model}
        dispose={null}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(index);
        }}
        onPointerOut={() => onHover(null)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(index);
        }}
      />
    </group>
  );
}

function Scene({ shoes, selectedIndex, hoveredIndex, selectedColor, reduceMotion, onSelect, onHover }) {
  const { scene } = useGLTF(MODEL);
  const pointer = useRef(new THREE.Vector2());

  return (
    <>
      <ambientLight intensity={1.25} />
      <directionalLight
        position={[3.5, 5, 4]}
        intensity={3.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 1.5, 2]} color="#d97745" intensity={7} distance={8} />
      <pointLight position={[3, 2, -1]} color="#b6c8ed" intensity={5} distance={9} />

      <GlowDisc reduceMotion={reduceMotion} />
      <Particles reduceMotion={reduceMotion} />
      <CameraRig pointer={pointer} reduceMotion={reduceMotion} />

      <OrbitRing radius={1.55} speed={reduceMotion ? 0 : 0.1} tilt={0.5} color="#f4d7be" baseOpacity={0.18} pulse={1.5} />
      <OrbitRing radius={1.8} speed={reduceMotion ? 0 : 0.07} tilt={0.32} color="#d97745" baseOpacity={0.26} pulse={3} />
      <OrbitRing radius={2.15} speed={reduceMotion ? 0 : -0.045} tilt={-0.22} color="#cad4e8" baseOpacity={0.22} pulse={0} />

      {shoes.map((shoe, index) => (
        <FloatingShoe
          key={shoe.label}
          source={scene}
          config={shoe}
          index={index}
          selected={selectedIndex === index}
          hovered={index === hoveredIndex}
          tint={index === selectedIndex ? selectedColor : shoe.tint}
          reduceMotion={reduceMotion}
          pointer={pointer}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}

      <ContactShadows
        position={[0, -0.19, 0]}
        opacity={0.32}
        scale={5}
        blur={2.4}
        far={2.2}
        resolution={256}
      />
    </>
  );
}

export default function PremiumHeroScene(props) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ fov: 40, position: [0, 0, 5.8] }}
      gl={{ alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={<Loader />}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL);
