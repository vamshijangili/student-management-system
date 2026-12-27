import {
  Component,
  computed,
  inject,
  signal,
  EventEmitter,
  Output
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  private readonly studentService = inject(StudentService);
  readonly loadError = this.studentService.loadError;

  private readonly searchQuery = signal('');

  searchText = '';

  readonly students = computed(() =>
    this.studentService.searchStudents(this.searchQuery())
  );

  @Output() studentSelected = new EventEmitter<Student>();
  @Output() studentDeleted = new EventEmitter<void>();

  searchStudents(): void {
    this.searchQuery.set(this.searchText);
  }

  editStudent(student: Student): void {
    this.studentSelected.emit({ ...student });
  }

  deleteStudent(id: number): void {
    if (!confirm('Are you sure you want to delete this student?')) {
      return;
    }

    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.studentDeleted.emit();
        alert('Student deleted successfully!');
      },
      error: (error) => {
        console.error('Delete failed:', error);
        alert('Unable to delete student.');
      }
    });
  }
}