export class AppError extends Error {
    code: string;
    responseCode: number;
    errorInfo: any;

    constructor(code: string, message: string, responseCode: number, errorInfo: any = {}) {
        super(message);
        this.name = 'AppError';
        this.code = code;
        this.responseCode = responseCode;
        this.errorInfo = errorInfo;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, AppError);
        } else {
            this.stack = (new Error()).stack;
        }
    }
}