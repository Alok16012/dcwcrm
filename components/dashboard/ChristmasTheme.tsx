
'use client'

const snowflakes = Array.from({ length: 35 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i * 0.47) % 9}s`,
  duration: `${7 + (i % 8)}s`,
  size: `${3 + (i % 4)}px`,
}))

export function ChristmasBackdrop() {
  return (
    <>
      <div className="christmas-backdrop absolute inset-0 overflow-hidden pointer-events-none">
        {/* Winter sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#b9d9f7] via-[#e8f3ff] to-[#ffffff]" />

        {/* Soft winter glow */}
        <div className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 12%, rgba(255,255,255,.95), transparent 65%)'
          }}
        />

        {/* Christmas decorations */}
        <div className="absolute top-3 left-3 md:left-10 text-5xl md:text-7xl opacity-80">
          🎄
        </div>

        <div className="absolute top-3 right-3 md:right-10 text-5xl md:text-7xl opacity-80">
          🎄
        </div>

        {/* Main Christmas heading */}
        <div className="absolute top-16 md:top-20 inset-x-0 text-center px-3">
          <div className="text-3xl md:text-6xl font-serif font-bold tracking-wide text-[#16447c] drop-shadow-sm">
            Merry Christmas
          </div>
          <div className="mt-3 text-sm md:text-lg font-medium text-[#365d85]">
            ✨ May your days be filled with joy, warmth and success ✨
          </div>
          <div className="mt-4 text-4xl md:text-6xl">
            🎅🏻 🎁 🦌 🎁
          </div>
        </div>

        {/* Snow covered ground */}
        <div className="absolute bottom-0 inset-x-0 h-28 md:h-44 bg-gradient-to-t from-white via-white/90 to-transparent" />

        <div className="absolute bottom-3 left-5 text-4xl md:text-6xl">
          🎁
        </div>
        <div className="absolute bottom-5 right-5 text-4xl md:text-6xl">
          🛷
        </div>

        {/* Falling snow */}
        {snowflakes.map((flake, i) => (
          <span
            key={i}
            className="christmas-snow absolute top-[-15px] rounded-full bg-white shadow-sm"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
      </div>

      <style jsx global>{`
        .christmas-dashboard {
          background: #eaf4ff;
        }

        .christmas-dashboard > :not(.christmas-backdrop) {
          position: relative;
          z-index: 1;
        }

        .christmas-backdrop {
          z-index: 0;
        }

        .christmas-snow {
          opacity: 0.85;
          animation-name: christmas-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes christmas-fall {
          0% {
            transform: translate3d(0, -20px, 0);
            opacity: 0;
          }
          15% { opacity: 0.9; }
          85% { opacity: 0.9; }
          100% {
            transform: translate3d(35px, 110vh, 0);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .christmas-snow {
            animation: none;
          }
        }
      `}</style>
    </>
  )
}
