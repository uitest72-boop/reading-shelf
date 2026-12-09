# Reading Shelf

A small web page that shows books I have read, as cards.
**See it:** install Node.js, then in this folder run `npm install` and `npm run dev`, and open the link it prints.
**Add a book:** open `src/books.js`, copy one book line, change the words, save.
**Change the look:** edit `src/style.css`.
**Files:** `index.html` is the page, `src/main.js` draws the cards.
**Checks:** `npm run lint` and `npm run format` keep the code tidy.
Each book gets a unique ID (made by the `nanoid` package) every time the page loads.
