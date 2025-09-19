import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

const Header = () => {
  return (
    <header className="max-w-7xl sm:px-6 mx-auto pt-6 px-4 sticky top-4 z-50">
      <div className="flex shadow-[0_8px_30px_rgba(0,0,0,0.35)] bg-white/5 border-white/10 border rounded-full pt-2 pr-4 pb-2 pl-4 backdrop-blur-md items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <VoteCastLogo />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">
              Browse Polls
            </a>
            <a href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">
              Create Poll
            </a>
            <a href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">
              My Polls
            </a>
            <a href="#" className="text-sm font-medium text-neutral-300 hover:text-white tracking-tight font-geist">
              Results
            </a>
          </nav>
          <Button variant="primary" size="md">
            <span className="font-geist">Create Poll</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Button>
        </div>
      </div>
    </header>
  );
};

const VoteCastLogo = () => {
  return (
    <div className="flex items-center justify-center gap-0.5">
      <span className="text-md font-medium text-white font-geist tracking-tight">Vote</span>
      <span className="text-lg text-white/60 font-geist">×</span>
      <span className="text-md font-medium text-white font-geist tracking-tight">Cast</span>
    </div>
  );
};

export { Header };
