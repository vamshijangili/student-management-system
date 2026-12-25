import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() studentSaved = new EventEmitter<void>();

  student = {
    fullName: '',
    email: '',
    course: '',
    age: 18
  };

  successMessage = '';
  errorMessage = '';

  constructor(private studentService: StudentService) {}

  saveStudent(): void {
    this.successMessage = '';
    this.errorMessage = '';

    try {
      this.studentService.addStudent(this.student);

      this.successMessage = 'Student registered successfully!';

      this.student = {
        fullName: '',
        email: '',
        course: '',
        age: 18
      };

      this.studentSaved.emit();

    } catch (error) {
      this.errorMessage =
        error instanceof Error ? error.message : 'Unable to save student.';
    }
  }
}