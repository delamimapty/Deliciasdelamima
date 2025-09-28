import Link from 'next/link';
import { Instagram } from 'lucide-react';

export default function InstagramFloatingButton() {
  return (
    <>
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <Link
        href="https://www.instagram.com/delamimapty/"
        target="_blank"
        rel="noopener noreferrer"
        className=" hidden md:flex z-50  items-center gap-2 rounded-full border-[#f8d2c6]  px-4 py-2 text-white shadow-lg transition-transform hover:scale-105"
        style={{ animation: 'float 3s ease-in-out infinite' }}
      >
        <Instagram className="h-10 w-10" />
        <span className="font-semibold text-xl tracking-wide uppercase">
         ¡Hay más delicias en Instagram!
        </span>
      </Link>
    </>
  );
}