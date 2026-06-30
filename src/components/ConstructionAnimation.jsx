import { useState, useEffect } from "preact/hooks";

export default function ConstructionAnimation() {
  const [progress, setProgress] = useState(0);
  const [craneAngle, setCraneAngle] = useState(0);

  useEffect(() => {
    let raf;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const newProgress = Math.min((elapsed % 8000) / 8000, 1);
      setProgress(newProgress);
      setCraneAngle(Math.sin(elapsed / 1000) * 15);
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const floors = 6;
  const builtFloors = Math.floor(progress * floors);
  const currentFloorProgress = progress * floors - builtFloors;

  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full max-w-[500px] max-h-[500px]"
        aria-label="Animación de construcción"
      >
        <defs>
          <linearGradient
            id="buildingGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="100%" stopColor="#1a1a1a" />
          </linearGradient>
          <linearGradient
            id="windowGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="craneGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#737373" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#737373" />
          </linearGradient>
        </defs>

        {/* Ground */}
        <rect x="0" y="360" width="400" height="40" fill="#141414" />
        <line
          x1="0"
          y1="360"
          x2="400"
          y2="360"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeDasharray="8 4"
        />

        {/* Crane tower */}
        <g transform="translate(300, 120)">
          <rect
            x="-10"
            y="0"
            width="20"
            height="240"
            fill="url(#craneGradient)"
          />
          <g transform={`rotate(${craneAngle}, 0, 0)`}>
            <rect
              x="-120"
              y="-8"
              width="240"
              height="16"
              fill="#525252"
              rx="2"
            />
            <line
              x1="0"
              y1="0"
              x2="80"
              y2="120"
              stroke="#a3a3a3"
              strokeWidth="2"
            />
            <circle cx="80" cy="120" r="6" fill="#f59e0b" />
          </g>
        </g>

        {/* Building */}
        <g transform="translate(130, 360)">
          {/* Building base shadow */}
          <rect
            x="-10"
            y="0"
            width="150"
            height="8"
            fill="#000"
            opacity="0.4"
          />

          {/* Completed floors */}
          {Array.from({ length: builtFloors }).map((_, i) => (
            <g key={i} transform={`translate(0, ${-(i + 1) * 45})`}>
              <rect
                x="0"
                y="0"
                width="130"
                height="42"
                fill="url(#buildingGradient)"
                stroke="#3a3a3a"
                strokeWidth="1"
              />
              <rect
                x="15"
                y="10"
                width="24"
                height="22"
                fill="url(#windowGradient)"
                rx="2"
                opacity="0.9"
              />
              <rect
                x="53"
                y="10"
                width="24"
                height="22"
                fill="url(#windowGradient)"
                rx="2"
                opacity="0.9"
              />
              <rect
                x="91"
                y="10"
                width="24"
                height="22"
                fill="url(#windowGradient)"
                rx="2"
                opacity="0.9"
              />
              <line
                x1="0"
                y1="0"
                x2="130"
                y2="0"
                stroke="#f59e0b"
                strokeWidth="2"
                opacity="0.6"
              />
            </g>
          ))}

          {/* Current building floor animation */}
          {builtFloors < floors && (
            <g transform={`translate(0, ${-(builtFloors + 1) * 45})`}>
              <rect
                x="0"
                y={42 - currentFloorProgress * 42}
                width="130"
                height={currentFloorProgress * 42}
                fill="url(#buildingGradient)"
                stroke="#3a3a3a"
                strokeWidth="1"
              />
              {currentFloorProgress > 0.5 && (
                <>
                  <rect
                    x="15"
                    y="10"
                    width="24"
                    height="22"
                    fill="url(#windowGradient)"
                    rx="2"
                    opacity={currentFloorProgress}
                  />
                  <rect
                    x="53"
                    y="10"
                    width="24"
                    height="22"
                    fill="url(#windowGradient)"
                    rx="2"
                    opacity={currentFloorProgress}
                  />
                  <rect
                    x="91"
                    y="10"
                    width="24"
                    height="22"
                    fill="url(#windowGradient)"
                    rx="2"
                    opacity={currentFloorProgress}
                  />
                </>
              )}
            </g>
          )}
        </g>

        {/* Floating block being lifted by crane */}
        <g
          transform={`translate(260, ${120 + Math.sin(progress * Math.PI * 2) * 10})`}
        >
          <rect
            x="0"
            y="0"
            width="30"
            height="20"
            fill="#3a3a3a"
            stroke="#f59e0b"
            strokeWidth="1"
            opacity={builtFloors < floors ? 1 : 0}
          />
        </g>

        {/* Progress percentage */}
        <text
          x="200"
          y="390"
          textAnchor="middle"
          fill="#f59e0b"
          fontSize="14"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          {Math.round(progress * 100)}% completado
        </text>
      </svg>

      {/* Glow effect */}
      <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-amber-500/5 to-transparent" />
    </div>
  );
}
