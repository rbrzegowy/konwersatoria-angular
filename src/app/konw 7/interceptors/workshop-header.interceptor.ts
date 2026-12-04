import { HttpInterceptorFn } from '@angular/common/http';
import { POSTS_API_URL } from '../helpers/http-api';

export const workshopHeaderInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith(POSTS_API_URL)) {
    return next(request);
  }

  const requestWithJsonAccept = request.clone({
    setHeaders: { Accept: 'application/json' },
  });

  return next(requestWithJsonAccept);
};
