import { RequestHandler } from "express";

export const ping: RequestHandler = (_, res) => {
  res.json({ pong: true });
};
