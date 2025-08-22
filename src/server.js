
import express from 'express';
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'test' });

  console.log(process.env.NODE_ENV)
});

app.listen(port, () => {
  process.stdout.write(`Server running on port ${port}`);
});
