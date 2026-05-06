import type { Request, Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth';

interface GenerateBody {
  prompt: string;
  color?: string;
}

export async function generateDesign(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { prompt, color } = req.body as GenerateBody;
    const { user } = req as AuthRequest;

    if (!prompt?.trim()) {
      res.status(400).json({ error: 'prompt is required' });
      return;
    }

    // TODO: Call AI provider (Pollinations / Hugging Face Inference API)
    // TODO: Persist generated design URL to MongoDB
    res.status(202).json({
      message: 'Generation queued',
      payload: { userId: user.userId, prompt, color: color ?? '#ffffff' },
    });
  } catch (err) {
    next(err);
  }
}

export async function listDesigns(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { user } = req as AuthRequest;
    // TODO: query Mongoose Design model filtered by user.userId
    res.json({ userId: user.userId, designs: [] });
  } catch (err) {
    next(err);
  }
}
