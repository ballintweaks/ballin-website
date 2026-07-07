export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-1/4 top-[-10%] h-[45rem] w-[45rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.35)_0%,transparent_65%)] blur-3xl" />
      <div
        className="absolute right-[-15%] top-[10%] h-[38rem] w-[38rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.28)_0%,transparent_65%)] blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-15%] left-[20%] h-[40rem] w-[40rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(0,255,136,0.12)_0%,transparent_65%)] blur-3xl"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
