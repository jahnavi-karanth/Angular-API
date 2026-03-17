import { Component, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { users } from '../../services/userDataType';
import { TitleCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [TitleCasePipe, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  usersdata=signal<users[]|undefined>(undefined)
  constructor(private userservice:UserService,private router:Router){

  }
  ngOnInit(){
    this.getuser()
  }
  getuser(){
    this.userservice.getusers().subscribe((data)=>{
      console.log(data)
      this.usersdata.set(data)
    })
  }
  deleteuser(id:undefined|string){
    if(id){
      this.userservice.deleteuser(id).subscribe((resp)=>{
        if(resp){
          this.getuser()
        }
      })
    }
  }

}
