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
        <hr className="container hero-divider" aria-hidden="true" />
        <RolesSection />
        <PhasesSection />
        <PhilosophySection />
        <LeadershipSection />
        <SocialProofSection />
        <ClosingSection />
      </main>
      <div className="mobile-schedules" aria-label="Horarios de la banda">
        <span>
          <strong>Escuela:</strong> Miércoles 2:00 – 4:00 PM
        </span>
        <span>
          <strong>Banda Show:</strong> Jueves a Sábado 2:00 – 5:00 PM
        </span>
      </div>
      <Footer />
    </BandProvider>
  );
}
