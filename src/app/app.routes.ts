
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Students } from './students/students';
import { Addstudent } from './addstudent/addstudent';
import { Editstudent } from './editstudent/editstudent';
import { Component, NgModule } from '@angular/core';

 export const routes: Routes = [
{path:'',component:Login},
{path:'dashboard',component:Dashboard},
{path:'students',component:Students},
{path:'addstudent',component:Addstudent},
{path:'editstudent/:id',component:Editstudent}

];

@NgModule({
imports:[RouterModule.forRoot(routes)],
exports:[RouterModule]
})
 export class AppRoutingModule{}



