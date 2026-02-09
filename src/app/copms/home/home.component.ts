import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  description: string = 'This app is only made for our prelims examination, and it only has the Home, Profile, and Registration';
  studentName: string = "Pillagao, Kobi Bryanth D.";
  studentId: number = 20187699;
  isActive: boolean = true
  welcomemsg: string = 'Hello! And welcome to our app.';
}
