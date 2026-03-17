import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { users } from './userDataType';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  url="https://json-database-2.onrender.com/users"
  constructor(private http:HttpClient){

  }
  getusers(){
    return this.http.get<users[]>(this.url)
  }
  savedUsers(data:users){
    return this.http.post<users>(this.url,data)
  }
  deleteuser(id:string){
    return this.http.delete(`${this.url}/${id}`)
  }
  deleteuserbyid(id:string){
    return this.http.delete(`${this.url}/${id}`)
  }
  updateusers(data:users){
    return this.http.put<users>(`${this.url}/${data.id}`,data)
  }
}
