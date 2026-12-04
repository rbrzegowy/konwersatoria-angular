import { Service } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ActivityEvent } from '../models/activity-event';

@Service()
export class ActivityStreamService {
  private readonly eventSubject = new Subject<ActivityEvent>();
  private nextEventId = 1;
  readonly events$: Observable<ActivityEvent> = this.eventSubject.asObservable();

  publish(message: string): void {
    this.eventSubject.next({ id: this.nextEventId, message });
    this.nextEventId += 1;
  }
}
