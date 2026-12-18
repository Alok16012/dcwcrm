
'use client'

const IMAGE_URL =
  'https://jeljuaozcpkjuevezvbu.supabase.co/storage/v1/object/public/student-documents/greetings/1797586655011-tnz8pr.png'

const snowflakes = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i * 0.47) % 9}s`,
  duration: `${8 + (i % 8)}s`,
  size: `${3 + (i % 4)}px`,
}))

export function ChristmasBackdrop() {
  return (
    <>
      <div className="christmas-backdrop absolute inset-0 overflow-hidden pointer-events-none">

        {/* Original Christmas artwork */}
        <div
          className="christmas-art absolute inset-0"
          style={{
            backgroundImage: `url("${IMAGE_URL}")`,
          }}
        />

        {/* Christmas heading */}
        <div className="christmas-heading absolute inset-x-0 text-center px-3">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)]">
            Merry Christmas
          </h1>
          <p className="mt-2 text-sm md:text-lg font-medium text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
            Wishing you joy, happiness and success!
          </p>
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
          background: #dceeff;
        }

        .christmas-backdrop {
          z-index: 0;
         background:
    radial-gradient(
      ellipse at 12% 90%,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(255, 255, 255, 0.55) 12%,
      transparent 32%
    ),
    radial-gradient(
      ellipse at 88% 80%,
      rgba(255, 255, 255, 0.9) 0%,
      rgba(255, 255, 255, 0.5) 14%,
      transparent 34%
    ),
    linear-gradient(
      180deg,
      #dceeff 0%,
      #eaf5ff 50%,
      #f7fbff 100%
    );
} 
         
        }

        .christmas-dashboard > :not(.christmas-backdrop) {
          position: relative;
          z-index: 1;
        }

        /* Desktop artwork */
        .christmas-art {
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
        }

        .christmas-heading {
          top: 20px;
        }

        /* Mobile artwork: preserve the complete original image */
        @media (max-width: 767px) {
          .christmas-art {
            background-size: 100% auto;
            background-position: center top;
            background-repeat: no-repeat;
          }

          .christmas-heading {
            top: 14px;
          }

          .christmas-heading h1 {
            font-size: 26px;
          }

          .christmas-heading p {
            font-size: 12px;
            margin-top: 5px;
          }
        }

        .christmas-snow {
          opacity: 0.85;
          animation: christmas-fall linear infinite;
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
