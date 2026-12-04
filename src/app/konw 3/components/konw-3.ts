import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw3TopicRoutes } from '../konw-3.routes';

@Component({
  selector: 'app-konw-3',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-3.html',
})
export class Konw3 {
  protected readonly topicRoutes = konw3TopicRoutes;
}
