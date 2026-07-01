export function AmbientBlobs() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[180px] left-1/2 z-0 h-[760px] w-[1100px] max-w-[120vw] -translate-x-1/2 animate-blob blur-[20px]"
        style={{
          background: "radial-gradient(closest-side, rgba(124,92,255,.28), rgba(124,92,255,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-160px] top-[120px] z-0 h-[620px] w-[620px] blur-[20px]"
        style={{
          background: "radial-gradient(closest-side, rgba(54,226,180,.16), rgba(54,226,180,0) 70%)",
          animation: "lkz-blob 28s ease-in-out infinite reverse",
        }}
      />
    </>
  );
}
