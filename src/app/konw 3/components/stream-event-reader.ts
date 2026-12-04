import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivityStreamService } from '../services/activity-stream.service';

@Component({
  selector: 'app-stream-event-reader',
  templateUrl: './stream-event-reader.html',
})
export class StreamEventReader {
  private readonly activityStream = inject(ActivityStreamService);
  protected readonly latestEvent = toSignal(this.activityStream.events$, { initialValue: null });
}
