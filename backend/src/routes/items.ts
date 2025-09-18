import { Router, Request, Response } from 'express';

const router = Router();

// Simple in‑memory mock data
const items = [
  { id: 1, title: 'The Matrix', genre: 'Sci‑Fi' },
  { id: 2, title: 'Inception', genre: 'Sci‑Fi' },
  { id: 3, title: 'The Godfather', genre: 'Crime' },
];

router.get('/', (req: Request, res: Response) => {
  res.json(items);
});

router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

export default router;

