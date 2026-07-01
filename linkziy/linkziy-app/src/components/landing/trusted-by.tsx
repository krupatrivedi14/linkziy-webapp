const companies = ["Northpeak", "Brevix", "Stride", "Helio", "Lumen Labs", "Atlas Coop", "Vexlon", "Karra", "Skyrune", "Folio"];

export function TrustedBy() {
  const loop = [...companies, ...companies];
  return (
    <section className="relative z-[2] mx-auto max-w-[1200px] px-5 pb-14 sm:px-8">
      <p className="mb-6 text-center text-[0.78rem] font-medium uppercase tracking-[0.12em] text-muted-foreground-2">
        Trusted by 2,400+ operators at teams like
      </p>
      <div
        className="relative overflow-hidden"
        style={{ maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)" }}
      >
        <div className="flex w-max animate-marquee items-center gap-14">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-[1.15rem] font-semibold tracking-[-0.01em] text-muted-foreground/60"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
