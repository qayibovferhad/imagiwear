import type { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { signToken } from '../utils/jwt';

interface RegisterBody {
  email: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, password } = req.body as RegisterBody;

    if (!email || !password) {
      res.status(400).json({ error: 'email and password are required' });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({ error: 'password must be at least 8 characters' });
      return;
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(409).json({ error: 'Email already registered' });
      return;
    }

    // passwordHash field is hashed by the pre-save hook in the model.
    const user = await User.create({ email, passwordHash: password });

    const token = signToken({ userId: String(user._id), email: user.email });

    res.status(201).json({ token, user: { id: user._id, email: user.email } });
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, password } = req.body as LoginBody;

    if (!email || !password) {
      res.status(400).json({ error: 'email and password are required' });
      return;
    }

    // Explicitly select passwordHash which is excluded by default.
    const user = await User.findOne({ email }).select('+passwordHash');

    const valid = user ? await user.comparePassword(password) : false;

    // Uniform response to prevent user enumeration.
    if (!user || !valid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = signToken({ userId: String(user._id), email: user.email });

    res.json({ token, user: { id: user._id, email: user.email } });
  } catch (err) {
    next(err);
  }
}
