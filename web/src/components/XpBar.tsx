type XpBarProps = {
  current: number;
  max: number;
};

export function XpBar({ current, max }: XpBarProps) {
  return (
    <div className="flex items-center gap-2">
      <progress
        value={current}
        max={max}
        aria-label="다음 레벨까지 경험치"
        className="h-4 flex-1 accent-emerald-700"
      />
      <span className="text-sm tabular-nums">
        {current} / {max} XP
      </span>
    </div>
  );
}
