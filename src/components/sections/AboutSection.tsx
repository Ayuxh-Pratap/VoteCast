import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { value: '2,500+', label: 'Active Polls' },
    { value: '28', label: 'Countries' },
    { value: '150+', label: 'Languages' },
    { value: '4.8', label: 'User Rating' }
  ];

  return (
    <section className="max-w-7xl sm:px-6 mt-10 mx-auto mb-8 px-4">
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>

        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Media + Story copy */}
            <div className="lg:col-span-2 space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="People participating in democratic voting" 
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>

              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-white/20"></span>
                  <span className="text-sm text-neutral-300 font-geist">About VoteCast</span>
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl text-neutral-100 font-geist tracking-tight font-medium">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-400 font-geist">
                  VoteCast began with a simple idea: make democratic participation accessible to everyone. What started as a small platform for local community polls has grown into a global network known for security, transparency, and ease of use.
                  From political surveys to business decisions, we enable every voice to be heard through secure, anonymous voting and real-time results.
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-400 font-geist">
                  Today, our platform combines advanced encryption with user-friendly design—so you can participate in democracy with confidence, knowing your vote is secure and your privacy is protected.
                </p>

                <Button variant="ghost" size="sm" className="mt-4">
                  <span className="font-geist">Learn more</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Button>
              </div>
            </div>

            {/* Right: Key stats + secondary card */}
            <div className="lg:col-span-1">
              <ul className="space-y-6 sm:space-y-8">
                {stats.map((stat, index) => (
                  <li key={index}>
                    <div className="text-4xl sm:text-5xl text-neutral-100 font-geist tracking-tight font-medium">
                      {stat.value}
                    </div>
                    <p className="text-[11px] tracking-wider uppercase text-neutral-400 mt-1 font-geist">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="text-xl text-neutral-100 font-geist tracking-tight font-medium">
                  Secure by Design
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400 font-geist">
                  From end-to-end encryption to anonymous voting options, our platform ensures your voice is heard while protecting your privacy.
                </p>
                <Button variant="ghost" size="sm" className="mt-4">
                  <span className="font-geist">Explore security</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { AboutSection };
