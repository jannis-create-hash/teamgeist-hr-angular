const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'WebProgrammierung123';

// Datenbank
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

// Middleware
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Tabellen anlegen beim Start
async function initDB() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100),
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL
        )
    `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS mitarbeiter (
            id SERIAL PRIMARY KEY,
            personalnummer VARCHAR(50),
            vorname VARCHAR(100),
            nachname VARCHAR(100),
            email VARCHAR(255),
            abteilung VARCHAR(100),
            position VARCHAR(100)
        )
    `);
    // Standard-User anlegen falls noch keiner existiert
    await pool.query(`
        INSERT INTO users (name, email, password)
        VALUES ('Admin', 'admin@teamgeist.de', 'admin123')
        ON CONFLICT (email) DO NOTHING
    `);
    console.log('Datenbank bereit');
}

// Token prüfen (für GET: Authorization-Header, für andere: Body)
function authenticate(req, res, next) {
    let token = req.body.token;
    if (!token) {
        const authHeader = req.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7);
        }
    }
    if (!token) return res.status(401).json({ error: 'Nicht autorisiert' });
    try {
        jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Nicht autorisiert' });
    }
}

// ── Auth-Routen ────────────────────────────────────────────────────────────────

app.post('/api/auth/logon', async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND password = $2',
            [email, password]
        );
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Passwort/Email falsch.' });
        }
        const user = result.rows[0];
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '300m' });
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Serverfehler' });
    }
});

app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
            [name, email, password]
        );
        const user = result.rows[0];
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '300m' });
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    } catch (err) {
        if (err.code === '23505') {
            return res.status(400).json({ error: 'Email bereits registriert' });
        }
        res.status(500).json({ error: 'Serverfehler' });
    }
});

app.post('/api/auth/logoff', (req, res) => {
    res.json({ message: 'Erfolgreich abgemeldet' });
});

// ── Mitarbeiter-Routen ─────────────────────────────────────────────────────────

app.get('/api/mitarbeiter', authenticate, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM mitarbeiter ORDER BY id');
        res.json({ mitarbeiter: result.rows });
    } catch (err) {
        res.status(500).json({ error: 'Serverfehler' });
    }
});

app.post('/api/mitarbeiter', authenticate, async (req, res) => {
    const m = req.body.mitarbeiter || req.body;
    try {
        await pool.query(
            'INSERT INTO mitarbeiter (personalnummer, vorname, nachname, email, abteilung, position) VALUES ($1, $2, $3, $4, $5, $6)',
            [m.personalnummer || null, m.vorname, m.nachname, m.email || null, m.abteilung, m.position || null]
        );
        res.json({ message: 'Mitarbeiter erfolgreich angelegt' });
    } catch (err) {
        res.status(400).json({ error: 'Ungültige Eingabedaten' });
    }
});

app.put('/api/mitarbeiter/:id', authenticate, async (req, res) => {
    const { id } = req.params;
    const m = req.body.mitarbeiter || req.body;
    try {
        const result = await pool.query(
            'UPDATE mitarbeiter SET personalnummer=$1, vorname=$2, nachname=$3, email=$4, abteilung=$5, position=$6 WHERE id=$7',
            [m.personalnummer || null, m.vorname, m.nachname, m.email || null, m.abteilung, m.position || null, id]
        );
        if (result.rowCount === 0) return res.status(404).json({ error: 'Mitarbeiter nicht gefunden' });
        res.json({ message: 'Mitarbeiter erfolgreich aktualisiert' });
    } catch (err) {
        res.status(400).json({ error: 'Ungültige Eingabedaten' });
    }
});

app.delete('/api/mitarbeiter/:id', authenticate, async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM mitarbeiter WHERE id = $1', [id]);
        if (result.rowCount === 0) return res.status(404).json({ error: 'Mitarbeiter nicht gefunden' });
        res.json({ message: 'Mitarbeiter erfolgreich gelöscht' });
    } catch (err) {
        res.status(500).json({ error: 'Serverfehler' });
    }
});

// ── Statische Dateien (Angular SPA) ───────────────────────────────────────────

app.use(express.static(path.join(__dirname, './dist/Singlepage/browser')));

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, './dist/Singlepage/browser', 'index.html'));
});

// ── Start ──────────────────────────────────────────────────────────────────────

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server läuft auf Port ${PORT}`);
    });
}).catch(err => {
    console.error('Datenbank-Fehler beim Start:', err);
    process.exit(1);
});
