type TagProps = {
  label: string;
  selected: boolean;
  onToggle: () => void;
  disabled?: boolean;
};

export function Tag({ label, selected, onToggle, disabled = false }: TagProps) {
  return (
    <button className="tag" type="button" aria-pressed={selected} onClick={onToggle} disabled={disabled}>
      {label}
    </button>
  );
}
