import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  MUSICIAN_VIDEOS,
  PHASES,
  ROLES,
  WHATSAPP_NUMBER,
  type PhaseId,
  type RoleId,
} from '../data/content';

interface BandContextValue {
  selectedRole: RoleId | null;
  selectedInstrument: string | null;
  selectedRoleName: string;
  expandedRole: RoleId | null;
  activePhase: PhaseId;
  checklist: [boolean, boolean, boolean];
  allChecked: boolean;
  whatsappMessage: string;
  whatsappHref: string;
  selectRole: (role: RoleId) => void;
  selectInstrument: (instrumentId: string) => void;
  setActivePhase: (phase: PhaseId) => void;
  toggleChecklist: (index: 0 | 1 | 2) => void;
}

const BandContext = createContext<BandContextValue | null>(null);

export function BandProvider({ children }: { children: ReactNode }) {
  const [selectedRole, setSelectedRole] = useState<RoleId | null>(null);
  const [selectedInstrument, setSelectedInstrument] = useState<string | null>(null);
  const [expandedRole, setExpandedRole] = useState<RoleId | null>(null);
  const [activePhase, setActivePhase] = useState<PhaseId>('school');
  const [checklist, setChecklist] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  const selectRole = useCallback((role: RoleId) => {
    if (role === 'musicos') {
      setSelectedRole('musicos');
      setExpandedRole((current) => (current === 'musicos' ? null : 'musicos'));
    } else {
      setSelectedRole((current) => {
        const next = current === role ? null : role;
        return next;
      });
      setExpandedRole(null);
      setSelectedInstrument(null);
    }
    setChecklist((current) => {
      if (current[0]) return current;
      return [true, current[1], current[2]];
    });
  }, []);

  const selectInstrument = useCallback((instrumentId: string) => {
    setSelectedRole('musicos');
    setSelectedInstrument(instrumentId);
    setExpandedRole('musicos');
    setChecklist((current) => {
      if (current[0]) return current;
      return [true, current[1], current[2]];
    });
  }, []);

  const toggleChecklist = useCallback((index: 0 | 1 | 2) => {
    setChecklist((current) => {
      const next: [boolean, boolean, boolean] = [...current];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const selectedRoleName = useMemo(() => {
    if (!selectedRole) return 'Aún por elegir';
    const base = ROLES.find((role) => role.id === selectedRole)?.name ?? 'Aún por elegir';
    if (selectedRole === 'musicos' && selectedInstrument) {
      const instrument = MUSICIAN_VIDEOS.find((v) => v.id === selectedInstrument)?.label;
      if (instrument) return `${base} (${instrument})`;
    }
    return base;
  }, [selectedRole, selectedInstrument]);

  const allChecked = checklist.every(Boolean);

  const whatsappMessage = useMemo(() => {
    const roleLine = selectedRole
      ? `Me interesa el rol de ${selectedRoleName}.`
      : 'Todavía no elijo rol, quiero que me orienten.';
    const phaseLine =
      activePhase === 'school'
        ? 'Quiero empezar en la Escuela de Formación del miércoles.'
        : 'Me interesa la Banda Show Oficial.';
    const readyLine = allChecked
      ? '¡Ya estoy listo para mi primer miércoles en la Escuela!'
      : 'Quiero recibir los detalles para inscribirme.';
    return `¡Hola M.A.B.S. Mérida! Soy nuevo y quiero unirme a la banda. ${roleLine} ${phaseLine} ${readyLine}`;
  }, [selectedRoleName, selectedRole, activePhase, allChecked]);

  const whatsappHref = useMemo(
    () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
    [whatsappMessage],
  );

  const value = useMemo<BandContextValue>(
    () => ({
      selectedRole,
      selectedInstrument,
      selectedRoleName,
      expandedRole,
      activePhase,
      checklist,
      allChecked,
      whatsappMessage,
      whatsappHref,
      selectRole,
      selectInstrument,
      setActivePhase,
      toggleChecklist,
    }),
    [
      selectedRole,
      selectedInstrument,
      selectedRoleName,
      expandedRole,
      activePhase,
      checklist,
      allChecked,
      whatsappMessage,
      whatsappHref,
      selectRole,
      selectInstrument,
      toggleChecklist,
    ],
  );

  return <BandContext.Provider value={value}>{children}</BandContext.Provider>;
}

export function useBand(): BandContextValue {
  const context = useContext(BandContext);
  if (!context) {
    throw new Error('useBand must be used inside BandProvider');
  }
  return context;
}

export function phaseSchedule(phase: PhaseId): string {
  return PHASES[phase].schedule;
}
