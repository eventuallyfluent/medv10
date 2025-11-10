import React, { useState, useMemo, useCallback } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import {
  Exercise,
  MeditationMode,
  Distraction,
  Session,
  BreathworkPreset,
  ActiveBreathworkSession,
  JournalEntry
} from './types';
import { DEFAULT_EXERCISES, BREATHWORK_PRESETS } from './constants';
import HomeScreen from './components/HomeScreen';
import MeditationSetupScreen from './components/MeditationSetupScreen';
import SessionScreen from './components/SessionScreen';
import PostSessionNotesScreen from './components/PostSessionNotesScreen';
import HistoryScreen from './components/HistoryScreen';
import AboutScreen from './components/AboutScreen';
import PrivacyScreen from './components/PrivacyScreen';
import BreathworkSetupScreen from './components/BreathworkSetupScreen';
import BreathworkPresetDetailScreen from './components/BreathworkPresetDetailScreen';
import BreathworkSessionScreen from './components/BreathworkSessionScreen';
import ReportsScreen from './components/ReportsScreen';
import AddJournalNoteScreen from './components/AddJournalNoteScreen';
import JournalScreen from './components/JournalScreen';
import { LogoIcon, HomeIcon, DocumentTextIcon, ChartBarIcon, InfoIcon, HistoryIcon } from './components/icons';
import GeneralSafetyModal from './components/GeneralSafetyModal';

export type AppView =
  | 'home'
  | 'meditation_setup'
  | 'breathwork_setup'
  | 'breathwork_preset_detail'
  | 'session_meditation'
  | 'session_breathwork'
  | 'post_session'
  | 'history'
  | 'journal'
  | 'reports'
  | 'about'
  | 'privacy'
  | 'add_journal_note';

// Main App Component
const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [showGlobalSafety, setShowGlobalSafety] = useState(false);
  const [hideGlobalSafetyWarning, setHideGlobalSafetyWarning] = useLocalStorage('hide-global-safety', false);

  const [exercises, setExercises] = useLocalStorage<Exercise[]>('perseus-exercises', DEFAULT_EXERCISES);
  const [sessions, setSessions] = useLocalStorage<Session[]>('perseus-sessions', []);
  const [journalEntries, setJournalEntries] = useLocalStorage<JournalEntry[]>('perseus-journal-entries', []);

  const [activeMeditation, setActiveMeditation] = useState<{
    exercise: Exercise;
    mode: MeditationMode;
    durationSec: number;
  } | null>(null);
  
  const [activeBreathwork, setActiveBreathwork] = useState<ActiveBreathworkSession | null>(null);
  const [pendingSession, setPendingSession] = useState<Session | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<BreathworkPreset | null>(null);

  const allPracticesById = useMemo(() => {
    const map = new Map<string, { name: string }>();
    exercises.forEach(ex => map.set(ex.id, { name: ex.name }));
    BREATHWORK_PRESETS.forEach(p => map.set(p.id, { name: p.name }));
    return map;
  }, [exercises]);

  const lastExercise = useMemo(() => {
    if (sessions.length > 0) {
      const lastSession = [...sessions].sort((a, b) => b.startTimestamp - a.startTimestamp)[0];
      const lastUsedExercise = exercises.find(e => e.id === lastSession.exerciseId);
      if (lastUsedExercise) return lastUsedExercise;
    }
    return exercises.find(e => e.id === 'ex_breath_awareness') || exercises[0] || DEFAULT_EXERCISES[0];
  }, [sessions, exercises]);

  const addExercise = (exerciseData: Omit<Exercise, 'id'>) => {
    const newExercise: Exercise = { ...exerciseData, id: `custom_${Date.now()}` };
    setExercises(prev => [...prev, newExercise]);
  };

  const updateExercise = (updatedExercise: Exercise) => {
    setExercises(prev =>
      prev.map(ex => (ex.id === updatedExercise.id ? updatedExercise : ex))
    );
  };

  const startMeditationSession = (exercise: Exercise, mode: MeditationMode, durationMinutes: number) => {
    setActiveMeditation({ exercise, mode, durationSec: durationMinutes * 60 });
    setView('session_meditation');
  };
  
  const handleMeditationFinish = useCallback((elapsedSeconds: number, distractions: Distraction[]) => {
    if (!activeMeditation) return;
    const newSession: Session = {
      id: `sess_${Date.now()}`,
      exerciseId: activeMeditation.exercise.id,
      startTimestamp: Date.now() - elapsedSeconds * 1000,
      endTimestamp: Date.now(),
      durationSec: Math.round(elapsedSeconds),
      mode: activeMeditation.mode,
      distractions,
    };
    setPendingSession(newSession);
    setActiveMeditation(null);
    setView('post_session');
  }, [activeMeditation]);
  
  const startBreathworkSession = (preset: BreathworkPreset, rounds: number, durationSec: number | null, bandhasEnabled: boolean) => {
    setActiveBreathwork({ preset, rounds, durationSec, bandhasEnabled });
    setView('session_breathwork');
  }

  const handleBreathworkFinish = useCallback((preset: BreathworkPreset, elapsedSeconds: number) => {
    const newSession: Session = {
      id: `sess_${Date.now()}`,
      exerciseId: preset.id,
      startTimestamp: Date.now() - elapsedSeconds * 1000,
      endTimestamp: Date.now(),
      durationSec: Math.round(elapsedSeconds),
      mode: 'COUNT_DOWN',
      distractions: [],
      presetId: preset.id,
      presetName: preset.name,
    };
    setPendingSession(newSession);
    setActiveBreathwork(null);
    setView('post_session');
  }, []);

  const saveSession = (finalSession: Session) => {
    setSessions(prev => [...prev, finalSession]);

    // If there are notes from the session, also create a dedicated journal entry.
    if (finalSession.notes && finalSession.notes.trim().length > 0) {
      const newEntry: JournalEntry = {
        id: `journal_${Date.now()}`,
        timestamp: finalSession.endTimestamp || Date.now(),
        notes: finalSession.notes,
        exerciseId: finalSession.exerciseId,
      };
      setJournalEntries(prev => [newEntry, ...prev]);
    }

    setPendingSession(null);
    setView('history');
  };

  const saveJournalEntry = (notes: string) => {
    const newEntry: JournalEntry = {
      id: `journal_${Date.now()}`,
      timestamp: Date.now(),
      notes,
    };
    setJournalEntries(prev => [...prev, newEntry]);
    setView('journal');
  };
  
  const handleSelectPreset = (preset: BreathworkPreset) => {
    setSelectedPreset(preset);
    setView('breathwork_preset_detail');
  };

  const handleNavigateToBreathwork = () => {
    if (!hideGlobalSafetyWarning) {
      setShowGlobalSafety(true);
    } else {
      setView('breathwork_setup');
    }
  };

  const handleCloseGlobalSafety = (dontShowAgain: boolean) => {
    setShowGlobalSafety(false);
    if (dontShowAgain) {
      setHideGlobalSafetyWarning(true);
    }
    setView('breathwork_setup');
  };


  const renderContent = () => {
    switch (view) {
      case 'home':
        return <HomeScreen onNavigateToMeditation={() => setView('meditation_setup')} onNavigateToBreathwork={handleNavigateToBreathwork} />;
      case 'meditation_setup':
        return <MeditationSetupScreen startSession={startMeditationSession} exercises={exercises} lastExercise={lastExercise} addExercise={addExercise} updateExercise={updateExercise} setView={setView} />;
      case 'breathwork_setup':
        return <BreathworkSetupScreen onSelectPreset={handleSelectPreset} onShowSafety={() => setShowGlobalSafety(true)} />;
      case 'breathwork_preset_detail':
        if (!selectedPreset) { setView('breathwork_setup'); return null; }
        return <BreathworkPresetDetailScreen preset={selectedPreset} onBack={() => setView('breathwork_setup')} onStart={startBreathworkSession} />;
      case 'session_meditation':
        if (!activeMeditation) { setView('meditation_setup'); return null; }
        return <SessionScreen {...activeMeditation} onFinish={handleMeditationFinish} />;
      case 'session_breathwork':
        if (!activeBreathwork) { setView('breathwork_setup'); return null; }
        return <BreathworkSessionScreen activeSession={activeBreathwork} onFinish={handleBreathworkFinish} />;
      case 'post_session':
        if (!pendingSession) { setView('home'); return null; }
        return <PostSessionNotesScreen session={pendingSession} onSave={saveSession} />;
      case 'history':
        return <HistoryScreen sessions={sessions} allPracticesById={allPracticesById} />;
      case 'journal':
        return <JournalScreen journalEntries={journalEntries} setView={setView} allPracticesById={allPracticesById} />;
      case 'add_journal_note':
        return <AddJournalNoteScreen onSave={saveJournalEntry} onCancel={() => setView('journal')} />;
      case 'reports':
        return <ReportsScreen sessions={sessions} allPracticesById={allPracticesById} />;
      case 'about':
        return <AboutScreen startSession={startMeditationSession} exercises={exercises} setView={setView} />;
      case 'privacy':
        return <PrivacyScreen onBack={() => setView('about')} />;
      default:
        return <HomeScreen onNavigateToMeditation={() => setView('meditation_setup')} onNavigateToBreathwork={handleNavigateToBreathwork} />;
    }
  };
  
  const isImmersiveView = view === 'session_meditation' || view === 'session_breathwork';

  return (
    <div className="bg-brand-bg text-brand-text min-h-screen flex flex-col">
      {!isImmersiveView && (
        <header className="flex justify-center items-center p-4 w-full max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <LogoIcon className="w-6 h-6 text-brand-secondary" />
            <span className="text-xl font-bold tracking-wider text-brand-secondary">PERSEUS</span>
          </div>
        </header>
      )}

      <main className="flex-grow flex flex-col p-4 md:p-6 w-full max-w-4xl mx-auto">
        {renderContent()}
      </main>

      {!isImmersiveView && (
        <nav className="sticky bottom-0 bg-brand-surface border-t border-gray-700">
          <div className="flex justify-around max-w-4xl mx-auto">
            <NavButton label="Home" icon={<HomeIcon />} active={view === 'home'} onClick={() => setView('home')} />
            <NavButton label="History" icon={<HistoryIcon />} active={view === 'history'} onClick={() => setView('history')} />
            <NavButton label="Journal" icon={<DocumentTextIcon />} active={view === 'journal'} onClick={() => setView('journal')} />
            <NavButton label="Reports" icon={<ChartBarIcon />} active={view === 'reports'} onClick={() => setView('reports')} />
            <NavButton label="About" icon={<InfoIcon />} active={view === 'about'} onClick={() => setView('about')} />
          </div>
        </nav>
      )}
      
      {showGlobalSafety && <GeneralSafetyModal onClose={handleCloseGlobalSafety} />}
    </div>
  );
};

interface NavButtonProps {
    label: string;
    icon: React.ReactNode;
    active: boolean;
    onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ label, icon, active, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center p-2 w-20 h-16 transition-colors ${active ? 'text-brand-primary' : 'text-brand-text-secondary hover:text-brand-text'}`}>
        <div className="w-6 h-6">{icon}</div>
        <span className="text-xs mt-1">{label}</span>
    </button>
);


export default App;
