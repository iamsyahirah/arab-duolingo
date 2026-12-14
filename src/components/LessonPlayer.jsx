import React, { useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  Turtle,
  X,
  Heart,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { generateExercises } from '../data/curriculum';
import { speakArabic, stopSpeaking, playSfx } from '../utils/audio';

export default function LessonPlayer({
  lesson,
  unitColor,
  voiceURI,
  autoPlay,
  onToggleAutoPlay,
  onComplete,
  onExit,
}) {
  const [exercises] = useState(() => generateExercises(lesson));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [arrangedTiles, setArrangedTiles] = useState([]);
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'
  const [hearts, setHearts] = useState(5);
  const [correctCount, setCorrectCount] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hideArabic, setHideArabic] = useState(true); // Listening-first mode!
  const [finished, setFinished] = useState(false);

  const exercise = exercises[currentIdx];
  const progress = ((currentIdx + (status !== 'idle' ? 1 : 0)) / exercises.length) * 100;

  const playTargetAudio = useCallback(
    (slow = false) => {
      if (!exercise) return;
      speakArabic(exercise.target.ar, {
        rate: slow ? 0.58 : 0.92,
        voiceURI,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    },
    [exercise, voiceURI]
  );

  // Auto-play audio when moving to a new question
  useEffect(() => {
    if (finished || !exercise) return;
    if (autoPlay) {
      const timer = setTimeout(() => {
        playTargetAudio(false);
      }, 220);
      return () => clearTimeout(timer);
    }
    return () => stopSpeaking();
  }, [currentIdx, finished, autoPlay, exercise, playTargetAudio]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleCheck = useCallback(() => {
    if (!exercise || status !== 'idle') return;

    let isCorrect = false;
    if (exercise.type === 'listen-arrange') {
      const userSentence = arrangedTiles.map((t) => t.text).join(' ');
      const targetSentence = exercise.correctWords.join(' ');
      isCorrect = userSentence === targetSentence;
    } else {
      isCorrect = selectedOption?.ar === exercise.target.ar;
    }

    if (isCorrect) {
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      playSfx('correct');
    } else {
      setStatus('wrong');
      setHearts((h) => Math.max(0, h - 1));
      playSfx('wrong');
    }
  }, [exercise, status, arrangedTiles, selectedOption]);

  const handleNext = useCallback(() => {
    if (currentIdx + 1 >= exercises.length || hearts === 0) {
      setFinished(true);
      if (hearts > 0) {
        playSfx('complete');
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      }
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelectedOption(null);
    setArrangedTiles([]);
    setStatus('idle');
  }, [currentIdx, exercises.length, hearts]);

  // Keyboard shortcuts: 1-4 for options, Enter to check/continue, R to replay
  useEffect(() => {
    const onKeyDown = (e) => {
      if (finished) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (status === 'idle') {
          if (
            (exercise?.type === 'listen-arrange' && arrangedTiles.length > 0) ||
            (exercise?.type !== 'listen-arrange' && selectedOption)
          ) {
            handleCheck();
          }
        } else {
          handleNext();
        }
      } else if (e.key.toLowerCase() === 'r') {
        playTargetAudio(false);
      } else if (['1', '2', '3', '4'].includes(e.key) && status === 'idle' && exercise?.options) {
        const opt = exercise.options[Number(e.key) - 1];
        if (opt) {
          playSfx('tap');
          setSelectedOption(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, status, exercise, arrangedTiles, selectedOption, handleCheck, handleNext, playTargetAudio]);

  if (finished) {
    const passed = hearts > 0;
    const accuracy = Math.round((correctCount / exercises.length) * 100);
    const earnedXp = passed ? lesson.xp + (hearts === 5 ? 5 : 0) : Math.max(5, correctCount * 2);

    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          background: '#fff',
        }}
      >
        <div
          style={{
            maxWidth: 460,
            width: '100%',
            textAlign: 'center',
            border: '2px solid var(--border)',
            borderRadius: 24,
            padding: '36px 28px',
            boxShadow: '0 6px 0 var(--border)',
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 10 }}>{passed ? '🎉' : '💪'}</div>
          <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 900 }}>
            {passed ? 'Tahniah! Pelajaran Selesai!' : 'Cuba Lagi!'}
          </h1>
          <p style={{ color: 'var(--text-muted)', margin: '0 0 24px', fontSize: 15 }}>
            {passed
              ? `Anda telah menamatkan "${lesson.title}".`
              : 'Nyawa anda telah habis. Teruskan latihan mendengar untuk lebih mahir!'}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                background: '#FFF8DB',
                border: '2px solid #FFC800',
                borderRadius: 16,
                padding: 14,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: '#B58400' }}>XP DIPEROLEH</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#D99B00' }}>+{earnedXp} XP</div>
            </div>
            <div
              style={{
                background: 'var(--green-light)',
                border: '2px solid var(--green)',
                borderRadius: 16,
                padding: 14,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--green-dark)' }}>KETEPATAN</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--green-dark)' }}>{accuracy}%</div>
            </div>
          </div>

          <button
            className="duo-btn duo-btn-green"
            style={{ width: '100%' }}
            onClick={() => onComplete({ earnedXp, passed, accuracy })}
          >
            <Sparkles size={18} />
            Teruskan
          </button>
        </div>
      </div>
    );
  }

  const canCheck =
    exercise.type === 'listen-arrange' ? arrangedTiles.length > 0 : selectedOption !== null;

  const isTileUsed = (tileId) => arrangedTiles.some((t) => t.id === tileId);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      {/* Top Progress Header */}
      <header
        style={{
          maxWidth: 780,
          width: '100%',
          margin: '0 auto',
          padding: '20px 20px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <button
          onClick={() => {
            stopSpeaking();
            onExit();
          }}
          aria-label="Keluar"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            padding: 4,
            display: 'flex',
          }}
        >
          <X size={26} />
        </button>

        {/* Progress Bar */}
        <div
          style={{
            flex: 1,
            height: 16,
            background: '#E5E5E5',
            borderRadius: 999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: unitColor || 'var(--green)',
              borderRadius: 999,
              transition: 'width 0.3s ease',
            }}
          />
        </div>

        {/* Hearts */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 900,
            color: 'var(--red)',
            fontSize: 17,
          }}
        >
          <Heart size={22} fill="var(--red)" />
          <span>{hearts}</span>
        </div>
      </header>

      {/* Main Exercise Area */}
      <main
        style={{
          flex: 1,
          maxWidth: 680,
          width: '100%',
          margin: '0 auto',
          padding: '16px 20px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          {/* Prompt Title + Listening Focus Toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>
              {exercise.type === 'listen-meaning' && 'Dengar dan pilih maksud yang betul'}
              {exercise.type === 'listen-arabic' && 'Dengar dan pilih perkataan Arab yang tepat'}
              {exercise.type === 'listen-arrange' && 'Dengar dan susun ayat yang anda dengar'}
            </h2>

            {exercise.type === 'listen-meaning' && (
              <button
                onClick={() => setHideArabic((v) => !v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '2px solid var(--border)',
                  background: hideArabic ? 'var(--blue-light)' : '#fff',
                  color: hideArabic ? 'var(--blue-dark)' : 'var(--text-muted)',
                  fontSize: 12,
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
                title="Sembunyikan tulisan Arab untuk melatih pendengaran sepenuhnya"
              >
                {hideArabic ? <EyeOff size={14} /> : <Eye size={14} />}
                {hideArabic ? 'Fokus Telinga (Teks Disorok)' : 'Tunjuk Teks Arab'}
              </button>
            )}
          </div>

          {/* Audio Player Hero Box */}
          <div
            style={{
              background: 'var(--surface)',
              border: '2px solid var(--border)',
              borderRadius: 20,
              padding: '22px 20px',
              marginBottom: 24,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <button
                onClick={() => playTargetAudio(false)}
                className={`duo-btn duo-btn-blue ${isSpeaking ? 'speaking' : ''}`}
                style={{
                  padding: '18px 28px',
                  borderRadius: 20,
                  fontSize: 16,
                }}
              >
                <Volume2 size={26} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 22 }}>
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                </div>
                <span>Dengar</span>
              </button>

              <button
                onClick={() => playTargetAudio(true)}
                className="duo-btn duo-btn-outline"
                style={{ padding: '16px 18px', borderRadius: 18 }}
                title="Mainkan secara perlahan (Slow)"
              >
                <Turtle size={24} color="var(--blue)" />
                <span style={{ fontSize: 13 }}>Perlahan</span>
              </button>
            </div>

            {/* Show Arabic text if not hidden OR after checking */}
            {(status !== 'idle' || (exercise.type === 'listen-meaning' && !hideArabic)) && (
              <div style={{ textAlign: 'center', marginTop: 4 }}>
                <div
                  className="arabic-text"
                  style={{ fontSize: 30, fontWeight: 700, color: 'var(--text)' }}
                >
                  {exercise.target.ar}
                </div>
                <div style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 700 }}>
                  {exercise.target.rumi}
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 12,
                color: 'var(--text-muted)',
                fontWeight: 700,
              }}
            >
              <span>Tekan [R] untuk ulang audio</span>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={autoPlay}
                  onChange={onToggleAutoPlay}
                  style={{ accentColor: 'var(--blue)' }}
                />
                Auto-main
              </label>
            </div>
          </div>

          {/* Exercise Body */}
          {exercise.type === 'listen-arrange' ? (
            <div>
              {/* Answer Drop Zone */}
              <div
                dir="rtl"
                style={{
                  minHeight: 74,
                  padding: '12px 14px',
                  borderRadius: 16,
                  border: '2px dashed #CFCFCF',
                  background: '#FAFAFA',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  alignItems: 'center',
                  marginBottom: 20,
                }}
              >
                {arrangedTiles.length === 0 ? (
                  <span style={{ color: '#AAA', fontSize: 14, fontWeight: 700, direction: 'ltr' }}>
                    Tekan perkataan Arab di bawah mengikut susunan yang anda dengar...
                  </span>
                ) : (
                  arrangedTiles.map((tile) => (
                    <button
                      key={tile.id}
                      disabled={status !== 'idle'}
                      onClick={() => {
                        playSfx('tap');
                        setArrangedTiles((prev) => prev.filter((t) => t.id !== tile.id));
                      }}
                      className="word-tile arabic-text"
                    >
                      {tile.text}
                    </button>
                  ))
                )}
              </div>

              {/* Word Bank */}
              <div
                dir="rtl"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                {exercise.tiles.map((tile) => {
                  const used = isTileUsed(tile.id);
                  return (
                    <button
                      key={tile.id}
                      disabled={used || status !== 'idle'}
                      onClick={() => {
                        playSfx('tap');
                        speakArabic(tile.text, { rate: 0.95, voiceURI });
                        setArrangedTiles((prev) => [...prev, tile]);
                      }}
                      className={`word-tile arabic-text ${used ? 'used' : ''}`}
                    >
                      {tile.text}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 12,
              }}
            >
              {exercise.options.map((opt, idx) => {
                const isSelected = selectedOption?.ar === opt.ar;
                const isTarget = opt.ar === exercise.target.ar;

                let stateClass = '';
                if (status === 'idle' && isSelected) stateClass = 'selected';
                if (status !== 'idle' && isTarget) stateClass = 'correct';
                if (status === 'wrong' && isSelected && !isTarget) stateClass = 'wrong';

                return (
                  <button
                    key={opt.ar}
                    disabled={status !== 'idle'}
                    onClick={() => {
                      playSfx('tap');
                      setSelectedOption(opt);
                      if (exercise.type === 'listen-arabic') {
                        speakArabic(opt.ar, { rate: 0.95, voiceURI });
                      }
                    }}
                    className={`option-card ${stateClass}`}
                  >
                    <span className="key-badge">{idx + 1}</span>
                    {exercise.type === 'listen-meaning' ? (
                      <span style={{ flex: 1, fontSize: 16, fontWeight: 800 }}>{opt.ms}</span>
                    ) : (
                      <div style={{ flex: 1, textAlign: 'right' }}>
                        <div className="arabic-text" style={{ fontSize: 24, fontWeight: 700 }}>
                          {opt.ar}
                        </div>
                        {status !== 'idle' && (
                          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                            {opt.ms}
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Feedback & Action Bar */}
      <footer
        style={{
          borderTop: '2px solid var(--border)',
          background:
            status === 'correct'
              ? 'var(--green-light)'
              : status === 'wrong'
              ? 'var(--red-light)'
              : '#fff',
          padding: '20px 24px',
          transition: 'background-color 0.2s ease',
        }}
      >
        <div
          style={{
            maxWidth: 680,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          {status === 'idle' ? (
            <>
              <button
                className="duo-btn duo-btn-outline"
                onClick={() => {
                  setArrangedTiles([]);
                  setSelectedOption(null);
                  playTargetAudio(false);
                }}
              >
                <RotateCcw size={16} />
                Ulang
              </button>
              <button
                className="duo-btn duo-btn-green"
                disabled={!canCheck}
                onClick={handleCheck}
                style={{ minWidth: 160 }}
              >
                Semak
              </button>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
                {status === 'correct' ? (
                  <CheckCircle2 size={34} color="var(--green-dark)" />
                ) : (
                  <XCircle size={34} color="var(--red-dark)" />
                )}
                <div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 900,
                      color: status === 'correct' ? 'var(--green-dark)' : 'var(--red-dark)',
                    }}
                  >
                    {status === 'correct' ? 'Betul! Bagus!' : 'Kurang tepat'}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: status === 'correct' ? '#2f6f00' : '#9e1c1c',
                    }}
                  >
                    Maksud: <strong>{exercise.target.ms}</strong>
                  </div>
                </div>
              </div>
              <button
                className={`duo-btn ${status === 'correct' ? 'duo-btn-green' : 'duo-btn-red'}`}
                onClick={handleNext}
                style={{ minWidth: 160 }}
              >
                Teruskan
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
