import React from 'react';
import { MessageItem } from './MessageItem';
import { ChatMessage } from '../../types';

interface ChatOutputProps {
    messages: ChatMessage[];
}

const ChatOutput: React.FC<ChatOutputProps> = ({ messages }) => {
    return (
        <div className="chat-output">
            {messages.map((message, index) => (
                <MessageItem key={index} message={message} />
            ))}
        </div>
    );
};

export default ChatOutput;