import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

export const countryApi = {
  getAll:      ()     => api.get('/countries'),
  getByCode:   (code) => api.get(`/countries/${code}`),
  sync:        ()     => api.post('/countries/sync'),
};

export const holidayApi = {
  getHolidays:  (countryCode, year) =>
    api.get('/holidays', { params: { countryCode, year } }),
  syncHolidays: (countryCode, year) =>
    api.post('/holidays/sync', { countryCode, year }),
};