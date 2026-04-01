import { Component } from '@angular/core';
import { Student } from '../services/student';
import { Router ,RouterModule} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';
@Component({
  selector: 'app-students',
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
// students:any[]=[]

// constructor(private service:Student,private router:Router){
//   // this.students=this.service.getStudents();

//   this.service.getStudents().subscribe(data=>{
//     this.students=data;
//   })
// }

// deleteStudent(id:number){
//   this.service.deleteStudent(id)
// }

// editStudent(id:number){
//   this.router.navigate(['/editstudent',id])
// }

students = signal<any[]>([]);

  constructor(private service: Student, private router: Router) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getStudents().subscribe({
      next: (data) => {
        // 2. Use .set() to update the signal value
        this.students.set(data);
        console.log("Signal updated with:", this.students());
      },
      error: (err) => console.error(err)
    });
  }

  deleteStudent(id: number) {
    if(confirm("Delete this student?")) {
      this.service.deleteStudent(id).subscribe(() => {
        // 3. Fast UI update: filter the signal directly
        // this.students.update(prev => prev.filter(s => s.id !== id));
        this.students.update((prev: any[]) => prev.filter(s => s.id !== id));
      });
    }
  }

  editStudent(id: number) {
    this.router.navigate(['/editstudent', id]);
  }

 
}
