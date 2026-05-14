export default function YearSelector({ value, onChange }) {
  const years = Array.from({ length: 11 }, (_, i) => 2020 + i);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-600">Year</label>
      <select
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {years.map(y => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </div>
  );
}