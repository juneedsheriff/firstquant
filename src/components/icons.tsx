type IconProps = { className?: string };

/** Shared mark: square corners, so these don’t read as a stock rounded icon set. */
function Mark({ className = "size-4", children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}

const stroke = { stroke: "currentColor", strokeWidth: 1.5 } as const;

export function ArrowIcon({ className = "size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" }: IconProps) {
  return (
    <Mark className={className}>
      <path {...stroke} d="M5 15 L15 5" />
      <path {...stroke} d="M8 5 H15 V12" />
    </Mark>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <Mark className={className}>
      <path {...stroke} d="M15 10 H5" />
      <path {...stroke} d="M9 6 L5 10 L9 14" />
    </Mark>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-5"}>
      <path {...stroke} d="M3 7 H17" />
      <path {...stroke} d="M3 13 H12" />
    </Mark>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-5"}>
      <path {...stroke} d="M5 5 L15 15" />
      <path {...stroke} d="M15 5 L5 15" />
    </Mark>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-3.5"}>
      <path {...stroke} d="M4 10.5 L8 14.5 L16 5.5" />
    </Mark>
  );
}

export function CheckCircleIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-12"}>
      <circle {...stroke} cx="10" cy="10" r="7.25" />
      <path {...stroke} d="M6.5 10.2 L9 12.7 L13.8 7.2" />
    </Mark>
  );
}

export function SpinnerIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-4"}>
      <path {...stroke} d="M10 3 A7 7 0 0 1 17 10" />
    </Mark>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-5"}>
      <rect {...stroke} x="3" y="5" width="14" height="10" />
      <path {...stroke} d="M3.5 6 L10 11 L16.5 6" />
    </Mark>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-5"}>
      <path {...stroke} d="M6 3.5 H8.5 L9.5 7 L7.8 8.2 C8.6 10.2 9.8 11.4 11.8 12.2 L13 10.5 L16.5 11.5 V14 C16.5 15 15.6 16 14.4 15.7 C8.8 14.4 5.6 11.2 4.3 5.6 C4 4.4 5 3.5 6 3.5 Z" />
    </Mark>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <Mark className={className ?? "size-5"}>
      <path {...stroke} d="M10 17.5 C10 17.5 4.5 12 4.5 8.2 A5.5 5.5 0 0 1 15.5 8.2 C15.5 12 10 17.5 10 17.5 Z" />
      <circle {...stroke} cx="10" cy="8.2" r="1.6" />
    </Mark>
  );
}
