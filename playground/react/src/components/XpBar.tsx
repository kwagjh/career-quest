type XpBarProps = {
  current: number;
  max: number;
};

export function XpBar({ current, max }: XpBarProps) {
  return (
    <div className="xp-bar">
      <progress value={current} max={max} aria-label="다음 레벨까지 경험치" />
      <span>
        {current} / {max} XP
      </span>
    </div>
  );
}
