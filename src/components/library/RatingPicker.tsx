interface Props {
  title: string;
  value: number | null;
  onChange: (rating: number | null) => void;
}

export function RatingPicker({ title, value, onChange }: Props) {
  return (
    <label className="flex items-center gap-3 text-sm font-semibold">
      Your score
      <select
        className="field max-w-36"
        aria-label={`Your score for ${title}`}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value ? Number(event.target.value) : null)}
      >
        <option value="">Not scored</option>
        {Array.from({ length: 10 }, (_, i) => 10 - i).map((n) => (
          <option key={n} value={n}>{n} / 10</option>
        ))}
      </select>
    </label>
  );
}
