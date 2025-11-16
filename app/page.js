export default function Page() {
  return (
    <main className="page">
      <section className="scene">
        <div className="sky">
          <div className="sun" />
          <div className="cloud cloud-one" />
          <div className="cloud cloud-two" />
        </div>
        <div className="wing-wrapper">
          <svg
            className="wing"
            viewBox="0 0 800 400"
            role="img"
            aria-labelledby="wingTitle wingDesc"
          >
            <title id="wingTitle">Solar-powered flying wing aircraft</title>
            <desc id="wingDesc">
              A futuristic blended wing aircraft with blue solar cells across its
              surface gliding through the sky.
            </desc>
            <defs>
              <linearGradient id="wing-gradient" x1="0%" x2="100%" y1="50%" y2="50%">
                <stop offset="0%" stopColor="#4b5fd2" />
                <stop offset="40%" stopColor="#4bd2b1" />
                <stop offset="100%" stopColor="#61dafb" />
              </linearGradient>
              <linearGradient id="solar-cell" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0e1c45" />
                <stop offset="100%" stopColor="#102a73" />
              </linearGradient>
              <filter id="wing-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur" />
                <feOffset dx="0" dy="24" result="offsetBlur" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.25" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode in="offsetBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <pattern
                id="cell-pattern"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <rect width="36" height="36" fill="url(#solar-cell)" />
                <rect width="36" height="36" fill="none" stroke="#53f7ff" strokeWidth="2" />
              </pattern>
            </defs>
            <g filter="url(#wing-shadow)">
              <path
                className="wing-body"
                d="M73 234c129-66 235-101 327-106 92-5 197 19 327 73-34 54-94 92-179 116-85 24-157 26-226 7-69-19-143-48-212-90-30-18-46-40-37-63z"
                fill="url(#wing-gradient)"
              />
              <path
                className="wing-ridge"
                d="M110 240c110-52 202-82 293-88 91-6 181 12 296 54-27 40-75 70-145 90-70 19-130 22-185 11-55-11-120-35-193-70-28-14-47-31-66-49z"
                fill="rgba(255,255,255,0.15)"
              />
            </g>
            <g className="solar-matrix" clipPath="url(#wing-clip)">
              <clipPath id="wing-clip">
                <path d="M73 234c129-66 235-101 327-106 92-5 197 19 327 73-34 54-94 92-179 116-85 24-157 26-226 7-69-19-143-48-212-90-30-18-46-40-37-63z" />
              </clipPath>
            </g>
            <g className="solar-grid">
              {Array.from({ length: 5 }).map((_, row) => (
                <g key={row} transform={`translate(${140 + row * 80} 150)`}>
                  {Array.from({ length: 6 }).map((__, col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={col * 46}
                      y={row * 6 - Math.pow(Math.max(0, row - 2), 2) * 3}
                      width="42"
                      height="70"
                      rx="6"
                      fill="url(#cell-pattern)"
                      opacity={0.8 - row * 0.08 - col * 0.015}
                    />
                  ))}
                </g>
              ))}
            </g>
            <path
              className="cockpit"
              d="M330 218c34-10 64-12 91-6 27 6 39 14 34 24-36-1-71 1-106 6-14-10-19-18-19-24z"
              fill="#12264f"
              opacity="0.75"
            />
            <path
              className="trailing-glow"
              d="M90 238c59 46 135 80 228 102 93 22 182 18 266-13-76 44-171 57-287 38-82-13-157-55-207-109z"
              fill="rgba(127,212,255,0.25)"
            />
          </svg>
        </div>
        <div className="atmosphere">
          <div className="trail trail-left" />
          <div className="trail trail-right" />
        </div>
      </section>
      <section className="copy">
        <h1>Solar Wing Glider</h1>
        <p>
          A concept for an ultra-efficient blended wing aircraft, draped in solar
          arrays that shimmer as it rides thermals high above the clouds.
        </p>
      </section>
    </main>
  );
}
