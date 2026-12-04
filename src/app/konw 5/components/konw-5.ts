import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw5TopicRoutes } from '../konw-5.routes';

@Component({
  selector: 'app-konw-5',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-5.html',
})
export class Konw5 {
  protected readonly topicRoutes = konw5TopicRoutes;
}
