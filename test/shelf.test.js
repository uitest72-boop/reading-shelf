// Automatic checks for Reading Shelf. Run with: node --test
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { books } from '../src/books.js';

test('the shelf has at least one book', () => {
  assert.ok(books.length > 0);
});

test('every book has a title, an author and a sensible year', () => {
  const thisYear = new Date().getFullYear();
  for (const book of books) {
    assert.ok(book.title.trim(), 'a book is missing its title');
    assert.ok(book.author.trim(), `${book.title} is missing its author`);
    assert.ok(Number.isSafeInteger(book.year), `${book.title}: bad year`);
    assert.ok(book.year <= thisYear, `${book.title}: year is in the future`);
  }
});

test('every book gets its own ID', () => {
  const ids = new Set(books.map((book) => book.id));
  assert.equal(ids.size, books.length);
});

// A tiny pretend web page element, so no browser is needed.
class FakeElement {
  dataset = {};
  children = [];
  append(...items) {
    this.children.push(...items);
  }
}

test('the page draws one card for each book', async () => {
  const shelf = new FakeElement();
  Reflect.set(globalThis, 'document', {
    querySelector: () => shelf,
    createElement: () => new FakeElement(),
  });

  // Node cannot read style files, so treat them as empty.
  registerHooks({
    load(url, context, nextLoad) {
      return url.endsWith('.css')
        ? { format: 'module', source: '', shortCircuit: true }
        : nextLoad(url, context);
    },
  });
  await import('../src/main.js');

  assert.equal(shelf.children.length, books.length);
  for (const [index, card] of shelf.children.entries()) {
    const book = books[index];
    const [title, author, id] = card.children;
    assert.equal(title.textContent, book.title);
    assert.equal(author.textContent, `by ${book.author} (${book.year})`);
    assert.equal(id.textContent, `id: ${book.id}`);
  }
});
