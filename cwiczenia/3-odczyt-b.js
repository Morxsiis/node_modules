import fs from "node:fs";

const PLIK = '../dane/sentencje.json';

console.log('B. start');
fs.readFile(PLIK, 'utf-8', (err, tekst) => {
    if (err) {
        console.error('B. Błąd:', err.message);
        return;
    }
    console.log(`B. Wczytano ${tekst.length} znaków`);
});
console.log('B. koniec');