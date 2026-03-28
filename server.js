const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Static files — verify exact casing after `ng build` (may be dist/Singlepage or dist/singlepage)
app.use(express.static(path.join(__dirname, './dist/Singlepage/browser')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, './dist/Singlepage/browser', 'index.html'));
});

// SPA fallback — required so Angular routing works on direct URL access / refresh
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, './dist/Singlepage/browser', 'index.html'));
});

app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
