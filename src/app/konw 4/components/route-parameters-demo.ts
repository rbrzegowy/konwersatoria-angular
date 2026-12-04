import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

const catalogItems = [
  { id: '101', name: 'Angular Router', category: 'Framework' },
  { id: '202', name: 'Signals', category: 'Reaktywność' },
  { id: '303', name: 'TypeScript', category: 'Język' },
];

@Component({
  selector: 'app-route-parameters-demo',
  imports: [RouterLink],
  templateUrl: './route-parameters-demo.html',
})
export class RouteParametersDemo {
  private readonly route = inject(ActivatedRoute);

  protected readonly items = catalogItems;
  protected readonly itemId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('itemId'))),
    { initialValue: this.route.snapshot.paramMap.get('itemId') },
  );
  protected readonly viewMode = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('view'))),
    { initialValue: this.route.snapshot.queryParamMap.get('view') },
  );
  protected readonly selectedItem = computed(() =>
    this.items.find((item) => item.id === this.itemId()),
  );
}
