import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Html, useProgress } from "@react-three/drei";
import { RotateCcw, RotateCw, Hand, ShoppingBag, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import Shoe3D, { FINISHES } from "../components/three/Shoe3D";
import { useCart } from "../context/CartContext";
import { inr } from "../utils/format";

const STYLES = [
  { key: "midnight", label: "Midnight" },
  { key: "beach", label: "Beach" },
  { key: "street", label: "Street" },
];

const SWATCHES = [
  { name: "Original", hex: null },
  { name: "Navy", hex: "#1f2a44" },
  { name: "Terracotta", hex: "#d9a07a" },
  { name: "Crimson", hex: "#b5323a" },
  { name: "Forest", hex: "#3f6b43" },
  { name: "Cobalt", hex: "#2f5bd0" },
  { name: "Charcoal", hex: "#2a2d33" },
  { name: "Cream", hex: "#ece7db" },
  { name: "Gold", hex: "#c7a24a" },
];

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 text-navy">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-terra" />
        <p className="text-xs font-semibold">{Math.round(progress)}%</p>
      </div>
    </Html>
  );
}

export default function Customize() {
  const cart = useCart();
  const [style, setStyle] = useState("street");
  const [tint, setTint] = useState(null);
  const [finish, setFinish] = useState("balanced");
  const [custom, setCustom] = useState("#2f5bd0");
  const [auto, setAuto] = useState(true);
  const [autoZoom, setAutoZoom] = useState(false);
  const [added, setAdded] = useState(false);
  const [shoeHovered, setShoeHovered] = useState(false);
  const controlsRef = useRef(null);

  useEffect(() => {
    if (!autoZoom) return undefined;

    let frameId;
    let startTime;
    let baseDistance;
    const animateZoom = (time) => {
      const controls = controlsRef.current;
      if (controls) {
        if (startTime === undefined) startTime = time;
        if (baseDistance === undefined) baseDistance = controls.getDistance();

        const phase = ((time - startTime) / 3600) * Math.PI * 2;
        const distanceScale = 1 - 0.12 * ((1 - Math.cos(phase)) / 2);
        const direction = controls.object.position.clone().sub(controls.target).normalize();
        const distance = Math.min(
          controls.maxDistance,
          Math.max(controls.minDistance, baseDistance * distanceScale)
        );
        controls.object.position.copy(controls.target).addScaledVector(direction, distance);
        controls.update();
      }
      frameId = requestAnimationFrame(animateZoom);
    };

    frameId = requestAnimationFrame(animateZoom);
    return () => cancelAnimationFrame(frameId);
  }, [autoZoom]);

  const reset = () => {
    setStyle("street");
    setTint(null);
    setFinish("balanced");
  };

  const addToBag = () => {
    cart.add(
      {
        id: `custom-${style}-${tint || "orig"}-${finish}`,
        name: `Custom ${STYLES.find((s) => s.key === style)?.label} Build`,
        brandName: "STEPORA Studio",
        price: 9999,
        image: "/products/p2.png",
      },
      { size: 9, color: tint ? "Custom" : "Original" }
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="container-x py-8 md:py-12">
      <Breadcrumb trail={[{ label: "Design Studio" }]} />
      <div className="mt-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-terra">3D Design Studio</p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Build your pair.</h1>
        </div>
        <p className="max-w-md text-sm text-ink2">
          Rotate, zoom and customize a real 3D sneaker. Drag to spin it, scroll to zoom.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* 3D stage */}
        <div className="lg:col-span-7">
          <div
            className="relative aspect-square w-full overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-ivory to-white"
            style={{ cursor: shoeHovered ? "pointer" : "grab" }}
          >
            <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, position: [0, 0, 5] }}>
              <color attach="background" args={["#f4f2ed"]} />
              <Suspense fallback={<Loader />}>
                <Stage environment="city" intensity={0.5} shadows="contact" adjustCamera={0.6}>
                  <Shoe3D
                    variantName={style}
                    tint={tint}
                    finishKey={finish}
                    onHoverChange={setShoeHovered}
                  />
                </Stage>
              </Suspense>
              <OrbitControls
                ref={controlsRef}
                autoRotate={auto}
                autoRotateSpeed={1.6}
                onStart={() => setAutoZoom(false)}
                enablePan={false}
                enableDamping
                minPolarAngle={0.1}
                maxPolarAngle={Math.PI / 1.7}
                minDistance={2.5}
                maxDistance={8}
              />
            </Canvas>

            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[0.65rem] font-semibold text-ink2 backdrop-blur">
              <Hand size={12} /> Drag to rotate · scroll to zoom
            </div>
            {shoeHovered && (
              <div className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-navy/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur">
                STEPORA 3D shoe
              </div>
            )}
            <div className="absolute right-4 top-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAuto((value) => !value)}
                aria-pressed={auto}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/90 px-3 py-1.5 text-xs font-semibold text-navy backdrop-blur hover:border-terra"
              >
                {auto ? <RotateCw size={13} /> : <RotateCcw size={13} />} {auto ? "Spinning" : "Spin"}
              </button>
              <button
                type="button"
                onClick={() => setAutoZoom((value) => !value)}
                aria-pressed={autoZoom}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur transition-colors ${autoZoom ? "border-terra bg-terra text-white" : "border-line bg-white/90 text-navy hover:border-terra"}`}
              >
                {autoZoom ? <ZoomOut size={13} /> : <ZoomIn size={13} />}
                Auto zoom {autoZoom ? "On" : "Off"}
              </button>
            </div>
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 rounded-full border border-line bg-white/90 p-1 shadow-md backdrop-blur">
              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out"
                onClick={() => {
                  setAutoZoom(false);
                  controlsRef.current?.dollyOut(1.2);
                  controlsRef.current?.update();
                }}
                className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-bg"
              >
                <ZoomOut size={17} />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in"
                onClick={() => {
                  setAutoZoom(false);
                  controlsRef.current?.dollyIn(1.2);
                  controlsRef.current?.update();
                }}
                className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-bg"
              >
                <ZoomIn size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="lg:col-span-5">
          <div className="space-y-7 rounded-2xl border border-line bg-white p-6">
            {/* Style */}
            <Block title="Style">
              <div className="grid grid-cols-3 gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setStyle(s.key)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${style === s.key ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </Block>

            {/* Color */}
            <Block title="Color">
              <div className="flex flex-wrap gap-2.5">
                {SWATCHES.map((c) => (
                  <button
                    key={c.name}
                    title={c.name}
                    onClick={() => setTint(c.hex)}
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 transition-transform hover:scale-110 ${tint === c.hex ? "border-terra" : "border-line"}`}
                    style={{ background: c.hex || "conic-gradient(from 180deg, #e11, #e91, #ee1, #1e5, #19e, #61e, #e11)" }}
                  >
                    {c.hex === null && <span className="text-[0.55rem] font-bold text-white drop-shadow">OG</span>}
                  </button>
                ))}
                <label className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border-2 border-line" style={{ background: custom }} title="Custom color">
                  <input
                    type="color"
                    value={custom}
                    onChange={(e) => { setCustom(e.target.value); setTint(e.target.value); }}
                    className="h-0 w-0 opacity-0"
                  />
                  <Sparkles size={13} className="text-white drop-shadow" />
                </label>
              </div>
            </Block>

            {/* Finish */}
            <Block title="Finish">
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(FINISHES).map(([k, f]) => (
                  <button
                    key={k}
                    onClick={() => setFinish(k)}
                    className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${finish === k ? "border-terra bg-terra text-white" : "border-line text-ink hover:border-navy"}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Block>

            <div className="flex items-center justify-between border-t border-line pt-5">
              <div>
                <p className="text-xs text-ink2">Custom build</p>
                <p className="font-heading text-2xl font-extrabold text-navy">{inr(9999)}</p>
              </div>
              <button onClick={reset} className="text-sm font-semibold text-ink2 hover:text-terra">Reset</button>
            </div>

            <button onClick={addToBag} className="btn btn-primary w-full">
              <ShoppingBag size={16} /> {added ? "Added to bag" : "Add custom pair to bag"}
            </button>
            <p className="text-center text-[0.68rem] text-ink2">
              Demo studio — colors tint the whole shoe on this model. Per-part editing (separate upper,
              sole, laces) activates with a segmented 3D model.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <div>
      <p className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-navy">{title}</p>
      {children}
    </div>
  );
}
