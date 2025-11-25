import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http: HttpClient) { }
private getAuthHeaders() {
  return {
    headers: new HttpHeaders({
      'Authorization': 'Bearer ' + localStorage.getItem('jwtToken') // Changed to 'jwtToken'
    })
  };
}

  getStudents() {
    return this.http.get('http://localhost:8080/students', this.getAuthHeaders());
  }

  deleteStudents(id: number): Observable<any[]> {
    return this.http.delete<any[]>(`http://localhost:8080/students/${id}`, this.getAuthHeaders());
  }

  updateStudent(student: any): Observable<any> {
    return this.http.put(`http://localhost:8080/students/${student.id}`, student, this.getAuthHeaders());
  }

getStudentById(id: string) {
  return this.http.get<any>(`http://localhost:8080/students/${id}`, this.getAuthHeaders());
}

  addStudent(student: any) {
    return this.http.post("http://localhost:8080/students", student, this.getAuthHeaders());
  }

}
