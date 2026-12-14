import React, { useState, useEffect } from 'react';
import {
  Headphones,
  BookOpen,
  Settings,
  Flame,
  Zap,
  Check,
  Play,
  Volume2,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { UNITS } from './data/curriculum';
import { getArabicVoices, speakArabic } from './utils/audio';
import LessonPlayer from './components/LessonPlayer';
import GlossaryView from './components/GlossaryView';
import NoteModal from './components/NoteModal';

const STORAGE_KEY = 'arab_duolingo_progress_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return {
    xp: 0,
    streak: 1,
    completedLessons: {}, // { [lessonId]: { count, bestAccuracy } }
    autoPlay: true,
    voiceURI: '',
  };
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [tab, setTab] = useState('learn'); // 'learn' | 'glossary' | 'settings'
  const [activeLesson, setActiveLesson] = useState(null); // { lesson, unitColor }
  const [noteModal, setNoteModal] = useState(null); // { unit, lesson? }
  const [arVoices, setArVoices] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    const refreshVoices = () => {
      setArVoices(getArabicVoices());
    };
    refreshVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }, []);

  const totalLessons = UNITS.reduce((acc, u) => acc + u.lessons.length, 0);
  const completedCount = Object.keys(progress.completedLessons).length;

  const handleLessonComplete = ({ earnedXp, passed, accuracy }) => {
    const lessonId = activeLesson.lesson.id;
    setProgress((prev) => {
      const existing = prev.completedLessons[lessonId];
      const nextCompleted = passed
        ? {
            ...prev.completedLessons,
            [lessonId]: {
              count: (existing?.count || 0) + 1,
              bestAccuracy: Math.max(existing?.bestAccuracy || 0, accuracy),
            },
          }
        : prev.completedLessons;

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        completedLessons: nextCompleted,
      };
    });
    setActiveLesson(null);
  };

  if (activeLesson) {
    return (
      <LessonPlayer
        lesson={activeLesson.lesson}
        unitColor={activeLesson.unitColor}
        voiceURI={progress.voiceURI}
        autoPlay={progress.autoPlay}
        onToggleAutoPlay={() =>
          setProgress((p) => ({ ...p, autoPlay: !p.autoPlay }))
        }
        onComplete={handleLessonComplete}
        onExit={() => setActiveLesson(null)}
      />
    );
  }

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div
          className="sidebar-brand"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 12px 22px',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'var(--green)',
              boxShadow: '0 3px 0 var(--green-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            ع
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 20, color: 'var(--green-dark)', lineHeight: 1.1 }}>
              ArabLingo
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-muted)' }}>
              LATIHAN MENDENGAR
            </div>
          </div>
        </div>

        <button
          className={`nav-item ${tab === 'learn' ? 'active' : ''}`}
          onClick={() => setTab('learn')}
        >
          <Headphones size={22} />
          <span>Belajar</span>
        </button>

        <button
          className={`nav-item ${tab === 'glossary' ? 'active' : ''}`}
          onClick={() => setTab('glossary')}
        >
          <BookOpen size={22} />
          <span>Kamus Audio</span>
        </button>

        <button
          className={`nav-item ${tab === 'settings' ? 'active' : ''}`}
          onClick={() => setTab('settings')}
        >
          <Settings size={22} />
          <span>Suara & Tetapan</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Stats Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            paddingBottom: 18,
            marginBottom: 24,
            borderBottom: '2px solid var(--border)',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-muted)' }}>
            مَهَارَةُ الاِسْتِمَاعِ • Kemahiran Mendengar Bahasa Arab
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 900,
                color: '#FF9600',
              }}
              title="Streak Harian"
            >
              <Flame size={20} fill="#FF9600" />
              <span>{progress.streak}</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 900,
                color: 'var(--blue)',
              }}
              title="Jumlah XP"
            >
              <Zap size={20} fill="var(--blue)" />
              <span>{progress.xp} XP</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 900,
                color: 'var(--green-dark)',
              }}
              title="Pelajaran Selesai"
            >
              <Trophy size={19} />
              <span>
                {completedCount}/{totalLessons}
              </span>
            </div>
          </div>
        </div>

        {/* Tab Views */}
        {tab === 'learn' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {UNITS.map((unit) => (
              <section key={unit.id}>
                {/* Unit Banner */}
                <div
                  style={{
                    background: unit.color,
                    boxShadow: `0 4px 0 ${unit.shadow}`,
                    borderRadius: 20,
                    padding: '18px 22px',
                    color: '#fff',
                    marginBottom: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 900 }}>{unit.title}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, opacity: 0.92 }}>
                      {unit.subtitle}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <button
                      onClick={() => setNoteModal({ unit, lesson: null })}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 14px',
                        borderRadius: 12,
                        border: '2px solid rgba(255,255,255,0.45)',
                        background: 'rgba(255,255,255,0.18)',
                        color: '#fff',
                        fontFamily: 'inherit',
                        fontSize: 13,
                        fontWeight: 900,
                        cursor: 'pointer',
                      }}
                    >
                      <BookOpen size={16} />
                      Nota
                    </button>
                    <div style={{ fontSize: 34 }}>{unit.badge}</div>
                  </div>
                </div>

                {/* Lesson Cards */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 14,
                  }}
                >
                  {unit.lessons.map((lesson, idx) => {
                    const done = progress.completedLessons[lesson.id];
                    return (
                      <div
                        key={lesson.id}
                        style={{
                          border: `2px solid ${done ? unit.color : 'var(--border)'}`,
                          borderRadius: 18,
                          padding: 18,
                          background: done ? '#FCFFF9' : '#fff',
                          boxShadow: `0 4px 0 ${done ? unit.shadow : 'var(--border)'}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: 14,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              marginBottom: 8,
                            }}
                          >
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 900,
                                textTransform: 'uppercase',
                                color: unit.shadow,
                                background: 'var(--surface)',
                                padding: '4px 10px',
                                borderRadius: 999,
                              }}
                            >
                              Pelajaran {idx + 1} • {lesson.items.length} item
                            </span>

                            {done && (
                              <span
                                style={{
                                  width: 26,
                                  height: 26,
                                  borderRadius: '50%',
                                  background: unit.color,
                                  color: '#fff',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                                title={`Terbaik: ${done.bestAccuracy}%`}
                              >
                                <Check size={16} strokeWidth={3} />
                              </span>
                            )}
                          </div>

                          <h3 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 900 }}>
                            {lesson.title}
                          </h3>
                          <p
                            style={{
                              margin: 0,
                              fontSize: 13,
                              color: 'var(--text-muted)',
                              lineHeight: 1.4,
                            }}
                          >
                            {lesson.description}
                          </p>
                        </div>

                        <button
                          className="duo-btn"
                          style={{
                            width: '100%',
                            background: unit.color,
                            color: '#fff',
                            boxShadow: `0 4px 0 ${unit.shadow}`,
                            padding: '11px 16px',
                            fontSize: 14,
                          }}
                          onClick={() =>
                            setNoteModal({ unit, lesson })
                          }
                        >
                          <BookOpen size={16} />
                          Nota &amp; Mula (+{lesson.xp} XP)
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {tab === 'glossary' && <GlossaryView voiceURI={progress.voiceURI} />}

        {tab === 'settings' && (
          <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <h1 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 900 }}>
                Suara & Tetapan Audio
              </h1>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 15 }}>
                Pilih suara Arab terbaik yang tersedia pada pelayar / macOS anda.
              </p>
            </div>

            <div
              style={{
                border: '2px solid var(--border)',
                borderRadius: 18,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <label style={{ fontWeight: 800, fontSize: 15 }}>
                Suara Bahasa Arab (Web Speech API)
              </label>

              {arVoices.length > 0 ? (
                <select
                  value={progress.voiceURI}
                  onChange={(e) =>
                    setProgress((p) => ({ ...p, voiceURI: e.target.value }))
                  }
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: '2px solid var(--border)',
                    fontFamily: 'inherit',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  <option value="">Automatik (Disyorkan)</option>
                  {arVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              ) : (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: '#FFF8DB',
                    border: '2px solid #FFC800',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#7A5900',
                  }}
                >
                  Tiada suara Arab khusus dikesan dalam senarai pelayar, namun mod fallback{' '}
                  <code>ar-SA</code> akan digunakan. Pada macOS, anda boleh muat turun suara Arab
                  (seperti Maged atau Laila) di System Settings → Accessibility → Spoken Content.
                </div>
              )}

              <button
                className="duo-btn duo-btn-blue"
                style={{ alignSelf: 'flex-start' }}
                onClick={() =>
                  speakArabic('اِسْتَمِعْ وَأَعِدْ، أَنَا أَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ', {
                    voiceURI: progress.voiceURI,
                  })
                }
              >
                <Volume2 size={18} />
                Uji Suara Arab
              </button>
            </div>

            <div
              style={{
                border: '2px solid var(--border)',
                borderRadius: 18,
                padding: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>Auto-main audio soalan</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Mainkan audio Arab secara automatik setiap kali soalan baharu muncul.
                </div>
              </div>
              <input
                type="checkbox"
                checked={progress.autoPlay}
                onChange={() =>
                  setProgress((p) => ({ ...p, autoPlay: !p.autoPlay }))
                }
                style={{ width: 22, height: 22, accentColor: 'var(--green)', cursor: 'pointer' }}
              />
            </div>

            <div
              style={{
                border: '2px solid var(--border)',
                borderRadius: 18,
                padding: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>Set semula kemajuan</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Padam XP dan rekod pelajaran yang telah selesai.
                </div>
              </div>
              <button
                className="duo-btn duo-btn-outline"
                onClick={() => {
                  if (window.confirm('Set semula semua XP dan rekod pelajaran?')) {
                    setProgress({
                      xp: 0,
                      streak: 1,
                      completedLessons: {},
                      autoPlay: true,
                      voiceURI: progress.voiceURI,
                    });
                  }
                }}
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>
        )}
      </main>

      {noteModal && (
        <NoteModal
          unit={noteModal.unit}
          lesson={noteModal.lesson}
          voiceURI={progress.voiceURI}
          onClose={() => setNoteModal(null)}
          onStartPractice={
            noteModal.lesson
              ? () => {
                  const target = {
                    lesson: noteModal.lesson,
                    unitColor: noteModal.unit.color,
                  };
                  setNoteModal(null);
                  setActiveLesson(target);
                }
              : null
          }
        />
      )}
    </div>
  );
}
