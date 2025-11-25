import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './student-edit.component.html'
})
export class StudentEditComponent implements OnInit {

  student: any = { name: '', familyName: '', bornDate: '' };
  id: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;

    this.studentService.getStudentById(this.id).subscribe({
      next: data => this.student = data,
      error: err => console.error('Failed to load student', err)
    });
  }

  saveStudent() {
    this.studentService.updateStudent(this.student).subscribe({
      next: () => this.router.navigate(['/student']),
      error: err => console.error('Failed to update student', err)
    });
  }
}
