import { pad, type Game } from "@/lib/games";

export function NumberGrid({
  game,
  selected,
  onToggle,
  maxed = false,
}: {
  game: Game;
  selected: number[];
  onToggle: (n: number) => void;
  maxed?: boolean;
}) {
  const set = new Set(selected);
  const numbers = Array.from({ length: game.pool }, (_, i) => i + game.first);
  return (
    <div
      data-game={game.id}
      role="group"
      aria-label={`Volante ${game.name}`}
      className="grid gap-1.5 sm:gap-2"
      style={{ gridTemplateColumns: `repeat(${game.cols}, minmax(0, 1fr))` }}
    >
      {numbers.map((n) => {
        const isOn = set.has(n);
        return (
          <button
            key={n}
            type="button"
            aria-pressed={isOn}
            aria-label={`Dezena ${pad(n)}`}
            disabled={!isOn && maxed}
            onClick={() => onToggle(n)}
            className={`ball-shine aspect-square rounded-full border font-display text-sm font-bold tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40 sm:text-lg ${
              isOn
                ? "scale-105 border-game bg-game text-game-foreground shadow-md"
                : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-game hover:text-game"
            }`}
          >
            {pad(n)}
          </button>
        );
      })}
    </div>
  );
}
