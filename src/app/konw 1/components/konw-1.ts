import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw1TopicRoutes } from '../konw-1.routes';

@Component({
  selector: 'app-konw-1',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-1.html',
})
export class Konw1 {
  protected readonly topicRoutes = konw1TopicRoutes;
}
