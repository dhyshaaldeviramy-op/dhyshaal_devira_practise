import { Component } from '@angular/core';
import { Student } from '../services/student';
import { Router ,ActivatedRoute} from '@angular/router';
import { FormControl,FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-editstudent',
  imports: [ReactiveFormsModule],
  templateUrl: './editstudent.html',
  styleUrl: './editstudent.css',
})
export class Editstudent {

 id:any;

 studentForm = new FormGroup({
  name:new FormControl(''),
  email:new FormControl(''),
  course:new FormControl('')
 });

 constructor(private route:ActivatedRoute,private service:Student,private router:Router){

  this.id = this.route.snapshot.params['id'];
  this.service.getStudent(this.id).subscribe((data) => {
  this.studentForm.setValue(data);
});

 }

 update(){

  this.service.updateStudent(this.id,this.studentForm.value);

  this.router.navigate(['/students']);

 }
}
