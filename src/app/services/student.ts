import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Student {
  private apiUrl='https://localhost:7227/api/Student';
  constructor(private http:HttpClient){}
  getStudents(){
    return this.http.get<any[]>(this.apiUrl);
  }

  addStudent(student:any){
    return this.http.post(this.apiUrl, student);
  }

  deleteStudent(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getStudent(id:number){
    return this.http.get<any>(`${this.apiUrl}/${id}`);  
  }

  updateStudent(id:number,data:any){
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
}
