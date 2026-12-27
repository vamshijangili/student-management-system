import { Component } from '@angular/core';
import { Student } from '../../models/student';
import { StudentForm } from '../student-form/student-form';
import { StudentList } from '../student-list/student-list';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [StudentForm, StudentList],
  templateUrl: './student-management.html',
  styleUrl: './student-management.css'
})
export class StudentManagement {

  selectedStudent: Student | null = null;

  onStudentSelected(student: Student): void {
    this.selectedStudent = { ...student };
  }

  onStudentSaved(): void {
    this.selectedStudent = null;
  }

  onEditCancelled(): void {
    this.selectedStudent = null;
  }
}