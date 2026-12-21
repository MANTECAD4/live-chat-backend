export class CustomError extends Error {
  public readonly statusCode: number;

  private constructor(statusCode: number, message: string, cause?: unknown) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = "CustomError";
    this.statusCode = statusCode;
  }

  private static create(statusCode: number, message: string, cause?: unknown) {
    return new CustomError(statusCode, message, cause);
  }

  public static badRequest(message: string, cause?: unknown) {
    return CustomError.create(400, message, cause);
  }

  public static unauthorized(message: string, cause?: unknown) {
    return CustomError.create(401, message, cause);
  }
}
