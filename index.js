// Stałe konfiguracyjne systemu (zabezpieczone przed przypadkową zmianą)
let nazwaSklepu = 'TechStore';   //tu powinien byc const

let maxIloscProduktowWKoszyku = 50;   //tu tez

let procentRabatu = 0; // no i tu

let cenaZaWysylke = 15.99;

let nazwaUzytkownika = 'jan.kowalski';



// Później w kodzie:

procentRabatu = 10; // Użytkownik otrzymał rabat

maxIloscProduktowWKoszyku = 75; // Przypadkowa zmiana przez programistę

// jakby jakis frajer zmienil liczbe to program by dal blad jakistam zamiast sie zepsuc