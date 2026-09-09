type LogoProps = {
  className?: string;
  title?: string;
};

export function Mark({ className = "w-12 h-14", title = "CALA" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role="img"
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M60 4.5 5 136.5h110L60 4.5ZM36.2 128.2 51.4 82.6l7.6 16.2L71.2 48.5l8.8 20.4 19.6 59.3H36.2Z"
      />
      <path
        d="M51.4 82.6 43 108.4M59 98.8 52.2 118.5M71.2 48.5 63.8 78.2M80 68.9 73.4 92.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M71.2 48.5c2.4 9.5 5.8 22 10.2 36.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-medium tracking-[0.34em] uppercase ${className}`}
    >
      Cala
    </span>
  );
}
