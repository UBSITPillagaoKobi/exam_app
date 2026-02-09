import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  userProfile : {name:string , email:string, age:number, location:string, course:string} = {name:"Pillagao, Kobi Bryanth D.", email:"20187699@s.ubaguio.edu",age:19,location:"Simpa,Ampucao,Itogon,Benguet",course:"BSIT"};
}
