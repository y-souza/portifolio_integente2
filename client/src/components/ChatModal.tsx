import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import { Agent } from '@/types/agent';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent: Agent | null;
}

export const ChatModal = ({ isOpen, onClose, agent }: ChatModalProps) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, isLoading, sendMessage, startChat, clearChat } = useChat();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && agent) {
      startChat(agent);
    } else if (!isOpen) {
      clearChat();
    }
  }, [isOpen, agent, startChat, clearChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const message = inputValue.trim();
    setInputValue('');
    await sendMessage(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !agent) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      data-testid="chat-modal-overlay"
    >
      <div className="w-full max-w-4xl h-[80vh] bg-card/95 backdrop-blur-xl rounded-xl border border-border flex flex-col overflow-hidden" data-testid="chat-modal">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-primary/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-2xl" data-testid="chat-agent-avatar">
              {agent.avatar}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground" data-testid="chat-agent-name">
                {agent.name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full status-pulse"></div>
                <span>Online</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-border hover:bg-muted transition-colors flex items-center justify-center text-xl"
            data-testid="close-chat-button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar" data-testid="chat-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 mb-4 ${message.sender === 'user' ? 'justify-end' : ''}`}
              data-testid={`message-${message.id}`}
            >
              {message.sender === 'user' ? (
                <>
                  <div className="bg-primary rounded-lg p-3 max-w-md">
                    <p className="text-sm text-primary-foreground">{message.content}</p>
                  </div>
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm">👤</div>
                </>
              ) : (
                <>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm">
                    {agent.avatar}
                  </div>
                  <div className="bg-muted rounded-lg p-3 max-w-md">
                    <p className="text-sm">{message.content}</p>
                  </div>
                </>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-center gap-3" data-testid="typing-indicator">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm">
                {agent.avatar}
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-border">
          <form onSubmit={handleSubmit} className="flex gap-3" data-testid="chat-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite sua mensagem..."
              className="flex-1 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring chat-input"
              disabled={isLoading}
              data-testid="chat-input"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="send-button"
            >
              {isLoading ? 'Enviando...' : 'Enviar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
