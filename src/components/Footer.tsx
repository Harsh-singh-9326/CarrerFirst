import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-red-500 fill-current" />
            <p className="text-slate-300">
              Built with care for freshers starting their tech journey
            </p>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <p className="text-slate-500 text-sm">
              Your gateway to professional career tools - completely free, forever.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
