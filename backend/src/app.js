const cors = require('cors');
const express = require('express');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

const allowedOrigins = [
  'https://frontend-agendamento-v1.onrender.com',
  'https://frontend-hospedagem-v1.onrender.com',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:3001',
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.options('*', cors());
app.use(express.json());

app.use('/api/books', bookRoutes);

module.exports = app;

