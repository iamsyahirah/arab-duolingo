import React, { useState } from 'react';
import { Volume2, Turtle, Search } from 'lucide-react';
import { UNITS } from '../data/curriculum';
import { speakArabic } from '../utils/audio';

export default function GlossaryView({ voiceURI }) {
  const [query, setQuery] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState('all');
  const [activeAr, setActiveAr] = useState(null);

  const handlePlay = (ar, slow = false) => {
    setActiveAr(ar);
    speakArabic(ar, {
      rate: slow ? 0.58 : 0.92,
      voiceURI,
      onEnd: () => setActiveAr(null),
    });
  };

  const filteredUnits = UNITS.filter((u) => selectedUnitId === 'all' || u.id === selectedUnitId);
  const q = query.trim().toLowerCase();

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 900 }}>Kamus Audio (Nota Lengkap)</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 15 }}>
          Tekan ikon pembesar suara untuk mendengar sebutan Arab daripada semua nota anda.
        </p>
      </div>

      {/* Search & Filter */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 22,
        }}
      >
        <div
          style={{
            flex: '1 1 240px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--surface)',
            border: '2px solid var(--border)',
            borderRadius: 14,
            padding: '8px 14px',
          }}
        >
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari perkataan Melayu, Rumi, atau Arab..."
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 700,
              color: 'var(--text)',
            }}
          />
        </div>

        <select
          value={selectedUnitId}
          onChange={(e) => setSelectedUnitId(e.target.value)}
          style={{
            padding: '10px 14px',
            borderRadius: 14,
            border: '2px solid var(--border)',
            background: '#fff',
            fontFamily: 'inherit',
            fontSize: 14,
            fontWeight: 800,
            color: 'var(--text)',
            cursor: 'pointer',
          }}
        >
          <option value="all">Semua Unit ({UNITS.length})</option>
          {UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.badge} {u.title}
            </option>
          ))}
        </select>
      </div>

      {/* Unit Lists */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {filteredUnits.map((unit) => {
          const allItems = unit.lessons.flatMap((l) =>
            l.items.map((item) => ({ ...item, lessonTitle: l.title }))
          );
          const matched = q
            ? allItems.filter(
                (it) =>
                  it.ms.toLowerCase().includes(q) ||
                  it.rumi.toLowerCase().includes(q) ||
                  it.ar.includes(q)
              )
            : allItems;

          if (matched.length === 0) return null;

          return (
            <section
              key={unit.id}
              style={{
                border: '2px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  background: unit.color,
                  color: '#fff',
                  padding: '14px 18px',
                  fontWeight: 900,
                  fontSize: 17,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>
                  {unit.badge} {unit.title}
                </span>
                <span style={{ fontSize: 13, opacity: 0.9 }}>{matched.length} item</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {matched.map((item, idx) => {
                  const isPlaying = activeAr === item.ar;
                  return (
                    <div
                      key={`${unit.id}-${idx}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: '12px 18px',
                        borderTop: idx === 0 ? 'none' : '1px solid var(--border)',
                        background: isPlaying ? 'var(--blue-light)' : '#fff',
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: 15 }}>{item.ms}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 700 }}>
                          {item.rumi}
                        </div>
                      </div>

                      <div
                        className="arabic-text"
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          textAlign: 'right',
                          color: 'var(--text)',
                        }}
                      >
                        {item.ar}
                      </div>

                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          onClick={() => handlePlay(item.tts || item.ar, false)}
                          className="duo-btn duo-btn-blue"
                          style={{ padding: '8px 11px', borderRadius: 12 }}
                          title="Dengar"
                        >
                          <Volume2 size={17} />
                        </button>
                        <button
                          onClick={() => handlePlay(item.tts || item.ar, true)}
                          className="duo-btn duo-btn-outline"
                          style={{ padding: '8px 10px', borderRadius: 12 }}
                          title="Dengar Perlahan"
                        >
                          <Turtle size={17} color="var(--blue)" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
