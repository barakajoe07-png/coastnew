interface CoastbusLogoProps {
  light?: boolean;
  compact?: boolean;
  className?: string;
}

export default function CoastbusLogo({ light = false, compact = false, className = '' }: CoastbusLogoProps) {
  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <img
        src="/coastbus-logo.png"
        alt="Coastbus logo"
        className={`h-auto max-w-full object-contain ${compact ? 'w-20' : 'w-[170px]'} ${light ? 'rounded-sm bg-white px-2 py-1' : ''}`}
      />
    </div>
  );
}
