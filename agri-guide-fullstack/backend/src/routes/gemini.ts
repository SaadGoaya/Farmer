import { Router } from 'express';
import { getGeminiResponse } from '../controllers/geminiController';

const router = Router();

// Define the route for the Gemini API
router.post('/gemini', getGeminiResponse);

export default router;