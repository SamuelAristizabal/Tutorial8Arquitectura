const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'quotes.json');

// Función auxiliar para leer el archivo
function loadQuotes() {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading quotes file:', error);
    return [];
  }
}

// Función auxiliar para guardar los cambios
function saveQuotes(quotes) {
  fs.writeFileSync(filePath, JSON.stringify(quotes, null, 2));
}

// Inicialización
let quotes = loadQuotes();

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

// Función para agregar una nueva frase
function addQuote(newQuote) {
  const nextId = quotes.length ? Math.max(...quotes.map(q => q.id)) + 1 : 1;
  const quote = { id: nextId, ...newQuote };
  quotes.push(quote);
  saveQuotes(quotes);
  return quote;
}

module.exports = {
  quotes,
  getRandomQuote,
  addQuote
};
