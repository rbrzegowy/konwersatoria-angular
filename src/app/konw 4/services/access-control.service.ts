import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AccessControlService {
  private readonly authenticated = signal(false);

  readonly isAuthenticated = this.authenticated.asReadonly();

  toggleAuthentication(): void {
    this.authenticated.update((isAuthenticated) => !isAuthenticated);
  }
}
