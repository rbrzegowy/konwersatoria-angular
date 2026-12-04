import { Component } from '@angular/core';
import { SignalServiceControls } from './signal-service-controls';
import { SignalServiceFeed } from './signal-service-feed';

@Component({
  selector: 'app-signal-service-demo',
  imports: [SignalServiceControls, SignalServiceFeed],
  templateUrl: './signal-service-demo.html',
})
export class SignalServiceDemo {}
