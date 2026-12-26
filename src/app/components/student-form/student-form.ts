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

  saveStudent(): void {
    this.successMessage = '';
    this.errorMessage = '';

    try {
      if (this.editingId !== null) {

        const updated = this.studentService.updateStudent({
          id: this.editingId,
          ...this.student
        });

        if (!updated) {
          throw new Error('Student not found.');
        }

        this.successMessage = 'Student updated successfully!';

      } else {

        const newStudent =
          this.studentService.addStudent({ ...this.student });

        console.log('Student registered:', newStudent);

        this.successMessage = 'Student registered successfully!';
      }

      // Debug: verify student data is stored
      console.log(
        'Students currently in service:',
        this.studentService.getStudents()
      );

      this.resetForm();

      // Notify parent to refresh dashboard and student list
      this.studentSaved.emit();

    } catch (error) {
      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Unable to save student.';
    }
  }

  resetForm(): void {
    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: 18
    };

    this.editingId = null;
  }

  cancelEdit(): void {
    this.resetForm();

    this.successMessage = '';
    this.errorMessage = '';

    this.editCancelled.emit();
  }
}