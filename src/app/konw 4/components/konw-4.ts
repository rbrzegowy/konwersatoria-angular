import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw4TopicRoutes } from '../konw-4.routes';

@Component({
  selector: 'app-konw-4',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-4.html',
})
export class Konw4 {
  protected readonly topicRoutes = konw4TopicRoutes;
}
