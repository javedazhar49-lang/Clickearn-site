export function ClickEarnLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="6"
          fill="#0B1F3A"
          stroke={light ? '#D4AF37' : '#0B1F3A'}
          strokeWidth="1.5"
        />
        <path
          d="M7 19V13.5M11.6 19V10.5M16.2 19V12.5M20.8 19V8"
          stroke="#10B981"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="20.8" cy="8" r="1.4" fill="#D4AF37" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[17px] font-extrabold tracking-[0.04em] ${
            light ? 'text-white' : 'text-[#0B1F3A] dark:text-white'
          }`}
        >
          CLICK EARN
        </span>
      </span>
    </span>
  );
}
