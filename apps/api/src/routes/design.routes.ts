import { Router } from 'express';
import { generateDesign, listDesigns } from '../controllers/design.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// All design routes require a valid JWT.
router.use(authMiddleware);

router.post('/generate', generateDesign);
router.get('/', listDesigns);

export default router;
