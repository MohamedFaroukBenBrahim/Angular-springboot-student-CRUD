import { Component } from '@angular/core';
import { StudentService } from '../student.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {

  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe({
      next: (data: any) => this.students = data as any[],
      error: (err) => console.error('Failed to load students', err)
    });
  }
  deleteStudent(id: number) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    this.studentService.deleteStudents(id).subscribe({
      next: () => this.loadStudents(), 
      error: err => console.error('Failed to delete student', err)
    });
  } 

}
