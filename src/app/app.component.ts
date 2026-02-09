import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NaviComponent } from './copms/navi/navi.component';
import { HomeComponent } from './copms/home/home.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NaviComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'exam_app';
}
