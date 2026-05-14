import { useState, useEffect } from 'react';
import { countryApi, holidayApi } from '../api/holidayApi';

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    countryApi.getAll()
      .then(res => {
        const list = res.data?.data ?? res.data;
        setCountries(Array.isArray(list) ? list : []);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { countries, loading, error };
}

export function useMultiCountryHolidays(countryCodes, year) {
  const [holidayMap, setHolidayMap] = useState({});  // { "AU": [...], "US": [...] }
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);

  useEffect(() => {
    if (!countryCodes.length) { setHolidayMap({}); return; }

    setLoading(true);
    setError(null);

    Promise.all(
      countryCodes.map(code =>
        holidayApi.getHolidays(code, year)
          .then(res => {
            const list = res.data?.data ?? res.data;
            return { code, holidays: Array.isArray(list) ? list : [] };
          })
      )
    )
    .then(results => {
      const map = {};
      results.forEach(({ code, holidays }) => { map[code] = holidays; });
      setHolidayMap(map);
    })
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));

  }, [countryCodes.join(','), year]);

  return { holidayMap, loading, error };
}