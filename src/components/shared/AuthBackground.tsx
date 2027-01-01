
import BrandLogo from "./BrandLogo";

type AuthBackgroundProps = {
  children: React.ReactNode;
};

export default function AuthBackground({ children }: AuthBackgroundProps) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#0b090f] font-sans text-white">
      <div
        className="auth-bg-pan absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/auth-bg-warm.png')" }}
      />

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="auth-layer-one absolute left-[-10%] top-[-20%] h-[80%] w-[80%] rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="auth-layer-two absolute bottom-[-10%] right-[-10%] h-[70%] w-[70%] rounded-full bg-orange-500/5 blur-[160px]" />
      </div>

      <div className="auth-noise pointer-events-none absolute inset-0 z-[1]" />

      <nav className="relative z-10 px-6 py-5">
        <BrandLogo />
      </nav>

      <main className="relative z-10 flex flex-grow items-center justify-center px-4 pb-32">
        <div className="w-full max-w-[440px]">{children}</div>
      </main>
    </div>
  );
}