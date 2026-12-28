import { pad } from "@/lib/games";

export type BallState = "idle" | "selected" | "drawn" | "hit" | "miss";

const STATE_CLASS: Record<BallState, string> = {
  idle: "bg-card text-foreground border-border hover:border-game hover:text-game",
  selected: "bg-game text-game-foreground border-game shadow-md",
  drawn: "bg-game text-game-foreground border-game",
  hit: "bg-gold text-gold-foreground border-gold ring-2 ring-foreground/70",
  miss: "bg-muted text-muted-foreground border-border",
};

const SIZE_CLASS = {
  sm: "size-8 text-sm",
  md: "size-11 text-base",
  lg: "size-14 text-xl",
} as const;

export function NumberBall({
  n,
  state = "drawn",
  size = "md",
  pop = false,
  delay = 0,
}: {
  n: number;
  state?: BallState;
  size?: keyof typeof SIZE_CLASS;
  pop?: boolean;
  delay?: number;
}) {
  return (
    <span
      className={`ball-shine inline-flex shrink-0 items-center justify-center rounded-full border font-display font-bold tabular-nums ${SIZE_CLASS[size]} ${STATE_CLASS[state]} ${pop ? "animate-ball-pop" : ""}`}
      style={pop ? { animationDelay: `${delay}ms` } : undefined}
    >
      {pad(n)}
    </span>
  );
}

export function DrawBalls({
  numbers,
  size = "md",
  hitSet,
  pop = false,
}: {
  numbers: number[];
  size?: keyof typeof SIZE_CLASS;
  hitSet?: Set<number> | undefined;
  pop?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {numbers.map((n, i) => (
        <NumberBall
          key={n}
          n={n}
          size={size}
          pop={pop}
          delay={i * 70}
          state={hitSet ? (hitSet.has(n) ? "hit" : "miss") : "drawn"}
        />
      ))}
    </div>
  );
}
