'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';

export default function SelectSection() {
  const router = useRouter();

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat text-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(4,16,37,0.92) 0%, rgba(0, 32, 86, 0.85) 50%, rgba(28,103,255,0.25) 100%), url('/bkg1.jpg')",
      }}
    >
      {/* Animasi glowing background */}
      <div className="absolute w-72 h-72 bg-blue-600/30 blur-[120px] animate-pulseSlow"></div>

      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20 animate-fadeSlideUp">

        {/* Tombol Kembali */}
        <button
          type="button"
          onClick={() => router.push('/homepage')}
          className="absolute top-5 left-5 bg-blue-600/80 hover:bg-blue-700 text-white font-semibold p-3 rounded-full shadow-md transition hover:scale-110 active:scale-95 animate-fade"
        >
          <IoArrowBack size={20} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-6 animate-fadeDelay">
          <img
            src="/imhere1.png"
            alt="IM HERE"
            className="h-32 w-auto drop-shadow-xl animate-float"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold mb-8 text-center text-blue-300 drop-shadow-sm animate-fadeDelay">
          Select <span className="text-blue-400">Section</span>
        </h2>

        {/* Buttons */}
        <div className="flex flex-col gap-4 animate-fadeDelay2">
          <Link href="/Admin">
            <button className="w-full bg-blue-600/90 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-blue-500/30 transition transform hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97]">
              ADMIN
            </button>
          </Link>

          <Link href="/User">
            <button className="w-full bg-blue-600/90 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-blue-500/30 transition transform hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97]">
              USER
            </button>
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-white/60 animate-fadeDelay3">
          Presented by <span className="text-blue-300">Z-Code</span>
        </div>
      </div>

      {/* Animasi tambahan */}
      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.9s ease-out forwards;
        }
        @keyframes fade {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade { animation: fade 1s ease-out; }
        .animate-fadeDelay { animation: fade 1.4s ease-out; }
        .animate-fadeDelay2 { animation: fade 1.7s ease-out; }
        .animate-fadeDelay3 { animation: fade 1.9s ease-out; }

        @keyframes pulseSlow {
          0%,100% { opacity: .45; }
          50% { opacity: .25; }
        }
        .animate-pulseSlow {
          animation: pulseSlow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
