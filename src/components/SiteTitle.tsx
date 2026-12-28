export function SiteTitle({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  if (words.length < 3) return text;

  return (
    <>
      {words.slice(0, -2).join(" ")} <span>{words.slice(-2).join(" ")}</span>
    </>
  );
}
