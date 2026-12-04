import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw7TopicRoutes } from '../konw-7.routes';

@Component({
  selector: 'app-konw-7',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-7.html',
})
export class Konw7 {
  protected readonly topicRoutes = konw7TopicRoutes;
}
