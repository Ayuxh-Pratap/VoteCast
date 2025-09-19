import React from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { MapPin, Eye, Heart, Route, Users, Clock } from 'lucide-react';

interface PollCardProps {
  poll: {
    id: string;
    title: string;
    location: string;
    participants: number;
    timeLeft: string;
    category: string;
    image: string;
    isAnonymous: boolean;
    isTrending?: boolean;
    isNew?: boolean;
    isOpenHouse?: boolean;
  };
}

const PollCard: React.FC<PollCardProps> = ({ poll }) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'new':
        return 'bg-cyan-600/90';
      case 'premium':
        return 'bg-indigo-900/90';
      case 'open house':
        return 'bg-white/90 text-indigo-900';
      default:
        return 'bg-blue-600/90';
    }
  };

  const getCategoryText = (category: string) => {
    switch (category.toLowerCase()) {
      case 'new':
        return 'New';
      case 'premium':
        return 'Premium';
      case 'open house':
        return 'Live';
      default:
        return 'Active';
    }
  };

  return (
    <Card>
      <div className="relative aspect-[16/10]">
        <img 
          src={poll.image} 
          alt={poll.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        <div className={`absolute top-3 left-3 text-[11px] font-medium text-white ${getCategoryColor(poll.category)} backdrop-blur-sm rounded-full px-2.5 py-1 border border-white/20 font-geist`}>
          {getCategoryText(poll.category)}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-neutral-100 font-geist">
              {poll.title}
            </h3>
            <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1 font-geist">
              <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
              {poll.location}
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-neutral-100 font-geist flex items-center gap-1">
              <Users className="w-4 h-4" />
              {poll.participants.toLocaleString()}
            </div>
            <div className="text-[11px] text-neutral-400 font-geist flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {poll.timeLeft}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Button variant="ghost" size="sm">
            <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
            {poll.isAnonymous ? 'View poll' : 'Vote now'}
          </Button>
          <button className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-neutral-200 hover:bg-white/10">
            <Heart className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export { PollCard };
