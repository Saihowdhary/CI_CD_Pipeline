import 'dotenv/config';
import express from 'express';
import routes from './routes/routes.js';
import connectDB from './config/db.js';

const app = express();
app.use(express.json());

app.use("/", routes)

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
