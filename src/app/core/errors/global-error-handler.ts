import { ErrorHandler, Injectable } from '@angular/core';

import { toAppError } from './app-error';

/**
 * Application-wide fallback error handler. Normalizes unexpected errors to
 * `AppError` so internal stack traces never leak to user-facing states.
 */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    const appError = toAppError(error);
    console.error(`[FinLARES:${appError.kind}]`, error);
  }
}
