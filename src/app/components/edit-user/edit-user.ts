import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { filter } from 'rxjs';
import { users } from '../../services/userDataType';

@Component({
  selector: 'app-edit-user',
  imports: [],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.css',
})
export class EditUser {
  id=signal('')
  name=signal('')
  email=signal('')
  age=signal('')
  constructor(private activatedroute:ActivatedRoute,private userservice:UserService, private router:Router){

  }
  ngOnInit(){
    this.activatedroute.params.subscribe((data)=>{
      this.id.set(data['id'])
      console.log(this.id())
    })
    this.userservice.getusers().subscribe((data)=>{
      data.filter((item)=>{
        if(item.id?.toString()==this.id()){
          this.name.set(item.name)
          this.email.set(item.email)
          this.age.set(item.age.toString())
          console.log(item.name,item.email,item.age.toString())
        } 
      })
    })
  }
  savechanges(){
    this.userservice.updateusers({id:this.id(), name:this.name(),age:parseInt(this.age()),email:this.email()}).subscribe((resp)=>{
      if(resp){
        console.log("updated u dumb bitch");
        this.router.navigate(['/userlist'])
      }
    })
  }
}
