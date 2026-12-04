import { Component, inject } from '@angular/core';
import { SharedMessageService } from '../services/shared-message.service';

@Component({
  selector: 'app-signal-service-controls',
  templateUrl: './signal-service-controls.html',
})
export class SignalServiceControls {
  private readonly messageService = inject(SharedMessageService);

  protected addMessage(): void {
    this.messageService.addMessage();
  }
}
