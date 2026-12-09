export function PageHead({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="grid items-end gap-4 border-b border-line pb-6 sm:gap-6 sm:pb-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1
          className={`display text-[clamp(2.4rem,10vw,5.4rem)] ${eyebrow ? "mt-2 sm:mt-3" : ""}`}
        >
          {title}
        </h1>
      </div>
      {lede ? (
        <p className="max-w-md text-[0.95rem] leading-7 text-muted sm:text-lg sm:leading-8 lg:justify-self-end lg:pb-1">
          {lede}
        </p>
      ) : null}
    </header>
  );
}
