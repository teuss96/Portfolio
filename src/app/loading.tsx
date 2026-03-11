import KineticDotsLoader from "@/components/ui/kinetic-dots-loader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[190] flex items-center justify-center bg-[#04070d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,255,0.12),transparent_28%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_18%,transparent_82%,rgba(255,255,255,0.04))]" />
      <div className="relative flex flex-col items-center gap-4">
        <KineticDotsLoader />
        <span className="text-[10px] uppercase tracking-[0.34em] text-white/42">
          Carregando
        </span>
      </div>
    </div>
  );
}
