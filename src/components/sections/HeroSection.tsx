import React from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { MapPin, Building2, DollarSign, Bed, Search, Car, Sparkles, Trees, Waves } from 'lucide-react';

const HeroSection = () => {
  const pollTypes = [
    { value: 'any', label: 'Any type' },
    { value: 'political', label: 'Political' },
    { value: 'business', label: 'Business' },
    { value: 'social', label: 'Social' },
    { value: 'educational', label: 'Educational' },
    { value: 'entertainment', label: 'Entertainment' }
  ];

  const timeRanges = [
    { value: '1h', label: 'Last hour' },
    { value: '24h', label: 'Last 24h' },
    { value: '7d', label: 'Last week' },
    { value: '30d', label: 'Last month' }
  ];

  const participantRanges = [
    { value: 'any', label: 'Any size' },
    { value: '10+', label: '10+ participants' },
    { value: '50+', label: '50+ participants' },
    { value: '100+', label: '100+ participants' },
    { value: '500+', label: '500+ participants' }
  ];

  return (
    <section className="max-w-7xl sm:px-6 mt-8 mx-auto mb-8 px-4">
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/70 border-white/10 border rounded-[40px] backdrop-blur">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>

        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          <div className="flex gap-8 items-start">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-500/10 border border-white/10 rounded-full px-3 py-1.5">
                <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
                <span className="font-geist">Global • Verified Polls</span>
              </div>
              <h1 className="text-[6vw] sm:text-[6vw] md:text-[5vw] lg:text-[5vw] leading-[0.95] font-medium text-neutral-100 tracking-tighter font-geist mt-4">
                Find polls that matter to you
              </h1>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-neutral-400 font-geist">
                Discover and participate in polls across various topics. Create your own polls and get real-time results with secure, anonymous voting.
              </p>
            </div>

            <div className="hidden lg:block w-[22rem] pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Building2 className="w-4 h-4 stroke-[1.5]" />
                  <span className="font-geist">Political • Business • Social • Educational</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Search className="w-4 h-4 stroke-[1.5]" />
                  <span className="font-geist">Real-time results</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <MapPin className="w-4 h-4 stroke-[1.5]" />
                  <span className="font-geist">Anonymous voting available</span>
                </div>
                <div className="border-white/10 border-t pt-4">
                  <p className="leading-relaxed text-sm text-neutral-400 font-geist">
                    VoteCast combines secure voting with a seamless experience. Create polls, vote anonymously, and get instant results.
                  </p>
                  <div className="grid grid-cols-3 gap-4 max-w-2xl mt-6">
                    <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                      <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">2.5K+</div>
                      <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">Active Polls</p>
                    </div>
                    <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                      <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">4.8</div>
                      <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">User Rating</p>
                    </div>
                    <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                      <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">150+</div>
                      <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">Countries</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Media panel */}
          <div className="mt-8 relative rounded-[2rem] overflow-hidden border border-white/10 shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 backdrop-blur">
            {/* Glassy overlay and image */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
            </div>
            {/* Premium 4K HD overlay for enhanced visibility, sand-matched to @bg.jpg */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                background: `
                  linear-gradient(
                    to bottom,
                    rgba(232, 210, 180, 0.18) 0%,
                    rgba(232, 210, 180, 0.10) 40%,
                    rgba(0,0,0,0.18) 100%
                  ),
                  linear-gradient(
                    120deg,
                    rgba(255,255,255,0.10) 0%,
                    rgba(232, 210, 180, 0.08) 100%
                  ),
                  url('/bg.jpg')
                `,
                backgroundBlendMode: 'overlay, lighten, soft-light',
                opacity: 0.85,
                filter: 'blur(0.5px) saturate(1.15) contrast(1.08)',
                mixBlendMode: 'soft-light'
              }}
            />
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="People voting and participating in polls" 
              className="w-full h-[52vh] sm:h-[60vh] object-cover opacity-80 z-0"
              style={{
                imageRendering: 'auto'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none z-30" />

            <div className="absolute inset-x-0 bottom-0 sm:p-8 pt-6 pr-6 pb-6 pl-6 z-40">
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-6xl text-white drop-shadow-md font-geist tracking-tighter font-medium">
                  Explore polls that shape opinions
                </h2>
                <p className="mt-2 sm:mt-3 text-white/90 text-base sm:text-lg leading-relaxed drop-shadow-sm font-geist">
                  Search by topic, filter by time, and discover polls that matter. Vote with confidence knowing your privacy is protected.
                </p>
              </div>

              {/* Search controls */}
              <div className="mt-5">
                <div className="w-full">
                  {/* Search Fields */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                    {/* Topic */}
                    <Input
                      placeholder="Search topics..."
                      icon={<Search className="w-4 h-4 stroke-[1.5]" />}
                    />
                    
                    {/* Type */}
                    <Select
                      options={pollTypes}
                      icon={<Building2 className="w-4 h-4 stroke-[1.5]" />}
                    />
                    
                    {/* Time Range */}
                    <Select
                      options={timeRanges}
                      icon={<DollarSign className="w-4 h-4 stroke-[1.5]" />}
                    />
                    
                    {/* Participants */}
                    <Select
                      options={participantRanges}
                      icon={<Bed className="w-4 h-4 stroke-[1.5]" />}
                    />
                    
                    {/* Search Button */}
                    <div className="flex items-stretch">
                      <Button variant="primary" size="lg" className="w-full">
                        <Search className="w-4 h-4 stroke-[1.5]" />
                        <span className="font-geist">Search</span>
                      </Button>
                    </div>
                  </div>

                  {/* Quick filters */}
                  <div className="flex flex-wrap gap-2 mt-3 items-center">
                    <span className="text-xs text-white/50 font-geist">Quick filters:</span>
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-blue-500/10 hover:bg-blue-500/20 rounded-full px-3 py-1.5 border border-white/10 text-blue-200 backdrop-blur-sm transition-all font-geist">
                      <Car className="w-3.5 h-3.5 stroke-[1.5] text-blue-300" />
                      Trending
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-green-500/10 hover:bg-green-500/20 rounded-full px-3 py-1.5 border border-white/10 text-green-200 backdrop-blur-sm transition-all font-geist">
                      <Sparkles className="w-3.5 h-3.5 stroke-[1.5] text-green-300" />
                      New polls
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-yellow-500/10 hover:bg-yellow-500/20 rounded-full px-3 py-1.5 border border-white/10 text-yellow-200 backdrop-blur-sm transition-all font-geist">
                      <Trees className="w-3.5 h-3.5 stroke-[1.5] text-yellow-300" />
                      Local
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-purple-500/10 hover:bg-purple-500/20 rounded-full px-3 py-1.5 border border-white/10 text-purple-200 backdrop-blur-sm transition-all font-geist">
                      <Waves className="w-3.5 h-3.5 stroke-[1.5] text-purple-300" />
                      Anonymous
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { HeroSection };
