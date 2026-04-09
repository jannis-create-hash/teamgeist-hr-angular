const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.static(path.join(__dirname, './dist/Singlepage/browser')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, './dist/Singlepage/browser', 'index.html'));
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, './dist/Singlepage/browser', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server läuft auf Port ${PORT}`);
});
