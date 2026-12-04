import { Component, Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Html,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import {
  Check,
  ChevronDown,
  Grip,
  Rotate3D,
  RotateCcw,
  ZoomIn,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import Breadcrumb from "../common/Breadcrumb";
import PriceDisplay from "../common/PriceDisplay";
import { getProduct, PRODUCTS } from "../../data/products";
import { componentOf } from "../three/sneakerParts";

// High-detail base sneaker used when a product ships no 3D asset of its own.
const BASE_MODEL = "/Seam_XVIII_OG.glb";

function getModelUrl(product, color) {
  const assets = [color, product].filter(Boolean);
  const urls = [];

  assets.forEach((asset) => {
    urls.push(
      asset.model3dUrl,
      asset.model3DUrl,
      asset.modelUrl,
      asset.model_url,
      asset.glbUrl,
      asset.gltfUrl,
      typeof asset.model3d === "string" ? asset.model3d : asset.model3d?.url,
      typeof asset.model3D === "string" ? asset.model3D : asset.model3D?.url
    );
  });
  urls.push(product?.assets?.model3d?.url, product?.assets?.model3d);

  return urls.find((url) => typeof url === "string" && url.trim()) || null;
}

function ModelLoading() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-navy shadow-lg">
        Loading 3D model · {Math.round(progress)}%
      </div>
    </Html>
  );
}

export function ShoeModelLoader({ url }) {
  const { scene } = useGLTF(url);
  const { model, center, scale } = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
      object.material = Array.isArray(object.material)
        ? object.material.map((material) => material.clone())
        : object.material.clone();
    });

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const midpoint = bounds.getCenter(new THREE.Vector3());
    const longestSide = Math.max(size.x, size.y, size.z) || 1;

    return {
      model: clone,
      center: midpoint.multiplyScalar(-1),
      scale: 2.65 / longestSide,
    };
  }, [scene]);

  return (
    <group scale={scale}>
      <primitive object={model} position={center} dispose={null} />
    </group>
  );
}

// Fallback for products with no own 3D model: shows the detailed base sneaker,
// recoloured to the selected product's colour, so EVERY product is still real,
// interactive 3D (rotate/zoom) — never a flat image pretending to be 3D.
export function BaseShoeModel({ colorHex }) {
  const { scene } = useGLTF(BASE_MODEL);
  const { model, center, scale, upperMats } = useMemo(() => {
    const clone = scene.clone(true);
    const mats = [];
    clone.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      const copies = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => m.clone());
      copies.forEach((m, i) => {
        const nm = ((Array.isArray(o.material) ? o.material[i] : o.material)?.name || "").toLowerCase();
        if (componentOf(o.name) === "upper" || nm.includes("leather") || nm.includes("upper")) mats.push(m);
      });
      o.material = Array.isArray(o.material) ? copies : copies[0];
    });
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const mid = bounds.getCenter(new THREE.Vector3());
    const longest = Math.max(size.x, size.y, size.z) || 1;
    return { model: clone, center: mid.multiplyScalar(-1), scale: 2.65 / longest, upperMats: mats };
  }, [scene]);

  useEffect(() => {
    if (colorHex) upperMats.forEach((m) => m.color?.set(colorHex));
  }, [upperMats, colorHex]);

  return (
    <group scale={scale}>
      <primitive object={model} position={center} dispose={null} />
    </group>
  );
}

class ModelErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return (
        <Html center>
          <div className="rounded-xl bg-white/95 px-4 py-3 text-center text-sm text-navy shadow-lg">
            This 3D model could not be loaded.
          </div>
        </Html>
      );
    }

    return this.props.children;
  }
}

export function CentralShoeViewer({ product, color, onDropProduct }) {
  const modelUrl = getModelUrl(product, color);
  const [dragOver, setDragOver] = useState(false);
  const [failedUrl, setFailedUrl] = useState(null);
  const modelAvailable = modelUrl && failedUrl !== modelUrl;

  useEffect(() => {
    setFailedUrl(null);
  }, [modelUrl]);

  const handleDrop = (event) => {
    event.preventDefault();
    setDragOver(false);
    const productId = event.dataTransfer.getData("text/plain");
    if (productId) onDropProduct(productId);
  };

  return (
    <div
      className={`relative isolate aspect-[4/3] min-h-[310px] overflow-hidden rounded-[1.75rem] border bg-gradient-to-br from-white via-[#f7f5f0] to-[#ece8df] shadow-[0_24px_70px_rgba(27,32,42,0.10)] transition-all sm:min-h-[400px] lg:min-h-[490px] ${
        dragOver
          ? "border-terra ring-4 ring-terra/20"
          : "border-line"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDragOver(false);
      }}
      onDrop={handleDrop}
      aria-label="3D shoe viewer. Drop a product here to preview it."
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.95),transparent_58%)]" />
      {product ? (
        <Canvas
          className="!absolute inset-0"
          camera={{ position: [0, 0.15, 4.5], fov: 40 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          shadows
        >
          <ambientLight intensity={1.25} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} castShadow />
          <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#f0d7c6" />
          <Suspense fallback={<ModelLoading />}>
            {modelAvailable ? (
              <ModelErrorBoundary key={modelUrl} onError={() => setFailedUrl(modelUrl)}>
                <ShoeModelLoader url={modelUrl} />
              </ModelErrorBoundary>
            ) : (
              <BaseShoeModel colorHex={color?.hex || product.colors?.[0]?.hex} />
            )}
            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.25}
              scale={4}
              blur={2.4}
              far={2}
              resolution={256}
            />
          </Suspense>
          <OrbitControls
            makeDefault
            enablePan={false}
            enableDamping
            autoRotate
            autoRotateSpeed={0.7}
            minDistance={2.5}
            maxDistance={8}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
          />
        </Canvas>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <p className="text-sm text-ink2">Choose a shoe to preview.</p>
        </div>
      )}

      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy shadow-sm backdrop-blur sm:left-6 sm:top-6">
        <Rotate3D size={15} />
        {modelAvailable ? "Exact 3D model" : "3D preview"}
      </div>
      {product && (
        <div className="pointer-events-none absolute bottom-4 left-4 max-w-[70%] rounded-xl border border-white/70 bg-white/85 px-4 py-3 shadow-sm backdrop-blur sm:bottom-6 sm:left-6">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-ink2">
            {product.brandName}
          </p>
          <p className="mt-0.5 truncate font-heading text-sm font-bold text-navy sm:text-base">
            {product.name}
          </p>
        </div>
      )}
      <div className="pointer-events-none absolute bottom-5 right-5 hidden items-center gap-2 text-xs text-ink2 sm:flex">
        <RotateCcw size={14} /> Drag to rotate <ZoomIn size={14} className="ml-2" /> Scroll to zoom
      </div>
      {dragOver && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-navy/5">
          <span className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xl">
            Drop to preview this shoe
          </span>
        </div>
      )}
    </div>
  );
}

export function DraggableShoeCard({ product, selected, onSelect }) {
  return (
    <button
      type="button"
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", product.id);
        event.dataTransfer.effectAllowed = "copy";
      }}
      onClick={() => onSelect(product)}
      aria-pressed={selected}
      className={`group w-[132px] shrink-0 rounded-2xl border bg-white p-2.5 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:w-[150px] ${
        selected ? "border-terra ring-2 ring-terra/20" : "border-line hover:border-navy/30"
      }`}
    >
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-[#f7f6f3]">
        <img
          src={product.image}
          alt={`${product.brandName} ${product.name}`}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
        {selected && (
          <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-navy text-white">
            <Check size={14} />
          </span>
        )}
        <Grip className="absolute bottom-2 right-2 text-ink2/70" size={15} aria-hidden="true" />
      </div>
      <p className="mt-2 truncate text-[0.6rem] font-semibold uppercase tracking-wider text-ink2">
        {product.brandName}
      </p>
      <p className="mt-0.5 truncate text-xs font-bold text-navy">{product.name}</p>
      <PriceDisplay price={product.price} originalPrice={product.originalPrice} className="mt-1" />
    </button>
  );
}

export function DraggableProductGallery({
  products,
  selectedProduct,
  onSelect,
}) {
  return (
    <section aria-label="Available shoes" className="mt-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-heading text-sm font-bold text-navy">Choose a style</h2>
        <p className="flex items-center gap-1.5 text-[0.68rem] text-ink2">
          <Grip size={14} /> Drag to viewer or tap to select
        </p>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-3">
        {products.map((product) => (
          <DraggableShoeCard
            key={product.id}
            product={product}
            selected={selectedProduct?.id === product.id}
            onSelect={onSelect}
          />
        ))}
        {!products.length && (
          <p className="py-4 text-sm text-ink2">No shoes match these filters.</p>
        )}
      </div>
    </section>
  );
}

export function ProductInformationPanel({
  product,
  color,
  onColorChange,
}) {
  if (!product) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6 text-sm text-ink2">
        No products are available for virtual try-on right now.
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-terra">
        {product.brandName}
      </p>
      <h2 className="mt-1 font-heading text-xl font-extrabold text-navy">
        {product.name}
      </h2>
      <PriceDisplay
        price={product.price}
        originalPrice={product.originalPrice}
        className="mt-3 [&_span:first-child]:text-xl"
      />
      <p className="mt-4 text-sm leading-relaxed text-ink2">{product.description}</p>

      {product.colors?.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-sm font-bold text-navy">
            Color <span className="font-normal text-ink2">· {color?.name}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                title={option.name}
                aria-label={`Select ${option.name}`}
                aria-pressed={color?.name === option.name}
                onClick={() => onColorChange(option)}
                className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                  color?.name === option.name ? "border-terra ring-2 ring-terra/20" : "border-white shadow"
                }`}
                style={{ backgroundColor: option.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {product.sizes?.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-sm font-bold text-navy">Available sizes (UK)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="grid h-9 min-w-9 place-items-center rounded-lg border border-line px-2 text-xs text-ink"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      )}

      {(product.material || product.features?.length > 0) && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-sm font-bold text-navy">Details</p>
          {product.material && <p className="mt-2 text-sm text-ink2">{product.material}</p>}
          {product.features?.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {product.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex gap-2 text-xs leading-relaxed text-ink2">
                  <Check size={14} className="mt-0.5 shrink-0 text-terra" />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <Link to={`/product/${product.id}`} className="btn btn-primary mt-6 w-full">
        View product
      </Link>
    </section>
  );
}

export default function VirtualTryOnSection() {
  const [params] = useSearchParams();
  const initialProduct = getProduct(params.get("product"));
  const [selectedId, setSelectedId] = useState(
    initialProduct?.id || PRODUCTS[0]?.id || ""
  );
  const [gender, setGender] = useState("all");
  const [brand, setBrand] = useState("all");
  const selectedProduct = useMemo(
    () => PRODUCTS.find((product) => product.id === selectedId) || null,
    [selectedId]
  );
  const [color, setColor] = useState(selectedProduct?.colors?.[0] || null);
  const genders = [...new Set(PRODUCTS.map((product) => product.gender).filter(Boolean))];
  const brands = [...new Map(
    PRODUCTS.map((product) => [product.brand, product.brandName]).filter(([slug]) => slug)
  )];
  const filteredProducts = PRODUCTS.filter(
    (product) =>
      (gender === "all" || product.gender === gender) &&
      (brand === "all" || product.brand === brand)
  );

  useEffect(() => {
    const product = getProduct(params.get("product"));
    if (product) setSelectedId(product.id);
  }, [params]);

  useEffect(() => {
    setColor(selectedProduct?.colors?.[0] || null);
  }, [selectedProduct?.id]);

  const selectProduct = (product) => setSelectedId(product.id);
  const selectDroppedProduct = (id) => {
    const product = getProduct(id);
    if (product) setSelectedId(product.id);
  };

  return (
    <div className="container-x py-8 md:py-12">
      <Breadcrumb trail={[{ label: "Virtual Try-On" }]} />
      <header className="mt-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-terra">Find your next pair</p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Make it yours.
          </h1>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-ink2">
          Choose a shoe to explore. Drag it into the viewer or tap to switch styles.
          Rotate and zoom any available 3D model.
        </p>
      </header>

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-8">
        <div className="min-w-0">
          <CentralShoeViewer
            product={selectedProduct}
            color={color}
            onDropProduct={selectDroppedProduct}
          />
          <DraggableProductGallery
            products={filteredProducts}
            selectedProduct={selectedProduct}
            onSelect={selectProduct}
          />
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-sm font-bold text-navy">Browse collection</h2>
              <ChevronDown size={16} className="text-ink2" />
            </div>
            <label className="mt-4 block text-xs font-semibold text-ink2" htmlFor="try-on-gender">
              Collection
            </label>
            <select
              id="try-on-gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-navy outline-none focus:border-terra"
            >
              <option value="all">All collections</option>
              {genders.map((value) => (
                <option key={value} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </option>
              ))}
            </select>
            <label className="mt-3 block text-xs font-semibold text-ink2" htmlFor="try-on-brand">
              Brand
            </label>
            <select
              id="try-on-brand"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-navy outline-none focus:border-terra"
            >
              <option value="all">All brands</option>
              {brands.map(([slug, name]) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </section>

          <ProductInformationPanel
            product={selectedProduct}
            color={color}
            onColorChange={setColor}
          />
          <p className="px-1 text-xs leading-relaxed text-ink2">
            Products without a supplied 3D asset are shown as a clearly labelled image preview.
          </p>
        </aside>
      </div>
    </div>
  );
}

useGLTF.preload(BASE_MODEL);
