import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { AddUser } from './components/add-user/add-user';
import { EditUser } from './components/edit-user/edit-user';
import { NewDelete } from './components/new-delete/new-delete';

export const routes: Routes = [
    {path:'',component:UserList},
    {path:'userlist',component:UserList},
    {path:'add',component:AddUser},
    {path:'edit/:id',component:EditUser},
    {path:'newdelete',component:NewDelete}
];
