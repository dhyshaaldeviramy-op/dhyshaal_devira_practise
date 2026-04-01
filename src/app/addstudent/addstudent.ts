import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student } from '../services/student';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-addstudent',
  standalone:true,
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './addstudent.html',
  styleUrl: './addstudent.css',
})
export class Addstudent {
studentform=new FormGroup({
name: new FormControl('',Validators.required),
email:new FormControl('',[Validators.required,Validators.email]),
course:new FormControl('',Validators.required),
age:new FormControl('',[Validators.required,Validators.min(18)])
})

constructor(private service:Student,private router:Router){}

submit(){
  // this.service.addStudent(this.studentform.value)
  // this.router.navigate(['/students'])

  this.service.addStudent(this.studentform.value).subscribe(()=>{
    this.router.navigate(['/students']);
  })
}
}
