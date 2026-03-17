import { Component, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  selector: 'app-new-delete',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './new-delete.html',
  styleUrl: './new-delete.css',
})
export class NewDelete {
  id=new FormControl('')
  idd=signal('')
  constructor(private router:Router, private userservice: UserService){}
  deleteUserbyid(){
    if(this.idd()){
      this.userservice.deleteuserbyid(this.idd()).subscribe((resp)=>{
        if(resp){
          this.router.navigate(['/userlist'])
        }
      })
    }
    
  }
}
