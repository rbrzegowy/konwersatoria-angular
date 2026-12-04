import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccessControlService } from '../services/access-control.service';

export const authenticatedGuard: CanActivateFn = (_route, state) => {
  const accessControl = inject(AccessControlService);
  const router = inject(Router);

  if (accessControl.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/konw-4', 'guards'], {
    queryParams: { returnUrl: state.url },
  });
};
