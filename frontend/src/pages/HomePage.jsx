import { useState } from 'react';
import CountrySelector  from '../components/CountrySelector';
import YearSelector     from '../components/YearSelector';
import HolidayCalendar  from '../components/HolidayCalendar';
import HolidayListPanel from '../components/HolidayListPanel';
import { useCountries, useMultiCountryHolidays } from '../hooks/useHolidays';

export default function HomePage() {
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedYear, setSelectedYear]           = useState(new Date().getFullYear());

  const { countries, loading: countriesLoading }      = useCountries();
  const { holidayMap, loading: holidaysLoading, error } = useMultiCountryHolidays(
    selectedCountries.map(c => c.countryCode),
    selectedYear
  );

  const handleAdd    = (country) => setSelectedCountries(prev => [...prev, country]);
  const handleRemove = (code)    => setSelectedCountries(prev => prev.filter(c => c.countryCode !== code));

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '32px 24px' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1e293b', margin: '0 0 8px' }}>
          🌍 Global Holiday Calendar
        </h1>
        <p style={{ color: '#64748b', margin: 0 }}>
          Add countries to find shared holidays and plan global team meetings
        </p>
      </div>

      {/* Controls */}
      <div style={{
        maxWidth: 900, margin: '0 auto 28px', background: 'white',
        border: '1px solid #e2e8f0', borderRadius: 16, padding: 24
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#64748b', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Team locations
            </label>
            {countriesLoading
              ? <p style={{ color: '#94a3b8', fontSize: 14 }}>Loading countries…</p>
              : <CountrySelector
                  countries={countries}
                  selected={selectedCountries}
                  onAdd={handleAdd}
                  onRemove={handleRemove}
                />
            }
          </div>
          <div style={{ minWidth: 120 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#64748b', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Year
            </label>
            <YearSelector value={selectedYear} onChange={setSelectedYear} />
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          maxWidth: 900, margin: '0 auto 20px', background: '#fef2f2',
          border: '1px solid #fecaca', borderRadius: 12, padding: '12px 16px',
          color: '#dc2626', fontSize: 14
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Loading */}
      {holidaysLoading && (
        <p style={{ textAlign: 'center', color: '#6366f1', marginBottom: 20 }}>
          Fetching holidays…
        </p>
      )}

      {/* Main content */}
      {selectedCountries.length > 0 && !holidaysLoading && (
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <HolidayCalendar
            holidayMap={holidayMap}
            selectedCountries={selectedCountries}
            year={selectedYear}
          />
          <HolidayListPanel
            holidayMap={holidayMap}
            selectedCountries={selectedCountries}
          />
        </div>
      )}

      {/* Empty state */}
      {selectedCountries.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: 60, color: '#94a3b8' }}>
          <p style={{ fontSize: 40, margin: '0 0 12px' }}>🗓️</p>
          <p style={{ fontSize: 16 }}>Search for a country above to get started</p>
          <p style={{ fontSize: 13 }}>You can add multiple countries to compare holidays</p>
        </div>
      )}
    </div>
  );
}