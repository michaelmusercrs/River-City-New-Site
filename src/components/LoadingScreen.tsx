
"use client";

import Logo from './Logo';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-background z-[100] flex items-center justify-center animate-fadeOut">
      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }
        .animate-spin {
          animation: spin 1.5s linear infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-fadeOut {
            animation: fadeOut 2s ease-in-out forwards;
        }
        .logo-container {
            animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
      <div className="logo-container">
        <Logo className="w-32 h-32 animate-spin" />
      </div>
    </div>
  );
}
