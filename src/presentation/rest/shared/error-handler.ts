import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";
import { CustomError } from "@/domain/errors/custom-error";

interface ErrorResponse {
  statusCode: number;
  body: {
    ok: false;
    error: {
      message: string;
    };
  };
}

const getUserId = (req: Request): string | null => {
  try {
    return getAuth(req)?.userId ?? null;
  } catch {
    return null;
  }
};

const toErrorResponse = (error: unknown): ErrorResponse => {
  if (error instanceof CustomError) {
    return {
      statusCode: error.statusCode,
      body: {
        ok: false,
        error: {
          message: error.message,
        },
      },
    };
  }

  return {
    statusCode: 500,
    body: {
      ok: false,
      error: {
        message: "Internal server error",
      },
    },
  };
};

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) {
    return next(error);
  }

  if (!(error instanceof CustomError)) {
    const normalized =
      error instanceof Error
        ? error
        : new Error("Non-Error thrown", { cause: error });

    console.error({
      name: normalized.name,
      message: normalized.message,
      stack: normalized.stack,
      cause: normalized.cause,
      method: req.method,
      url: req.originalUrl,
      userId: getUserId(req),
    });
  }

  const { statusCode, body } = toErrorResponse(error);
  return res.status(statusCode).json(body);
};
