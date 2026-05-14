import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

const COUNTRY_COLORS = [
  '#2563eb', '#dc2626', '#16a34a', '#d97706',
  '#7c3aed', '#db2777', '#0891b2', '#65a30d'
];

export default function HolidayCalendar({ holidayMap, selectedCountries, year }) {
  const events = selectedCountries.flatMap((country, i) => {
    const holidays = holidayMap[country.countryCode] || [];
    return holidays.map(h => ({
      title: `${country.countryCode}: ${h.name}`,
      date: h.date,
      backgroundColor: COUNTRY_COLORS[i % COUNTRY_COLORS.length],
      borderColor: COUNTRY_COLORS[i % COUNTRY_COLORS.length],
      extendedProps: { country: country.name, localName: h.localName }
    }));
  });

  // Find dates where ALL selected countries have a holiday (meeting-friendly days)
  const datesByCountry = selectedCountries.map(c =>
    new Set((holidayMap[c.countryCode] || []).map(h => h.date))
  );
  const sharedHolidays = selectedCountries.length > 1
    ? [...(datesByCountry[0] || new Set())].filter(date =>
        datesByCountry.every(set => set.has(date))
      )
    : [];

  const sharedEvents = sharedHolidays.map(date => ({
    title: '⭐ All teams off',
    date,
    backgroundColor: '#f59e0b',
    borderColor: '#d97706',
    classNames: ['shared-holiday']
  }));

  return (
    <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #e2e8f0' }}>
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={[...events, ...sharedEvents]}
        height="auto"
        eventContent={({ event }) => (
          <div style={{
            fontSize: 11, padding: '1px 4px', borderRadius: 4,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            cursor: 'pointer', color: 'white'
          }}
          title={`${event.extendedProps.country || 'All'}: ${event.title}${
            event.extendedProps.localName ? ' / ' + event.extendedProps.localName : ''
          }`}>
            {event.title}
          </div>
        )}
      />
    </div>
  );
}