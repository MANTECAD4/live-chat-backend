export const ErrorCodes = {
  UNAUTHORIZED: "UNAUTHORIZED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  EXPIRED_TOKEN: "EXPIRED_TOKEN",
  INVALID_TOKEN: "INVALID_TOKEN",
  ALREADY_REGISTERED: "ALREADY_REGISTERED",
  INVALID_DATA: "INVALID_DATA",
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

export interface CustomErrorOptions {
  title: string;
  message: string;
  code: ErrorCode;
  details?: string | null;
  cause?: unknown;
}

export class CustomError extends Error {
  public readonly statusCode: number;
  public readonly title: string;
  public readonly code: ErrorCode;
  public readonly details: string | null;

  private constructor(statusCode: number, options: CustomErrorOptions) {
    super(
      options.message,
      options.cause === undefined ? undefined : { cause: options.cause },
    );
    this.name = "CustomError";
    this.statusCode = statusCode;
    this.title = options.title;
    this.code = options.code;
    this.details = options.details ?? null;
  }

  private static create(statusCode: number, options: CustomErrorOptions) {
    return new CustomError(statusCode, options);
  }

  public static badRequest(options: CustomErrorOptions) {
    return CustomError.create(400, options);
  }

  public static unauthorized(options: CustomErrorOptions) {
    return CustomError.create(401, options);
  }
}
