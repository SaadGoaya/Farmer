import React, { useEffect, useState } from 'react';
import ChatInput from '../components/Chat/ChatInput';
import ChatOutput from '../components/Chat/ChatOutput';
import { useChatHistory } from '../hooks/useChatHistory';

const AiAssistant: React.FC = () => {
    const [messages, setMessages] = useState([]);
    const { loadChatHistory, saveMessage } = useChatHistory();

    useEffect(() => {
        const history = loadChatHistory();
        setMessages(history);
    }, [loadChatHistory]);

    const handleSendMessage = async (message: string) => {
        const newMessage = { text: message, sender: 'user' };
        setMessages((prev) => [...prev, newMessage]);
        saveMessage(newMessage);

        // Simulate AI response
        const aiResponse = await fetchAiResponse(message);
        const aiMessage = { text: aiResponse, sender: 'ai' };
        setMessages((prev) => [...prev, aiMessage]);
        saveMessage(aiMessage);
    };

    const fetchAiResponse = async (message: string) => {
        // Call your backend API to get the AI response
        const response = await fetch('/api/gemini', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message }),
        });
        const data = await response.json();
        return data.response || "I'm sorry, I couldn't process that.";
    };

    return (
        <div className="ai-assistant">
            <h1>AgriGuide AI Assistant</h1>
            <ChatOutput messages={messages} />
            <ChatInput onSendMessage={handleSendMessage} />
        </div>
    );
};

export default AiAssistant;