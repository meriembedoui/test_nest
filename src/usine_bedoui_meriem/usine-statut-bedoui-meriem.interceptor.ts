import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class UsineStatutBedouiMeriemInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const transform = (usine: any) => {
          const statut = !!usine.statut; 
          return statut ? usine : { nom: usine.nom };
        };

        if (Array.isArray(data)) {
          return data.map(transform);
        }

        return transform(data);
      }),
    );
  }
}
