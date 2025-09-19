import React from 'react';
import { PollCard } from '@/components/ui/PollCard';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';

const FeaturedPolls = () => {
  const featuredPolls = [
    {
      id: '1',
      title: 'Best Programming Language 2024',
      location: 'Global',
      participants: 12500,
      timeLeft: '2 days left',
      category: 'new',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      isAnonymous: true,
      isTrending: true
    },
    {
      id: '2',
      title: 'Climate Change Action Priority',
      location: 'Worldwide',
      participants: 8500,
      timeLeft: '5 days left',
      category: 'premium',
      image: 'https://images.unsplash.com/photo-1569163139394-de446e5040c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      isAnonymous: false,
      isTrending: false
    },
    {
      id: '3',
      title: 'Remote Work vs Office',
      location: 'Tech Industry',
      participants: 3200,
      timeLeft: '1 day left',
      category: 'open house',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      isAnonymous: true,
      isTrending: true
    }
  ];

  return (
    <section className="max-w-7xl sm:px-6 mt-10 mx-auto mb-8 px-4">
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>
        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl text-neutral-100 font-geist tracking-tighter font-medium">
              Featured Polls
            </h2>
            <Button variant="ghost" size="sm">
              <span className="font-geist">View all</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredPolls.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeaturedPolls };
