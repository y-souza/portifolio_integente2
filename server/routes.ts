import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || 'https://n8n-n8n.hhqray.easypanel.host/webhook/site';

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat proxy route to handle webhook communication and avoid CORS issues
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, agent_context, agent_name, agent_specialization, timestamp, session_id } = req.body;

      // Validate required fields
      if (!message || !agent_context || !agent_name) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Add timeout to prevent hanging
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      try {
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
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        // If webhook returned error status, return friendly fallback
        if (!response.ok) {
          console.log('Webhook returned non-ok status:', response.status);
          return res.status(200).send('Obrigado pela sua mensagem! Seu agente especializado está processando sua solicitação e responderá em breve.');
        }

        // Get response text from successful webhook
        const responseText = await response.text();
        
        // Return the successful webhook response to the frontend
        res.status(200).send(responseText);
      } catch (fetchError) {
        clearTimeout(timeoutId);
        // Handle timeout or network errors
        console.log('Webhook request failed:', fetchError instanceof Error ? fetchError.name : 'Unknown error');
        return res.status(200).send('Obrigado pela sua mensagem! Seu agente especializado está processando sua solicitação e responderá em breve.');
      }
    } catch (error) {
      console.error('Error in chat proxy:', error instanceof Error ? error.message : 'Unknown error');
      // Always return 200 with friendly text to prevent raw JSON in UI
      res.status(200).send('Obrigado pela sua mensagem! Seu agente especializado está processando sua solicitação e responderá em breve.');
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
