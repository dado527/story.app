import type { NextApiRequest, NextApiResponse } from 'next';
import { researchReferences } from '@/lib/research';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query;
  if (!q || typeof q !== 'string') return res.status(400).json({ error: 'q required' });
  const data = await researchReferences(q);
  return res.status(200).json(data);
}
