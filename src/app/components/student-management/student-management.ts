import { Component, ViewChild } from '@angular/core';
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
  @ViewChild(StudentList) studentList!: StudentList;

  selectedStudent: Student | null = null;

  onStudentSelected(student: Student): void {
    this.selectedStudent = { ...student };
  }

  onStudentSaved(): void {
    this.selectedStudent = null;
    this.studentList.loadStudents();
  }

  onEditCancelled(): void {
    this.selectedStudent = null;
  }
}