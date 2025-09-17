import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
  } from "@nestjs/common";
  import { Observable } from "rxjs";
  import { map } from "rxjs/operators";
  
  @Injectable()
  export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
    intercept(context: ExecutionContext, next: CallHandler<T>): Observable<any> {
      return next.handle().pipe(
        map((data: any) => {
          // nếu trong controller có message thì lấy ra, không thì mặc định
          const message = typeof data === 'object' && data !== null && 'message' in data ? data.message : "OK";
          const result = typeof data === 'object' && data !== null && 'data' in data ? data.data : data;

          return {
            code: 0,
            message,
            data: result,
          };
        }),
      );
    }
  }
  