import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";
import {
  CustomError,
  ErrorCodes,
  type ErrorCode,
} from "@/domain/errors/custom-error";

interface ErrorResponse {
  statusCode: number;
  body: {
    ok: false;
    error: {
      title: string;
      message: string;
      code: ErrorCode;
      details: string | null;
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
          title: error.title,
          message: error.message,
          code: error.code,
          details: error.details,
        },
      },
    };
  }

  return {
    statusCode: 500,
    body: {
      ok: false,
      error: {
        title: "Internal Server Error",
        message: "Internal server error",
        code: ErrorCodes.INTERNAL_ERROR,
        details: null,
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
