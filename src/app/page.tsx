import Quiz from '../components/Quiz';
import { Heart } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <header className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center justify-center p-3 bg-pink-500/20 rounded-2xl mb-6 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
            <Heart className="w-10 h-10 text-pink-400 fill-pink-400 animate-pulse" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight text-white">
            Para a minha linda <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-rose-400">Sophia</span> ❤️
          </h1>
        </header>

        <Quiz />
      </div>
    </main>
  );
}
