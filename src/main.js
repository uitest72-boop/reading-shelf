import './style.css';
import { books } from './books.js';

const shelf = document.querySelector('#shelf');

for (const book of books) {
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.id = book.id;

  const title = document.createElement('h2');
  title.textContent = book.title;

  const author = document.createElement('p');
  author.textContent = `by ${book.author} (${book.year})`;

  const id = document.createElement('small');
  id.textContent = `id: ${book.id}`;

  card.append(title, author, id);
  shelf.append(card);
}
