import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './student-add.component.html'
})
export class StudentAddComponent {

  student: any = { name: '', familyName: '', bornDate: '' };

  constructor(private studentService: StudentService, private router: Router) {}

  addStudent() {
    this.studentService.addStudent(this.student).subscribe({
      next: () => this.router.navigate(['/student']),
      error: err => console.error('Failed to add student', err)
    });
  }
}
