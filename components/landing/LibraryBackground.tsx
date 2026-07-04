export function LibraryBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark layer */}
      <div className="absolute inset-0 bg-navy-950" />

      {/* Dim library image via SVG pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Bookshelf rows */}
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <g key={row} transform={`translate(0, ${row * 130 + 20})`}>
            {/* Shelf */}
            <rect x="30" y="110" width="1140" height="4" fill="white" rx="2" />

            {/* Books on shelf */}
            {Array.from({ length: 28 }, (_, i) => {
              const bookWidth = 25 + (i * 7) % 30;
              const bookHeight = 70 + (i * 13) % 35;
              const x = 40 + i * 42;
              const shade = 30 + (i * 7) % 40;
              return (
                <g key={i}>
                  {/* Book spine */}
                  <rect
                    x={x}
                    y={110 - bookHeight}
                    width={bookWidth}
                    height={bookHeight}
                    fill={`rgb(${shade + 20},${shade + 10},${shade})`}
                    rx="1.5"
                  />
                  {/* Book pages (top) */}
                  <rect
                    x={x + 2}
                    y={110 - bookHeight + 4}
                    width={bookWidth - 4}
                    height={bookHeight - 8}
                    fill={`rgb(${shade + 40},${shade + 30},${shade + 20})`}
                    rx="0.5"
                    opacity="0.6"
                  />
                </g>
              );
            })}
          </g>
        ))}

        {/* Floating letters — scattered across the background */}
        {[
          { x: 80, y: 200, text: 'ä', size: 24 },
          { x: 250, y: 350, text: 'ö', size: 18 },
          { x: 500, y: 150, text: 'ü', size: 32 },
          { x: 700, y: 450, text: 'ß', size: 28 },
          { x: 900, y: 250, text: 'A', size: 36 },
          { x: 1050, y: 380, text: 'B', size: 20 },
          { x: 150, y: 550, text: 'C', size: 30 },
          { x: 400, y: 600, text: 'D', size: 22 },
          { x: 650, y: 520, text: 'E', size: 26 },
          { x: 850, y: 620, text: 'F', size: 34 },
          { x: 100, y: 700, text: 'G', size: 20 },
          { x: 300, y: 720, text: 'H', size: 28 },
          { x: 550, y: 680, text: 'der', size: 16 },
          { x: 750, y: 730, text: 'die', size: 14 },
          { x: 950, y: 650, text: 'das', size: 16 },
          { x: 1100, y: 710, text: 'und', size: 14 },
          { x: 180, y: 300, text: 'α', size: 22 },
          { x: 620, y: 300, text: 'λ', size: 20 },
          { x: 1020, y: 500, text: 'Ω', size: 26 },
        ].map((item, i) => (
          <text
            key={i}
            x={item.x}
            y={item.y}
            fontSize={item.size}
            fill="white"
            opacity={0.3 + (i % 3) * 0.15}
            fontFamily="serif"
            fontWeight="light"
          >
            {item.text}
          </text>
        ))}

        {/* Reading table silhouette */}
        <g transform="translate(450, 680)" opacity="0.25">
          <rect x="0" y="20" width="300" height="8" fill="white" rx="2" />
          <rect x="40" y="0" width="8" height="28" fill="white" rx="1" />
          <rect x="252" y="0" width="8" height="28" fill="white" rx="1" />
          {/* Open book on table */}
          <rect x="100" y="8" width="100" height="2" fill="white" rx="1" />
          <rect x="100" y="10" width="45" height="12" fill="white" rx="1" opacity="0.5" />
          <rect x="155" y="10" width="45" height="12" fill="white" rx="1" opacity="0.5" />
        </g>

        {/* Lamp glow */}
        <ellipse cx="600" cy="630" rx="80" ry="60" fill="white" opacity="0.03" />
      </svg>

      {/* Radial vignette — darker edges, brighter center */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(6,11,24,0.7) 70%, rgba(6,11,24,0.95) 100%)',
        }}
      />

      {/* Subtle red glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-red-600/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-red-900/8 rounded-full blur-[120px]" />
    </div>
  );
}
