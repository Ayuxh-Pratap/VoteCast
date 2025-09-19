import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedPolls } from '@/components/sections/FeaturedPolls';
import { AboutSection } from '@/components/sections/AboutSection';

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <FeaturedPolls />
      <AboutSection />
    </Layout>
  );
}