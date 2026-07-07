export function Ribbon({ children }: { children: string }) {
  return (
    <div className="absolute -right-11 top-6 z-30 w-40 rotate-45">
      <div className="bg-gradient-to-r from-accent to-accent-secondary py-1 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-[#03040a] shadow-[0_0_20px_rgba(0,212,255,0.6)]">
        {children}
      </div>
    </div>
  );
}
