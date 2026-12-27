import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {

  @Input() selectedStudent: Student | null = null;

  @Output() studentSaved = new EventEmitter<void>();
  @Output() editCancelled = new EventEmitter<void>();

  student = {
    fullName: '',
    email: '',
    course: '',
    age: 18
  };

  editingId: number | null = null;

  successMessage = '';
  errorMessage = '';

  constructor(private studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['selectedStudent'] && this.selectedStudent) {

      this.editingId = this.selectedStudent.id;

      this.student = {
        fullName: this.selectedStudent.fullName,
        email: this.selectedStudent.email,
        course: this.selectedStudent.course,
        age: this.selectedStudent.age
      };

      this.successMessage = '';
      this.errorMessage = '';
    }
  }

  // CREATE AND UPDATE STUDENT
  saveStudent(): void {

    this.successMessage = '';
    this.errorMessage = '';

    try {

      // UPDATE STUDENT
      if (this.editingId !== null) {

        this.studentService.updateStudent({
          id: this.editingId,
          ...this.student
        }).subscribe({

          next: () => {

            this.successMessage =
              'Student updated successfully!';

            console.log('Student updated successfully');

            this.resetForm();

            this.studentSaved.emit();
          },

          error: (error) => {

            console.error('Update failed:', error);

            this.errorMessage = this.getSaveError(error);
          }
        });

      } else {

        // REGISTER NEW STUDENT
        this.studentService.addStudent({
          ...this.student
        }).subscribe({

          next: (newStudent) => {

            console.log('Student registered:', newStudent);

            this.successMessage =
              'Student registered successfully!';

            this.resetForm();

            this.studentSaved.emit();
          },

          error: (error) => {

            console.error('Registration failed:', error);

            this.errorMessage = this.getSaveError(error);
          }
        });
      }

    } catch (error) {

      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Unable to save student.';
    }
  }

  // RESET FORM
  resetForm(): void {

    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: 18
    };

    this.editingId = null;
  }

  // CANCEL EDIT
  cancelEdit(): void {

    this.resetForm();

    this.successMessage = '';
    this.errorMessage = '';

    this.editCancelled.emit();
  }

  private getSaveError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Unable to reach the server. Make sure the backend is running.';
      }

      const body = error.error;
      if (typeof body === 'object' && body !== null) {
        const message = (body as { message?: string }).message;
        if (message) {
          return message;
        }

        const firstFieldError = Object.values(body as Record<string, unknown>)
          .find(value => typeof value === 'string');
        if (typeof firstFieldError === 'string') {
          return firstFieldError;
        }
      }

      if (typeof body === 'string' && body.trim()) {
        return body;
      }
    }

    return 'Unable to save student.';
  }
}