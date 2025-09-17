"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const logger_1 = require("../middleware/logger");
function sanitizeForLog(input) {
    return input.replace(/[\r\n\t]/g, '_').substring(0, 1000);
}
let AllExceptionsFilter = class AllExceptionsFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const message = exception instanceof common_1.HttpException
            ? exception.getResponse()?.message || exception.message
            : 'Internal server error';
        this.logException(exception, request, status);
        const errorResponse = {
            success: false,
            statusCode: status,
            error: exception instanceof common_1.HttpException
                ? exception.name
                : 'Internal Server Error',
            message,
            path: request.url,
            timestamp: new Date().toISOString(),
        };
        response.status(status).json(errorResponse);
    }
    logException(exception, request, status) {
        const { method, url } = request;
        const timestamp = new Date().toISOString();
        const logContext = {
            method,
            url,
            statusCode: status,
            timestamp,
        };
        if (exception instanceof common_1.HttpException) {
            const logMessage = `HTTP Exception: ${method} ${sanitizeForLog(url)} - ${status}`;
            if (status >= 500) {
                logger_1.logger.error(logMessage, {
                    ...logContext,
                    error: exception.message,
                    stack: exception.stack,
                    response: exception.getResponse(),
                });
            }
            else if (status >= 400) {
                logger_1.logger.warn(logMessage, {
                    ...logContext,
                    error: exception.message,
                });
            }
            else {
                logger_1.logger.info(logMessage, logContext);
            }
        }
        else if (exception instanceof Error) {
            logger_1.logger.error(`Unhandled Error: ${method} ${sanitizeForLog(url)} - ${status}`, {
                ...logContext,
                error: sanitizeForLog(exception.message),
                stack: exception.stack,
                name: exception.name,
            });
        }
        else {
            logger_1.logger.error(`Unknown Exception: ${method} ${sanitizeForLog(url)} - ${status}`, {
                ...logContext,
                error: sanitizeForLog(String(exception)),
                type: typeof exception,
            });
        }
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=http-exception.filter.js.map