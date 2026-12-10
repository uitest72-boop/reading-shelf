import { format, parseISO } from 'date-fns';
import { kebabCase } from 'lodash-es';
import { twMerge } from 'tailwind-merge';
import { records } from './records.js';
import './vinyl.css';

const collection = document.querySelector('#collection');

for (const record of records) {
  const card = document.createElement('article');
  const slug = kebabCase(`${record.title} ${record.artist}`);
  card.id = slug;
  card.dataset.id = record.id;
  card.className = twMerge('record-card rounded-lg p-4', 'rounded-xl p-6');

  const heading = document.createElement('h2');
  const link = document.createElement('a');
  link.href = `#${slug}`;
  link.textContent = record.title;
  heading.append(link);

  const artist = document.createElement('p');
  artist.className = 'artist';
  artist.textContent = record.artist;

  const date = document.createElement('time');
  date.dateTime = record.acquired;
  date.textContent = `Acquired ${format(parseISO(record.acquired), 'MMMM d, yyyy')}`;

  card.append(heading, artist, date);
  collection.append(card);
}
