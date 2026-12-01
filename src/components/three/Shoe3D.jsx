import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/models3d/shoe.glb";

export const FINISHES = {
  matte: { label: "Matte", rough: 0.9, metal: 0.0 },
  balanced: { label: "Balanced", rough: 0.55, metal: 0.1 },
  glossy: { label: "Glossy", rough: 0.18, metal: 0.15 },
  metallic: { label: "Metallic", rough: 0.3, metal: 0.9 },
};

// Apply the chosen design variant, then a live color tint + finish.
export default function Shoe3D({ variantName, tint, finishKey = "balanced" }) {
  const gltf = useGLTF(MODEL);
  const { scene } = gltf;

  useEffect(() => {
    const ext = gltf.userData?.gltfExtensions?.KHR_materials_variants;
    const variants = ext ? ext.variants.map((v) => v.name) : [];
    const vIndex = variants.indexOf(variantName);
    const finish = FINISHES[finishKey] || FINISHES.balanced;

    scene.traverse(async (o) => {
      if (!o.isMesh) return;
      if (!o.userData.originalMaterial) o.userData.originalMaterial = o.material;

      let base = o.userData.originalMaterial;
      const mv = o.userData?.gltfExtensions?.KHR_materials_variants;
      if (mv && vIndex >= 0) {
        const mapping = mv.mappings.find((m) => m.variants.includes(vIndex));
        if (mapping != null) {
          try {
            base = await gltf.parser.getDependency("material", mapping.material);
          } catch {
            base = o.userData.originalMaterial;
          }
        }
      }

      const m = base.clone();
      if ("roughness" in m) {
        m.roughness = finish.rough;
        m.metalness = finish.metal;
      }
      if (tint) m.color = new THREE.Color(tint);
      m.needsUpdate = true;
      o.material = m;
      o.castShadow = true;
    });
  }, [variantName, tint, finishKey, scene, gltf]);

  return <primitive object={scene} />;
}

useGLTF.preload(MODEL);
