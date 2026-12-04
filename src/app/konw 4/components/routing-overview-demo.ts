import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-routing-overview-demo',
  imports: [RouterLink],
  templateUrl: './routing-overview-demo.html',
})
export class RoutingOverviewDemo {
  protected readonly routeConfigExample = `{
  path: ':itemId',
  loadComponent: () =>
    import('./components/route-parameters-demo').then(
      (module) => module.RouteParametersDemo,
    ),
}`;
}
