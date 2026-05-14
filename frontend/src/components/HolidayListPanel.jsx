const COUNTRY_COLORS = [
  '#2563eb', '#dc2626', '#16a34a', '#d97706',
  '#7c3aed', '#db2777', '#0891b2', '#65a30d'
];

export default function HolidayListPanel({ holidayMap, selectedCountries }) {
  if (!selectedCountries.length) return null;

   // Merge all holidays with countryCode attached
   const allHolidays = selectedCountries.flatMap((country, i) =>
     (holidayMap[country.countryCode] || []).map(h => ({
       ...h,
       countryCode: country.countryCode,    // ← critical for dedup
       countryName: country.name,
       color: COUNTRY_COLORS[i % COUNTRY_COLORS.length]
     }))
   ).sort((a, b) => a.date.localeCompare(b.date));

   // Count unique countries per date (not total holiday entries)
   const dateCountryMap = {};
   allHolidays.forEach(h => {
     if (!dateCountryMap[h.date]) dateCountryMap[h.date] = new Set();
     dateCountryMap[h.date].add(h.countryCode);
   });

   // Only mark as shared if EVERY selected country has a holiday that date
   const sharedDates = new Set(
     Object.entries(dateCountryMap)
       .filter(([, countriesOnDate]) => countriesOnDate.size === selectedCountries.length)
       .map(([date]) => date)
   );

  const totalHolidays   = allHolidays.length;
  const sharedHolidays  = sharedDates.size;
  const uniqueHolidays  = totalHolidays - (sharedHolidays * selectedCountries.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'Total holidays', value: totalHolidays, color: '#2563eb' },
          { label: 'Shared days off', value: sharedHolidays, color: '#d97706' },
          { label: 'Country-specific', value: uniqueHolidays, color: '#16a34a' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'white', border: '1px solid #e2e8f0', borderRadius: 12,
            padding: '14px 16px', textAlign: 'center'
          }}>
            <p style={{ fontSize: 26, fontWeight: 700, color: stat.color, margin: 0 }}>{stat.value}</p>
            <p style={{ fontSize: 12, color: '#64748b', margin: '4px 0 0' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Shared holidays callout */}
      {sharedDates.size > 0 && selectedCountries.length > 1 && (
        <div style={{
          background: '#fffbeb', border: '1px solid #fcd34d',
          borderRadius: 12, padding: '12px 16px'
        }}>
          <p style={{ fontWeight: 600, color: '#92400e', margin: '0 0 6px', fontSize: 14 }}>
            ⭐ Shared days off — ideal for not scheduling global team meetings
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[...sharedDates].sort().map(date => (
              <span key={date} style={{
                background: '#fef3c7', border: '1px solid #fcd34d',
                borderRadius: 6, padding: '2px 10px', fontSize: 12, color: '#92400e'
              }}>{date}</span>
            ))}
          </div>
        </div>
      )}

      {/* Full list */}
      <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ maxHeight: 360, overflowY: 'auto' }}>
          {allHolidays.map((h, idx) => (
            <div key={idx} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 16px',
              borderBottom: idx < allHolidays.length - 1 ? '0.5px solid #f1f5f9' : 'none',
              background: sharedDates.has(h.date) ? '#fffbeb' : 'white'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: h.color, flexShrink: 0
                }} />
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#1e293b' }}>{h.name}</p>
                  <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>{h.countryName}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 12, color: '#475569', fontFamily: 'monospace' }}>{h.date}</span>
                {sharedDates.has(h.date) && (
                  <span style={{
                    display: 'block', fontSize: 10, color: '#d97706', fontWeight: 600
                  }}>ALL OFF</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}