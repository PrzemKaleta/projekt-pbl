const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// Inicjalizacja serwera
const app = express();

// Konfiguracja (pozwala na komunikację z frontendem i czytanie JSON-ów)
app.use(cors());
app.use(express.json());

// Ustawienia połączenia z Twoją lokalną bazą MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'studia'
});

// Próba połączenia z bazą
db.connect((err) => {
    if (err) {
        console.error('Błąd połączenia z bazą danych:', err);
        return;
    }
    console.log('Udało się połączyć z bazą MySQL!');
});

app.get('/', (req, res) => {
    res.send('Cześć! Mój serwer działa i jest podłączony do bazy!');
});

// Uruchomienie serwera na porcie 3000
app.listen(3000, () => {
    console.log('Serwer działa na adresie http://localhost:3000');
});