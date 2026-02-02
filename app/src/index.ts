import express, { Request, Response } from 'express';
import { monoPool, getShardPool, UserData } from './db';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post('/mono', async (req: Request, res: Response) => {
  const { id, name, email }: UserData = req.body;
  try {
    await monoPool.query(
      'INSERT INTO users_mono (id, name, email) VALUES ($1, $2, $3)',
      [id, name, email]
    );
    res.status(201).send({ status: 'success', target: 'monolith' });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.post('/partition', async (req: Request, res: Response) => {
  const { id, name, email }: UserData = req.body;
  try {
    // Postgres handles the routing to the correct partition internally based on ID
    await monoPool.query(
      'INSERT INTO users_partitioned (id, name, email) VALUES ($1, $2, $3)',
      [id, name, email]
    );
    res.status(201).send({ status: 'success', target: 'partition' });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.post('/shard', async (req: Request, res: Response) => {
  const { id, name, email }: UserData = req.body;
  try {
    const pool = getShardPool(id);
    await pool.query(
      'INSERT INTO users (id, name, email) VALUES ($1, $2, $3)',
      [id, name, email]
    );
    res.status(201).send({ status: 'success', target: 'shard-instance' });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(PORT, () => {
  console.log(`Experiment API running on port ${PORT}`);
});