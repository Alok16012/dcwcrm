
'use client'

import { useState } from 'react'

const IMAGE_URL =
  'https://jeljuaozcpkjuevezvbu.supabase.co/storage/v1/object/public/student-documents/greetings/1797586655011-tnz8pr.png'

const snowflakes = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i * 0.47) % 9}s`,
  duration: `${8 + (i % 8)}s`,
  size: `${3 + (i % 4)}px`,
}))

export function ChristmasBackdrop({ name = 'Friend' }: { name?: string }) {
  const [wishOpen, setWishOpen] = useState(false)

  return (
    <>
      <div className="christmas-backdrop absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="christmas-art absolute inset-0"
          style={{ backgroundImage: `url("${IMAGE_URL}")` }}
        />

        <div className="christmas-heading absolute inset-x-0 text-center px-3">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)]">
            Merry Christmas
          </h1>
          <p className="mt-2 text-sm md:text-lg font-medium text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
            Wishing you joy, happiness and success!
          </p>
        </div>
      </div>

      {/* Mobile snowfall */}
      <div className="christmas-snow-layer" aria-hidden="true">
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

      {/* Floating Santa cap button */}
      <button
        type="button"
        onClick={() => setWishOpen(true)}
        aria-label="Open Christmas wishes"
        className="christmas-wish-button"
      >
        🎅🏻
      </button>

      {/* Personalized Christmas popup */}
      {wishOpen && (
        <div
          className="christmas-wish-overlay"
          onClick={() => setWishOpen(false)}
        >
          <div
            className="christmas-wish-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Personalized Christmas greeting"
          >
            <button
              type="button"
              className="christmas-wish-close"
              onClick={() => setWishOpen(false)}
              aria-label="Close greeting"
            >
              ✕
            </button>

            <div className="christmas-wish-art">
              <div className="christmas-wish-sleigh">🎅🏻 🛷 🦌</div>
              <div className="text-5xl mt-3">🎁 ❄️ 🎄</div>
            </div>

            <h2>Merry Christmas!</h2>
            <h3>Dear {name},</h3>
            <p>
              May this Christmas bring happiness, success and endless
              opportunities into your life. Wishing you and your family
              love, peace and joy!
            </p>
            <div className="christmas-wish-footer">
              With warm wishes ❤️
              <br />
              Team Distance Courses Wala
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .christmas-dashboard {
          background: #dceeff;
        }

        .christmas-backdrop {
          z-index: 0;
        }

        .christmas-dashboard > :not(.christmas-backdrop):not(.christmas-snow-layer):not(.christmas-wish-button):not(.christmas-wish-overlay)
        {
          position: relative;
          z-index: 1;
        }

        .christmas-snow-layer {
          display: none;
        }

        @media (max-width: 767px) {
          .christmas-dashboard > .christmas-snow-layer {
            display: block;
            position: absolute;
            inset: 0;
            z-index: 20;
            pointer-events: none;
            overflow: hidden;
          }
        }

        .christmas-art {
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
        }

        .christmas-heading {
          top: 20px;
        }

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

        .christmas-wish-button {
          position: fixed;
          right: 22px;
          bottom: 100px;
          z-index: 90;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: linear-gradient(145deg, #e63946, #a90018);
          border: 3px solid #fff;
          box-shadow: 0 5px 18px rgba(120, 0, 0, .35);
          font-size: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          animation: christmas-button-pulse 2s infinite;
        }

        @keyframes christmas-button-pulse {
          50% { box-shadow: 0 5px 22px rgba(220, 30, 40, .65); }
        }

        .christmas-wish-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(4, 24, 55, .78);
          backdrop-filter: blur(7px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
        }

        .christmas-wish-card {
          position: relative;
          width: 100%;
          max-width: 440px;
          overflow: hidden;
          border-radius: 24px;
          padding: 25px 22px;
          text-align: center;
          color: #16447c;
          background: linear-gradient(#e5f4ff, #fff);
          box-shadow: 0 20px 60px rgba(0, 0, 0, .4);
          animation: christmas-popup-in .4s ease-out;
        }

        @keyframes christmas-popup-in {
          from { opacity: 0; transform: scale(.85) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .christmas-wish-close {
          position: absolute;
          right: 13px;
          top: 13px;
          z-index: 2;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,.9);
          color: #16447c;
          font-size: 18px;
        }

        .christmas-wish-art {
          margin: -25px -22px 20px;
          padding: 42px 10px 25px;
          background:
            linear-gradient(rgba(4, 35, 75, .35), rgba(4, 35, 75, .12)),
            url("${IMAGE_URL}") center / cover;
        }

        .christmas-wish-sleigh {
          font-size: 43px;
          filter: drop-shadow(0 3px 5px rgba(0,0,0,.4));
        }

        .christmas-wish-card h2 {
          font-size: 29px;
          font-weight: 800;
          color: #b51f2b;
          font-family: Georgia, serif;
        }

        .christmas-wish-card h3 {
          margin-top: 12px;
          font-size: 19px;
          font-weight: 700;
        }

        .christmas-wish-card p {
          margin-top: 12px;
          font-size: 15px;
          line-height: 1.7;
          color: #365d85;
        }

        .christmas-wish-footer {
          margin-top: 18px;
          font-weight: 700;
          line-height: 1.8;
          color: #b51f2b;
        }

        @media (max-width: 767px) {
          .christmas-wish-button {
            right: 16px;
            bottom: 90px;
            width: 52px;
            height: 52px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .christmas-wish-button {
            animation: none;
          }
        }
      `}</style>
    </>
  )
}
