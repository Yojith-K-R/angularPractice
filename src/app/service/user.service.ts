import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Iuser, UserResponse } from '../models/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  http=inject(HttpClient)
  constructor() { }
  getData():Observable<UserResponse>{
     return this.http.get<UserResponse>("https://api.freeapi.app/api/v1/public/randomusers")
}
}
