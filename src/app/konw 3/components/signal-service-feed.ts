import { Component, inject } from '@angular/core';
import { SharedMessageService } from '../services/shared-message.service';

@Component({
  selector: 'app-signal-service-feed',
  templateUrl: './signal-service-feed.html',
})
export class SignalServiceFeed {
  protected readonly messages = inject(SharedMessageService).messages;
}
