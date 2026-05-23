import { Component, inject, OnInit } from '@angular/core';
import { RolesComponent } from '../roles/roles.component';
import { DesignationComponent } from '../designation/designation.component';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Iuser, UserResponse } from '../../models/user';
import { UserService } from '../../service/user.service';
import { RouterOutlet } from '@angular/router';





@Component({
  selector: 'app-master',
  standalone: true,
  imports: [RolesComponent, DesignationComponent, CommonModule, RouterOutlet],
  templateUrl: './master.component.html',
  styleUrl: './master.component.scss'
})


export class MasterComponent implements OnInit {

  
  http=inject(HttpClient)
  userService=inject(UserService)
  componentName:string="roles"
  displayComponent(role:string){
    this.componentName=role
  }

  users:Iuser[]=[]
  isLoading:boolean=true


  ngOnInit(): void {
    this.userService.getData().subscribe((res:UserResponse)=>{
      this.users=res.data.data
      this.isLoading=false;
    },error=>{
      console.log(error)
      this.isLoading=true
    });
    
  }

  
  
  
}
