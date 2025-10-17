import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactMessageSchema.parse(req.body);
      
      const message = await storage.saveContactMessage(validatedData);
      
      console.log("📨 New contact message received:");
      console.log(`From: ${message.name} (${message.email})`);
      console.log(`Message: ${message.message}`);
      
      res.json({ 
        success: true, 
        message: "Message received successfully! I'll get back to you soon." 
      });
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(400).json({ 
        success: false, 
        message: "Failed to send message. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
