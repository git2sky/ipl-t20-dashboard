import type { NextApiRequest, NextApiResponse } from 'next';
import { IplData } from '../../types';
import { fetchIplData } from '../../lib/fetchIplData';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<IplData | { error: string }>
) {
  try {
    const data = await fetchIplData();
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'Failed to fetch data' });
  }
}
