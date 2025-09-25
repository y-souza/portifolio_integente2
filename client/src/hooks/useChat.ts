import { useState, useCallback } from 'react';
import { ChatMessage, Agent, WebhookPayload } from '@/types/agent';

const CHAT_API_URL = '/api/chat';

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(null);

  const generateSessionId = useCallback(() => {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  const addMessage = useCallback((content: string, sender: 'user' | 'bot') => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      sender,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const sendMessage = useCallback(async (message: string) => {
    if (!currentAgent || !message.trim()) return;

    // Add user message immediately
    addMessage(message, 'user');
    setIsLoading(true);

    const webhookPayload: WebhookPayload = {
      message: message.trim(),
      agent_context: currentAgent.context,
      agent_name: currentAgent.name,
      agent_specialization: currentAgent.specialization,
      timestamp: new Date().toISOString(),
      session_id: generateSessionId(),
    };

    try {
      console.log('Sending message to chat API:', webhookPayload);
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(webhookPayload),
      });

      console.log('Chat API response status:', response.status, response.ok);
      
      if (!response.ok) {
        console.error('Chat API returned error status:', response.status);
        addMessage(
          'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente em alguns instantes.',
          'bot'
        );
        return;
      }

      const result = await response.text();
      console.log('Chat API response:', result);
      
      // Add bot response
      addMessage(
        result || 'Obrigado pela sua mensagem! Irei processar e responder em breve.',
        'bot'
      );
    } catch (error) {
      console.error('Error sending message:', error);
      addMessage(
        'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente em alguns instantes.',
        'bot'
      );
    } finally {
      setIsLoading(false);
    }
  }, [currentAgent, addMessage, generateSessionId]);

  const startChat = useCallback((agent: Agent) => {
    setCurrentAgent(agent);
    setMessages([
      {
        id: 'welcome',
        content: `Olá! Sou seu assistente especializado em ${agent.specialization.toLowerCase()}. Como posso ajudá-lo hoje?`,
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setCurrentAgent(null);
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    currentAgent,
    sendMessage,
    startChat,
    clearChat,
  };
};
