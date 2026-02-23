import express from "express";
import { Client } from "../entities/Client";

export const route = express.Router();

route.post("/api/client", async (req, res) => {
  const clientData = req.body;
  const newClient = Client.create(clientData);
  const savedClient = await newClient.save();
  res.json(savedClient);
});
