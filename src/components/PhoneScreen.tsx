/** Basic-phone menu as shown in the Family Planning Navigator prototype. Illustration only, nothing is dialled. */
const MENU = ["HealthDrive", "1 Health check", "2 Wellness", "3 Find a clinic", "4 Talk to a health worker"];
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

const PhoneScreen = () => (
  <figure className="mx-auto w-full max-w-[260px]">
    <div className="rounded-[2.25rem] bg-card border border-border p-4 shadow-2xl" role="img" aria-label="Basic phone showing the HealthDrive menu: 1 Health check, 2 Wellness, 3 Find a clinic, 4 Talk to a health worker">
      <div className="rounded-xl p-4 font-mono text-[13px] leading-6 whitespace-nowrap min-h-[190px]" style={{ backgroundColor: "hsl(80 22% 75%)", color: "hsl(210 30% 8%)" }} aria-hidden="true">
        {MENU.map((line) => <div key={line}>{line}</div>)}
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4" aria-hidden="true">
        {KEYS.map((k) => <div key={k} className="rounded-lg bg-muted text-center py-2 text-foreground font-medium">{k}</div>)}
      </div>
    </div>
    <figcaption className="text-sm text-muted-foreground text-center mt-4">Menu from our prototype</figcaption>
  </figure>
);

export default PhoneScreen;
