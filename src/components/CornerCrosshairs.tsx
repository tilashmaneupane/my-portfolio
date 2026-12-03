interface CornerCrosshairsProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  allCorners?: boolean;
  zIndex?: boolean;
}

const SIZE_CLASSES = {
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
};

export function CornerCrosshairs({
  variant = 'primary',
  size = 'md',
  allCorners = true,
  zIndex = false,
}: CornerCrosshairsProps) {
  const borderColor = variant === 'primary' ? 'border-primary' : 'border-secondary';
  const sizeClass = SIZE_CLASSES[size];
  const zClass = zIndex ? 'z-10' : '';

  return (
    <>
      <span
        className={`pointer-events-none absolute -top-px -left-px ${sizeClass} border-t-2 border-l-2 ${borderColor} ${zClass}`}
        aria-hidden="true"
      />
      {allCorners && (
        <span
          className={`pointer-events-none absolute -top-px -right-px ${sizeClass} border-t-2 border-r-2 ${borderColor} ${zClass}`}
          aria-hidden="true"
        />
      )}
      {allCorners && (
        <span
          className={`pointer-events-none absolute -bottom-px -left-px ${sizeClass} border-b-2 border-l-2 ${borderColor} ${zClass}`}
          aria-hidden="true"
        />
      )}
      <span
        className={`pointer-events-none absolute -bottom-px -right-px ${sizeClass} border-b-2 border-r-2 ${borderColor} ${zClass}`}
        aria-hidden="true"
      />
    </>
  );
}
