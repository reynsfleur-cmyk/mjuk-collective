import {HeroSection} from '../components/HeroSection';
import {PhilosophySection} from '../components/PhilosophySection';
import {ToolsSection} from '../components/ToolsSection';
import {ValuesSection} from '../components/ValuesSection';
import type {NavItem} from '../config/links';

interface HomePageProps {
  onNavigate: (id: NavItem['id']) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <main id="main-content" className="flex-1">
      <HeroSection onExploreTools={() => onNavigate('tools')} />
      <ToolsSection />
      <PhilosophySection />
      <ValuesSection />
    </main>
  );
}
