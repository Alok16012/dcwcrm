'use client'

import { useState } from 'react'
import { X, PartyPopper } from 'lucide-react'
import { GreetingEffectLayer } from '@/components/shared/greetingEffects'

interface NewYearBackdropProps {
  name?: string
  imageUrl: string
  effect?: string
  message?: string | null
}

export function NewYearBackdrop({
  name = 'Friend',
  imageUrl,
  effect = 'confetti',
  message,
}: NewYearBackdropProps) {
  const [wishOpen, setWishOpen] = useState(false)

  return (
    <>
      {/* Full dashboard New Year background */}
      <div className="newyear-backdrop absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="newyear-art absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(4, 18, 55, .12), rgba(4, 18, 55, .08)), url("${imageUrl}")`,
          }}
        />

        {/* Heading — same placement as Christmas */}
        <div className="newyear-heading absolute inset-x-0 text-center px-3">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)]">
            Happy New Year 2027
          </h1>
          <p className="mt-2 text-sm md:text-lg font-medium text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
            Wishing you joy, happiness and success!
          </p>
        </div>

        {/* Animation selected in Greetings */}
        <GreetingEffectLayer effect={effect} />
      </div>

      {/* Floating New Year wish button */}
      <button
        type="button"
        onClick={() => setWishOpen(true)}
        aria-label="Open New Year wishes"
        className="newyear-wish-button"
      >
        <PartyPopper className="w-7 h-7" />
      </button>

      {/* Personalized New Year popup */}
      {wishOpen && (
        <div
          className="newyear-wish-overlay"
          onClick={() => setWishOpen(false)}
        >
          <div
            className="newyear-wish-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Personalized New Year greeting"
          >
            <button
              type="button"
              className="newyear-wish-close"
              onClick={() => setWishOpen(false)}
              aria-label="Close greeting"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              className="newyear-wish-art"
              style={{ backgroundImage: `url("${imageUrl}")` }}
            />

            <h2>Happy New Year 2027!</h2>
            <h3>Dear {name},</h3>

            <p>
              {message ||
                'May this New Year bring happiness, success, good health and endless new opportunities into your life. Wishing you and your family a wonderful year ahead!'}
            </p>

            <div className="newyear-wish-footer">
              With warm wishes ❤️
              <br />
              Team Distance Courses Wala
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .newyear-dashboard {
          background: #071b49;
        }

        .newyear-backdrop {
          z-index: 0;
        }
        @media (min-width: 768px) {
  .newyear-backdrop {
    left: -20px;
    right: -20px;
  }
}

        .newyear-dashboard > :not(.newyear-backdrop):not(.newyear-wish-button):not(.newyear-wish-overlay) {
          position: relative;
          z-index: 1;
        }

        .newyear-art {
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
        }

        .newyear-heading {
          top: 20px;
          z-index: 2;
        }

        .newyear-wish-button {
          position: fixed;
          right: 22px;
          bottom: 100px;
          z-index: 90;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          color: #422006;
          background: linear-gradient(145deg, #fde68a, #f59e0b);
          border: 3px solid white;
          box-shadow: 0 5px 20px rgba(180, 110, 0, .4);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          animation: newyear-button-pulse 2s infinite;
        }

        @keyframes newyear-button-pulse {
          50% {
            box-shadow: 0 5px 24px rgba(251, 191, 36, .75);
            transform: scale(1.05);
          }
        }

        .newyear-wish-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(4, 15, 42, .8);
          backdrop-filter: blur(7px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
        }

        .newyear-wish-card {
          position: relative;
          width: 100%;
          max-width: 440px;
          max-height: 88vh;
          overflow-y: auto;
          border-radius: 24px;
          padding: 25px 22px;
          text-align: center;
          color: #16447c;
          background: linear-gradient(#edf5ff, #fff);
          box-shadow: 0 20px 60px rgba(0, 0, 0, .4);
          animation: newyear-popup-in .4s ease-out;
        }

        @keyframes newyear-popup-in {
          from { opacity: 0; transform: scale(.85) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .newyear-wish-close {
          position: absolute;
          right: 12px;
          top: 12px;
          z-index: 3;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255,255,255,.95);
          color: #16447c;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,.15);
        }

        .newyear-wish-art {
          height: 190px;
          margin: -25px -22px 20px;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .newyear-wish-card h2 {
          font-size: 28px;
          font-weight: 800;
          color: #a66a00;
          font-family: Georgia, serif;
        }

        .newyear-wish-card h3 {
          margin-top: 12px;
          font-size: 19px;
          font-weight: 700;
        }

        .newyear-wish-card p {
          margin-top: 12px;
          font-size: 15px;
          line-height: 1.7;
          color: #365d85;
        }

        .newyear-wish-footer {
          margin-top: 18px;
          font-weight: 700;
          line-height: 1.8;
          color: #a66a00;
        }

        @media (max-width: 767px) {
  /* Keep the New Year artwork limited to the top banner */
  .newyear-dashboard {
    background: #f8fafc;
  }

  .newyear-backdrop {
    bottom: auto;
    height: 56.25vw;
  }

  .newyear-art {
    background-size: cover;
    background-position: center top;
  }

  .newyear-heading {
    top: 14px;
  }

  .newyear-heading h1 {
    font-size: 26px;
  }

  .newyear-heading p {
    font-size: 12px;
    margin-top: 5px;
  }

  .newyear-wish-button {
    right: 16px;
    bottom: 90px;
    width: 52px;
    height: 52px;
  }

  .newyear-wish-card {
    padding: 22px 18px;
  }

  .newyear-wish-art {
    margin: -22px -18px 18px;
    height: 160px;
  }
}

        @media (prefers-reduced-motion: reduce) {
          .newyear-wish-button {
            animation: none;
          }
        }
      `}</style>
    </>
  )
}
