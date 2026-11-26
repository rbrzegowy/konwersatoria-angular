import { Component, computed, signal } from '@angular/core';
import { AgendaDurationPipe } from '../pipes/agenda-duration';
import { ExcerptPipe } from '../pipes/excerpt';

@Component({
  selector: 'app-konw-8-custom-pipes',
  imports: [ExcerptPipe, AgendaDurationPipe],
  templateUrl: './custom-pipes-demo.html',
})
export class CustomPipesDemo {
  protected readonly description =
    'Zbuduj panel zapisów na warsztaty. W trakcie pracy nauczysz się dobierać dyrektywy i pipe’y do typowych problemów w szablonach Angulara.';

  protected readonly excerptLimit = signal(52);
  protected readonly includesBreak = signal(false);
  protected readonly agendaMinutes = computed(() =>
    this.includesBreak() ? [40, 15, 50] : [40, 50],
  );
}
