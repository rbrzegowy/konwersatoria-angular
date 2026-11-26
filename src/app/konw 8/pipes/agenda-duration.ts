import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'agendaDuration' })
export class AgendaDurationPipe implements PipeTransform {
  /** Każdy element to nieujemna, całkowita liczba minut. */
  transform(durations: readonly number[] | null | undefined): string {
    const totalMinutes = durations?.reduce((total, duration) => total + duration, 0) ?? 0;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) {
      return `${minutes} min`;
    }

    if (minutes === 0) {
      return `${hours} godz.`;
    }

    return `${hours} godz. ${minutes} min`;
  }
}
