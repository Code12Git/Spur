import { fromEnv } from "../utils";
import _ from "lodash";
import { Response } from 'express';

interface AppError extends Error {
    responseCode?: number;
    code?: string;
    errorInfo?: any;
}

interface ResponseOptions {
    responseCode?: number;
    headers?: Record<string, string>;
}

function sendErrorResponse(response: Response, error: AppError) {
    let err: any = error;
    err.message = error.message;
    let responseObject: any = {};
    if (err.name === "AppError") {
        response.status(err.responseCode || 400);
        responseObject = {
            code: err.code || "BAD_REQUEST",
            message: err.message,
            statusCode: err.responseCode || 400,
            data: {},
        };

        if (!_.isEmpty(err.errorInfo)) {
            responseObject.data.info = _.get(err, "errorInfo", null);
        }
    } else {
        response.status(500);
        let errorMessage: string;
        if (fromEnv("NODE_ENV") === "production") {
            errorMessage = "Internal Server Error";
        } else {
            errorMessage = "Something went wrong. Our team will look into it.";
        }

        responseObject = {
            code: "INTERNAL_SERVER_ERROR",
            message: errorMessage,
            statusCode: 500,
            data: {},
        };
    }

    if (_.isEmpty(responseObject.data)) {
        responseObject.data = undefined;
    }

    response.set("Cache-Control", "no-cache, no-store, must-revalidate");
    response.set("Pragma", "no-cache");
    response.set("Expires", "0");
    response.send(responseObject);
}

function sendSuccessResponse(response: Response, data: any, message: string, options: ResponseOptions = {}) {
    const responseCode = options.responseCode ? options.responseCode : 200;
    response.status(responseCode);

    const responseObject = {
        code: "OK",
        message: message || "Success",
        statusCode: options.responseCode || 200,
        data,
    };

    response.set("Cache-Control", "no-cache, no-store, must-revalidate");
    response.set("Pragma", "no-cache");
    response.set("Expires", "0");

    let additional_headers = options.headers;
    additional_headers = additional_headers || {};

    for (const header_key in additional_headers) {
        response.set(header_key, additional_headers[header_key]);
    }

    response.send(responseObject);
}

export  { sendErrorResponse, sendSuccessResponse };