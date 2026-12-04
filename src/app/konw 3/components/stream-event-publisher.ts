import { Component, inject } from '@angular/core';
import { ActivityStreamService } from '../services/activity-stream.service';

@Component({
  selector: 'app-stream-event-publisher',
  templateUrl: './stream-event-publisher.html',
})
export class StreamEventPublisher {
  private readonly activityStream = inject(ActivityStreamService);

  protected publish(): void {
    this.activityStream.publish('Komponent wysłał nowe zdarzenie.');
  }
}
