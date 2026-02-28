const express = require('express');
const cors = require('cors');
const path = require('path');
const newsHandler = require('./api/news');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Bridge Vercel functions locally
app.get('/api/news', newsHandler);
app.post('/api/news', newsHandler);
app.delete('/api/news', newsHandler);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VONet running at http://localhost:${PORT}`);
});
