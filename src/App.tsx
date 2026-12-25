import { ClosingSection } from './components/ClosingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeadershipSection } from './components/LeadershipSection';
import { PhasesSection } from './components/PhasesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { RolesSection } from './components/RolesSection';
import { SocialProofSection } from './components/SocialProofSection';
import { BandProvider } from './context/BandContext';

export default function App() {
  return (
    <BandProvider>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <RolesSection />
        <PhasesSection />
        <PhilosophySection />
        <LeadershipSection />
        <SocialProofSection />
        <ClosingSection />
      </main>
      <Footer />
    </BandProvider>
  );
}
