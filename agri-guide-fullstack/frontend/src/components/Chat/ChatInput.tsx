import React, { useState } from 'react';

const ChatInput: React.FC<{ onSend: (message: string) => void }> = ({ onSend }) => {
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (inputValue.trim()) {
            onSend(inputValue.trim());
            setInputValue('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="chat-input-area">
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Ask AgriGuide about courses, careers, or online work..."
                className="chat-input"
            />
            <button type="submit" className="send-btn">Send</button>
        </form>
    );
};

export default ChatInput;