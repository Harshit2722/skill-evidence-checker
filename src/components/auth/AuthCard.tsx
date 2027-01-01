
type AuthCardProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="space-y-7 rounded-[2rem] border border-white/10 bg-[#1a181e]/80 px-7 py-7 shadow-2xl backdrop-blur-xl sm:px-10">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl leading-none font-bold tracking-tight text-white">
          {title}
        </h1>
        <p className="text-[11px] font-medium text-white/60">{subtitle}</p>
      </div>

      {children}
    </div>
  );
}