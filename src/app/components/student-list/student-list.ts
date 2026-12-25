import { Component, OnInit } from '@angular/core';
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

  students: Student[] = [];
  searchText = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  searchStudents(): void {
    this.students = this.studentService.searchStudents(this.searchText);
  }

  editStudent(student: Student): void {
    console.log('Edit student:', student);
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      const deleted = this.studentService.deleteStudent(id);

      if (deleted) {
        this.searchStudents();
        alert('Student deleted successfully!');
      }
    }
  }
}