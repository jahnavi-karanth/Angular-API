import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { users } from '../../services/userDataType';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
  name=new FormControl('')
  email=new FormControl('')
  age=new FormControl('')

  constructor(private userservice:UserService,private router:Router){}
  adduser(){
    let name=this.name.value
    let email=this.email.value
    let age=this.age.value
    console.log(name,age,email)
    if(name && age && email){
      let data:users={
        name:name,
        age:Number(age),
        email:email
      }
      this.userservice.savedUsers(data).subscribe((resp)=>{
        if(resp){
          this.router.navigate(['/userlist'])
        }
      })
    }
  }

}
