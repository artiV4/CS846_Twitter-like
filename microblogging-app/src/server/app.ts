import express from 'express';
import cors from 'cors';
import prisma from './db';
import setupRoutes from './routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database
prisma.$connect()
  .then(() => console.log('Database connected'))
  .catch((err) => {
    console.error('Database connection error', err);
    process.exit(1);
  });

// Set up routes (pass app into the setup)
setupRoutes(app);

// Start the server
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down...');
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});