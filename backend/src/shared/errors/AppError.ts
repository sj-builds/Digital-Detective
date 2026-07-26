export interface AppErrorOptions {
  message: string;
  statusCode: number;
  code: string;
  details?: unknown;
  cause?: unknown;
  isOperational?: boolean;
}

export abstract class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;
  public readonly isOperational: boolean;
  public readonly timestamp: Date;

  protected constructor(options: AppErrorOptions) {
    super(options.message, {
      cause: options.cause,
    });

    this.name = new.target.name;
    this.statusCode = options.statusCode;
    this.code = options.code;
    this.details = options.details;
    this.isOperational = options.isOperational ?? true;
    this.timestamp = new Date();

    Error.captureStackTrace?.(this, new.target);
    Object.setPrototypeOf(this, new.target.prototype);
    Object.freeze(this);
  }
}