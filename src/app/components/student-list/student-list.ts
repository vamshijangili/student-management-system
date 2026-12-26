import {
  Component,
  OnInit,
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
export class StudentList implements OnInit {

  // Student records
  students: Student[] = [];

  // Search input
  searchText = '';

  // Notify parent when Edit is clicked
  @Output() studentSelected = new EventEmitter<Student>();

  // Notify parent when a student is deleted
  @Output() studentDeleted = new EventEmitter<void>();

  constructor(private studentService: StudentService) {}

  // Load students when component initializes
  ngOnInit(): void {
    this.loadStudents();
  }

  // Load students while preserving the search filter
  loadStudents(): void {
    this.students = this.studentService.searchStudents(this.searchText);
  }

  // Search students by name, email, or course
  searchStudents(): void {
    this.loadStudents();
  }

  // Send selected student to parent for editing
  editStudent(student: Student): void {
    this.studentSelected.emit({ ...student });
  }

  // Delete a student after confirmation
  deleteStudent(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmed) {
      return;
    }

    const deleted = this.studentService.deleteStudent(id);

    if (deleted) {

      // Refresh student list
      this.loadStudents();

      // Notify parent to refresh dashboard
      this.studentDeleted.emit();

      alert('Student deleted successfully!');

    } else {

      alert('Student not found. Unable to delete.');

    }
  }
}