import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="max-w-7xl sm:px-6 mt-10 mr-auto mb-12 ml-auto pr-4 pl-4">
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>

        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          <div className="grid lg:grid-cols-4 gap-10">
            {/* Brand / intro */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <VoteCastLogo />
              </div>
              <p className="text-sm leading-relaxed text-neutral-400 font-geist">
                Secure voting, verified polls, and transparent results. Make your voice heard with confidence.
              </p>
              <Button variant="primary" size="md">
                <span className="font-geist">Contact us</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Button>
              <div className="text-xs text-neutral-500 font-geist">support@votecast.app</div>
            </div>

            {/* Column: Platform */}
            <div className="">
              <h4 className="text-xs tracking-wider text-neutral-300 uppercase font-geist">Platform</h4>
              <ul className="mt-3 space-y-2">
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">About</a></li>
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Features</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Security</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">API</a></li>
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Documentation</a></li>
              </ul>
            </div>

            {/* Column: Tools */}
            <div className="">
              <h4 className="text-xs tracking-wider text-neutral-300 uppercase font-geist">Tools</h4>
              <ul className="mt-3 space-y-2">
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Poll Builder</a></li>
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Analytics</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Templates</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Integrations</a></li>
              </ul>
            </div>

            {/* Column: Support */}
            <div className="">
              <h4 className="text-xs tracking-wider text-neutral-300 uppercase font-geist">Support</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Help Center</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Community</a></li>
                <li><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Contact</a></li>
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Status</a></li>
                <li className=""><a href="#" className="text-sm text-neutral-300 hover:text-white font-geist">Blog</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
            <nav className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-neutral-400 font-geist">
              <a href="#" className="hover:text-neutral-200">Privacy Policy</a>
              <span className="text-neutral-700">|</span>
              <a href="#" className="hover:text-neutral-200">Terms of Service</a>
              <span className="text-neutral-700">|</span>
              <a href="#" className="hover:text-neutral-200">Security</a>
              <span className="text-neutral-700">|</span>
              <a href="#" className="hover:text-neutral-200">Accessibility</a>
              <span className="text-neutral-700">|</span>
              <a href="#" className="hover:text-neutral-200">Sitemap</a>
            </nav>
            <div className="text-[11px] text-neutral-500 font-geist">© 2025 VoteCast, Inc. All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const VoteCastLogo = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xl font-bold text-white font-geist tracking-tight">Vote</span>
      <span className="text-lg text-white/60 font-geist">×</span>
      <span className="text-xl font-bold text-white font-geist tracking-tight">Cast</span>
    </div>
  );
};

export { Footer };
