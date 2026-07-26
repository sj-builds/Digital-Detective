import "express";

declare global {
  namespace Express {
    interface User {
      id: string;
    }

    interface Request {
      requestId: string;
      user?: User;
    }
  }
}

export {};