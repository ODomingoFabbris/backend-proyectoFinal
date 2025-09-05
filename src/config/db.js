const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw Object.assign(new Error('MONGODB_URI no configurado'), { status: 500, code: 'CONFIG_ERROR' });

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000
  });
  isConnected = true;
  console.log('✅ Conectado a MongoDB');
};

module.exports = { connectDB };
