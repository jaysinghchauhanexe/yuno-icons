export function HeroShaderBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 78% 76% at 54% 66%, #aa4219 0%, #7c2c10 48%, rgba(42,13,6,0) 86%), radial-gradient(ellipse 65% 65% at 0% 0%, #2a0d06 0%, rgba(42,13,6,0) 70%), radial-gradient(ellipse 52% 52% at 0% 100%, #2a0d06 0%, rgba(42,13,6,0) 72%), radial-gradient(ellipse 42% 42% at 100% 100%, #3a1408 0%, rgba(42,13,6,0) 68%), linear-gradient(180deg, #431709 0%, #68250c 52%, #421709 100%)",
      }}
    />
  );
}
