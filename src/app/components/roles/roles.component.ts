import { Component } from '@angular/core';
import { flushMicrotasks } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss'
})
export class RolesComponent {

  name:string="yojith"
  isDisabled:boolean=true
  str=""
  marks:number=0
  // if(str.length>5) isDisabled=false
  toggle(){
    this.isDisabled=!this.isDisabled
  }
  // updateMarks(){
  //   this.marks=
  // }

}
