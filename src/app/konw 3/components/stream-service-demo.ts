import { Component } from '@angular/core';
import { StreamEventPublisher } from './stream-event-publisher';
import { StreamEventReader } from './stream-event-reader';

@Component({
  selector: 'app-stream-service-demo',
  imports: [StreamEventPublisher, StreamEventReader],
  templateUrl: './stream-service-demo.html',
})
export class StreamServiceDemo {}
