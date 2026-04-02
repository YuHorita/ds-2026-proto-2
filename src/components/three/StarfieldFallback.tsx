"use client";

export default function StarfieldFallback() {
  return (
    <div
      className="fixed inset-0 z-0"
      role="img"
      aria-label="Starfield background"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #222431 0%, #1B1D27 60%, #0f1015 100%)",
      }}
    >
      {/* CSS-only static stars */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20% 30%, rgba(240,240,245,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 80% 20%, rgba(240,240,245,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 40% 70%, rgba(240,240,245,0.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 60% 50%, rgba(240,240,245,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 10% 80%, rgba(240,240,245,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 60%, rgba(240,240,245,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 50% 10%, rgba(240,240,245,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 30% 90%, rgba(240,240,245,0.6) 0%, transparent 100%)
          `,
        }}
      />
    </div>
  );
}
