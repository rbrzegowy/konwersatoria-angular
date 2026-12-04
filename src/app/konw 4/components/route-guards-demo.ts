import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { map } from 'rxjs';
import { AccessControlService } from '../services/access-control.service';

@Component({
  selector: 'app-route-guards-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './route-guards-demo.html',
})
export class RouteGuardsDemo {
  private readonly accessControl = inject(AccessControlService);
  private readonly route = inject(ActivatedRoute);

  protected readonly isAuthenticated = this.accessControl.isAuthenticated;
  protected readonly returnUrl = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('returnUrl'))),
    { initialValue: this.route.snapshot.queryParamMap.get('returnUrl') },
  );

  protected toggleAuthentication(): void {
    this.accessControl.toggleAuthentication();
  }
}
