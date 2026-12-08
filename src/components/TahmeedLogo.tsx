interface TahmeedLogoProps {
  light?: boolean;
  compact?: boolean;
  className?: string;
}

export default function TahmeedLogo({ light = false, compact = false, className = '' }: TahmeedLogoProps) {
  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <img
        src="/tahmeed-logo.svg"
        alt="Tahmeed logo"
        className={`h-auto max-w-full object-contain ${compact ? 'w-28' : 'w-[210px]'} ${light ? 'rounded-sm bg-white px-2 py-1' : ''}`}
      />
    </div>
  );
}
