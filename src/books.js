// The list of books. To add a book, copy one line and change the words.
// Each book gets a unique id from nanoid when the page loads.
import { nanoid } from 'nanoid';

const titles = [
  { title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813 },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937 },
  { title: '1984', author: 'George Orwell', year: 1949 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  {
    title: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    year: 1969,
  },
];

export const books = titles.map((book) => ({ id: nanoid(), ...book }));
