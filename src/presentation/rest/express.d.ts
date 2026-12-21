/// <reference types="@clerk/express/env" />

export {};

declare global {
  namespace Express {
    interface Request {
      validatedBody?: Record<string, any>;
      validatedParams?: Record<string, any>;
      validatedQuery?: Record<string, any>;
    }
  }
}
