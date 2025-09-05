const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const usersRoutes = require('./routes/usersRoutes');
const specialtiesRoutes = require('./routes/specialtiesRoutes');
const professionalsRoutes = require('./routes/professionalsRoutes');
const appointmentsRoutes = require('./routes/appointmentsRoutes');

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(helmet());
app.use(morgan('dev'));

// Rutas
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/specialties', specialtiesRoutes);
app.use('/professionals', professionalsRoutes);
app.use('/appointments', appointmentsRoutes);

// 404
app.use((req, res) => {
  return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Recurso no encontrado' } });
});

app.use((err, req, res, next) => {
  if (err?.code === 11000) {
    const isSlot = err?.keyPattern?.professionalId && err?.keyPattern?.dateTime;
    const message = isSlot ? 'Ese horario ya está reservado' : 'Recurso ya existente';
    return res.status(409).json({ error: { code: isSlot ? 'SLOT_TAKEN' : 'DUPLICATE_KEY', message } });
  }
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'Error interno';
  return res.status(status).json({ error: { code, message } });
});

module.exports = app;
