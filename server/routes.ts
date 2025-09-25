import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const WEBHOOK_URL = 'https://n8n-n8n.hhqray.easypanel.host/webhook/site';

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat proxy route to handle webhook communication and avoid CORS issues
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, agent_context, agent_name, agent_specialization, timestamp, session_id } = req.body;

      // Validate required fields
      if (!message || !agent_context || !agent_name) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Forward the request to the n8n webhook
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          agent_context,
          agent_name,
          agent_specialization,
          timestamp,
          session_id,
        }),
      });

      // Get response text from webhook
      const responseText = await response.text();
      
      // Check if webhook returned an error (non-2xx status or error-like JSON)
      if (!response.ok || responseText.includes('"code":404') || responseText.includes('"error"')) {
        console.log('Webhook returned error:', response.status, responseText);
        return res.status(200).send('Obrigado pela sua mensagem! Seu agente especializado está processando sua solicitação e responderá em breve.');
      }
      
      // Return the successful webhook response to the frontend
      res.status(200).send(responseText);
    } catch (error) {
      console.error('Error proxying to webhook:', error);
      res.status(500).json({ 
        error: 'Failed to connect to chat service',
        message: 'Obrigado pela sua mensagem! Irei processar e responder em breve.'
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
