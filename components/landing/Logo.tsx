export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {/* Book/globe icon */}
      <svg
        className="w-10 h-10 sm:w-12 sm:h-12"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Open book shape */}
        <path
          d="M20 8C20 8 16 4 8 6V30C16 28 20 32 20 32V8Z"
          fill="url(#book-left)"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-teal-500"
        />
        <path
          d="M20 8C20 8 24 4 32 6V30C24 28 20 32 20 32V8Z"
          fill="url(#book-right)"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-teal-600"
        />
        {/* Globe lines across both pages */}
        <ellipse cx="20" cy="18" rx="8" ry="5" stroke="currentColor" strokeWidth="0.8" className="text-red-400/60" fill="none" />
        <path d="M14 16C16 14 24 14 26 16" stroke="currentColor" strokeWidth="0.6" className="text-red-400/40" fill="none" />
        <path d="M13 20C16 22 24 22 27 20" stroke="currentColor" strokeWidth="0.6" className="text-red-400/40" fill="none" />
        {/* Spine line */}
        <line x1="20" y1="8" x2="20" y2="32" stroke="currentColor" strokeWidth="1.5" className="text-teal-500" />

        <defs>
          <linearGradient id="book-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="book-right" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
      {/* Brand name */}
      <span
        className="font-extrabold tracking-tight text-white text-2xl sm:text-3xl"
        style={{ fontFamily: "var(--font-cinzel), serif" }}
      >
        <span className="text-teal-500">Idi</span>
        <span className="text-white">oma</span>
      </span>
    </span>
  );
}
