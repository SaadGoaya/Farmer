import { useEffect, useState } from 'react';

const CHAT_HISTORY_KEY = 'AgriGuideAiChatHistory_v2_no_auth';

const useChatHistory = () => {
    const [chatHistory, setChatHistory] = useState([]);

    useEffect(() => {
        const loadChatHistory = () => {
            try {
                const storedHistory = localStorage.getItem(CHAT_HISTORY_KEY);
                if (storedHistory) {
                    setChatHistory(JSON.parse(storedHistory));
                }
            } catch (error) {
                console.error("Error loading chat history:", error);
                setChatHistory([]);
            }
        };

        loadChatHistory();
    }, []);

    const saveChatHistory = (newMessage) => {
        const updatedHistory = [...chatHistory, newMessage];
        setChatHistory(updatedHistory);
        try {
            localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updatedHistory));
        } catch (error) {
            console.error("Error saving chat history:", error);
        }
    };

    const clearChatHistory = () => {
        setChatHistory([]);
        localStorage.removeItem(CHAT_HISTORY_KEY);
    };

    return {
        chatHistory,
        saveChatHistory,
        clearChatHistory,
    };
};

export default useChatHistory;