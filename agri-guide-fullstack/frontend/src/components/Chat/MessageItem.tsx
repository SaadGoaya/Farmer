import React from 'react';

interface MessageItemProps {
    sender: 'user' | 'ai';
    content: string;
    timestamp: string;
}

const MessageItem: React.FC<MessageItemProps> = ({ sender, content, timestamp }) => {
    const messageClass = sender === 'user' ? 'user-message' : 'ai-message';

    return (
        <div className={`log-entry ${messageClass}`}>
            <div className="message-header">
                <span className="log-sender">{sender === 'user' ? 'You' : 'AgriGuide AI'}</span>
                <span className="log-time">{new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="log-content">{content}</div>
        </div>
    );
};

export default MessageItem;