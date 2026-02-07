// This file defines TypeScript types used throughout the frontend application.

export interface ChatMessage {
    id: string;
    content: string;
    sender: 'user' | 'ai';
    timestamp: string;
}

export interface ChatHistory {
    messages: ChatMessage[];
}

export interface AiResponse {
    content: string;
    finishReason?: string;
}

export interface User {
    id: string;
    name: string;
}