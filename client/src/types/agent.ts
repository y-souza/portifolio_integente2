export interface Agent {
  id: string;
  name: string;
  avatar: string;
  context: string;
  specialization: string;
  description: string;
  gradientClass: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface WebhookPayload {
  message: string;
  agent_context: string;
  agent_name: string;
  agent_specialization: string;
  timestamp: string;
  session_id: string;
}
