import { useState } from 'react';

const COUNTRY_COLORS = [
  '#2563eb', '#dc2626', '#16a34a', '#d97706',
  '#7c3aed', '#db2777', '#0891b2', '#65a30d'
];

export default function CountrySelector({ countries, selected, onAdd, onRemove }) {
  const [search, setSearch] = useState('');
  const [open, setOpen]     = useState(false);

  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.countryCode.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 50);

  const handleAdd = (country) => {
    if (!selected.find(s => s.countryCode === country.countryCode)) {
      onAdd(country);
    }
    setSearch('');
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

      {/* Selected country pills */}
      {selected.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {selected.map((c, i) => (
            <span key={c.countryCode} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: COUNTRY_COLORS[i % COUNTRY_COLORS.length] + '18',
              border: `1.5px solid ${COUNTRY_COLORS[i % COUNTRY_COLORS.length]}`,
              borderRadius: 20, padding: '4px 10px 4px 12px',
              fontSize: 13, fontWeight: 500,
              color: COUNTRY_COLORS[i % COUNTRY_COLORS.length]
            }}>
              <span style={{
                width: 10, height: 10, borderRadius: '50%',
                background: COUNTRY_COLORS[i % COUNTRY_COLORS.length],
                display: 'inline-block', flexShrink: 0
              }} />
              {c.name} ({c.countryCode})
              <button onClick={() => onRemove(c.countryCode)} style={{
                border: 'none', background: 'none', cursor: 'pointer',
                color: COUNTRY_COLORS[i % COUNTRY_COLORS.length],
                fontSize: 16, lineHeight: 1, padding: '0 2px',
                display: 'flex', alignItems: 'center'
              }}>×</button>
            </span>
          ))}
        </div>
      )}

      {/* Search input */}
      {selected.length < 8 && (
        <div style={{ position: 'relative', maxWidth: 320 }}>
          <input
            type="text"
            placeholder="Search and add a country..."
            value={search}
            onChange={e => { setSearch(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            style={{
              width: '100%', padding: '8px 12px', fontSize: 14,
              border: '1.5px solid #e2e8f0', borderRadius: 10,
              outline: 'none', boxSizing: 'border-box'
            }}
          />

          {open && search.length > 0 && (
            <div style={{
              position: 'absolute', top: '110%', left: 0, right: 0,
              background: 'white', border: '1.5px solid #e2e8f0',
              borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              maxHeight: 240, overflowY: 'auto', zIndex: 100
            }}>
              {filtered.length === 0
                ? <p style={{ padding: '10px 14px', color: '#94a3b8', fontSize: 13 }}>No countries found</p>
                : filtered.map(c => {
                    const isAdded = selected.find(s => s.countryCode === c.countryCode);
                    return (
                      <button
                        key={c.countryCode}
                        onMouseDown={() => handleAdd(c)}
                        disabled={!!isAdded}
                        style={{
                          display: 'block', width: '100%', textAlign: 'left',
                          padding: '8px 14px', border: 'none', background: 'none',
                          cursor: isAdded ? 'default' : 'pointer', fontSize: 13,
                          color: isAdded ? '#94a3b8' : '#1e293b',
                          borderBottom: '0.5px solid #f1f5f9'
                        }}
                      >
                        {c.name} ({c.countryCode}) {isAdded ? '✓' : ''}
                      </button>
                    );
                  })
              }
            </div>
          )}
        </div>
      )}
    </div>
  );
}