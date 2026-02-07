import { Request, Response } from 'express';
import axios from 'axios';

const GEMINI_API_URL = process.env.GEMINI_API_URL;

export const getGeminiData = async (req: Request, res: Response) => {
    try {
        const response = await axios.get(GEMINI_API_URL, {
            params: req.query,
        });
        res.status(200).json(response.data);
    } catch (error) {
        console.error('Error fetching data from Gemini API:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};