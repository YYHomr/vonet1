const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Note: On Vercel (Production), the filesystem is read-only.
// In a real production environment, you should use Vercel Postgres or Vercel KV.
// This is using a local JSON file for local development.

const DATA_FILE = path.join(process.cwd(), 'news.json');

// Helper to read data
function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return [];
  }
}

// Helper to write data
function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing data:', error);
  }
}

const ADMIN_PASSWORD = 'vopassword123';

// Helper to check auth
function isAuthorized(req) {
  const auth = req.headers['authorization'];
  return auth === ADMIN_PASSWORD;
}

module.exports = async (req, res) => {
  const { method } = req;

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const newsList = readData();

  switch (method) {
    case 'GET':
      // Get all news, sorted by newest first
      res.status(200).json(newsList.reverse());
      break;

    case 'POST':
      if (!isAuthorized(req)) return res.status(410).json({ error: 'Unauthorized' });
      // Add new news item
      const newItem = {
        id: uuidv4(),
        ...req.body,
        createdAt: new Date().toISOString()
      };
      
      const updatedList = [...newsList, newItem];
      writeData(updatedList);
      
      res.status(201).json(newItem);
      break;

    case 'DELETE':
      if (!isAuthorized(req)) return res.status(401).json({ error: 'Unauthorized' });
      // Delete news item
      const { id } = req.body;
      if (!id) {
        return res.status(400).json({ error: 'ID is required' });
      }
      
      const filteredList = newsList.filter(item => item.id !== id);
      writeData(filteredList);
      
      res.status(200).json({ message: 'Deleted successfully' });
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};
