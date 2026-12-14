import React, { useState } from 'react';
import { BookOpen, Volume2, Turtle, Play, X, Lightbulb } from 'lucide-react';
import { speakArabic } from '../utils/audio';

export default function NoteModal({ unit, lesson, voiceURI, onStartPractice, onClose }) {
  const [playingText, setPlayingText] = useState(null);

  if (!unit) return null;

  const playItem = (ar, slow = false) => {
    setPlayingText(ar);
    speakArabic(ar, {
      rate: slow ? 0.58 : 0.92,
      voiceURI,
      onEnd: () => setPlayingText(null),
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: 24,
          maxWidth: 660,
          width: '100%',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 18px 50px rgba(0,0,0,0.22)',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: unit.color,
            color: '#fff',
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 28 }}>{unit.badge}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.9, textTransform: 'uppercase' }}>
                Nota Panduan • {unit.title}
              </div>
              <div style={{ fontSize: 20, fontWeight: 900 }}>
                {lesson ? lesson.title : 'Ringkasan Kategori'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Tutup"
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div style={{ padding: '20px 22px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Summary */}
          <div
            style={{
              background: 'var(--surface)',
              border: '2px solid var(--border)',
              borderRadius: 16,
              padding: '14px 16px',
              fontSize: 15,
              lineHeight: 1.55,
              fontWeight: 700,
            }}
          >
            {unit.note?.summary}
          </div>

          {/* Tips */}
          {unit.note?.tips?.length > 0 && (
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 14,
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: 10,
                }}
              >
                <Lightbulb size={16} color="#FF9600" />
                Tip Penting Sebelum Mendengar
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {unit.note.tips.map((tip, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                      background: '#FFFDF2',
                      border: '1.5px solid #FFE28A',
                      borderRadius: 12,
                      padding: '10px 12px',
                      fontSize: 14,
                      lineHeight: 1.5,
                      fontWeight: 700,
                    }}
                  >
                    <span
                      style={{
                        minWidth: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: '#FFC800',
                        color: '#5C4300',
                        fontSize: 12,
                        fontWeight: 900,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: 2,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lesson Vocabulary Preview (with Audio) */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 14,
                fontWeight: 900,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: 10,
              }}
            >
              <BookOpen size={16} color="var(--blue)" />
              {lesson
                ? `Senarai Perkataan Pelajaran Ini (${lesson.items.length} item)`
                : 'Contoh Pola Utama'}
            </div>

            <div
              style={{
                border: '2px solid var(--border)',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              {(lesson ? lesson.items : unit.note?.patterns || []).map((item, idx) => {
                const isPlaying = playingText === item.ar;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '10px 14px',
                      borderTop: idx === 0 ? 'none' : '1px solid var(--border)',
                      background: isPlaying ? 'var(--blue-light)' : '#fff',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 14 }}>{item.ms}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                        {item.rumi}
                      </div>
                    </div>

                    <div
                      className="arabic-text"
                      style={{ fontSize: 20, fontWeight: 700, textAlign: 'right' }}
                    >
                      {item.ar}
                    </div>

                    <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                      <button
                        onClick={() => playItem(item.tts || item.ar, false)}
                        className="duo-btn duo-btn-blue"
                        style={{ padding: '7px 10px', borderRadius: 10 }}
                        title="Dengar"
                      >
                        <Volume2 size={15} />
                      </button>
                      <button
                        onClick={() => playItem(item.tts || item.ar, true)}
                        className="duo-btn duo-btn-outline"
                        style={{ padding: '7px 9px', borderRadius: 10 }}
                        title="Perlahan"
                      >
                        <Turtle size={15} color="var(--blue)" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div
          style={{
            padding: '16px 22px',
            borderTop: '2px solid var(--border)',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 12,
            background: '#fff',
          }}
        >
          <button className="duo-btn duo-btn-outline" onClick={onClose}>
            Tutup
          </button>
          {lesson && onStartPractice && (
            <button
              className="duo-btn duo-btn-green"
              onClick={onStartPractice}
              style={{ flex: 1, maxWidth: 280 }}
            >
              <Play size={16} fill="#fff" />
              Mula Latihan Mendengar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
