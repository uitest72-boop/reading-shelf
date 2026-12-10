import { v5 as uuid } from 'uuid';

// To add a record, copy a row and enter the date as year-month-day.
export const records = [
  ['Kind of Blue', 'Miles Davis', '2025-01-18'],
  ['Blue', 'Joni Mitchell', '2025-03-09'],
  ['Songs in the Key of Life', 'Stevie Wonder', '2025-05-24'],
  ['Rumours', 'Fleetwood Mac', '2025-08-16'],
  ['Hounds of Love', 'Kate Bush', '2025-11-02'],
].map(([title, artist, acquired]) => ({
  id: uuid(JSON.stringify([title, artist, acquired]), uuid.URL),
  title,
  artist,
  acquired,
}));
