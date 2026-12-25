import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];
  private nextId = 1;

  // Get all students
  getStudents(): Student[] {
    return [...this.students];
  }

  // Add a student
  addStudent(student: Omit<Student, 'id'>): Student {
    this.validateStudent(student);

    const newStudent: Student = {
      ...student,
      id: this.nextId++
    };

    this.students.push(newStudent);
    return { ...newStudent };
  }

  // Find student by ID
  getStudentById(id: number): Student | undefined {
    const student = this.students.find(s => s.id === id);
    return student ? { ...student } : undefined;
  }

  // Update student
  updateStudent(student: Student): boolean {
    const index = this.students.findIndex(s => s.id === student.id);

    if (index === -1) {
      return false;
    }

    this.validateStudent(student, student.id);
    this.students[index] = { ...student };
    return true;
  }

  // Delete student
  deleteStudent(id: number): boolean {
    const index = this.students.findIndex(s => s.id === id);

    if (index === -1) {
      return false;
    }

    this.students.splice(index, 1);
    return true;
  }

  // Search by name, email or course
  searchStudents(keyword: string): Student[] {
    const search = keyword.trim().toLowerCase();

    return this.students
      .filter(student =>
        student.fullName.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search)
      )
      .map(student => ({ ...student }));
  }

  // Validate student details
  private validateStudent(
    student: Omit<Student, 'id'>,
    excludeId?: number
  ): void {

    if (!student.fullName?.trim() ||
        student.fullName.trim().length < 2) {
      throw new Error('Full name must contain at least 2 characters.');
    }

    const email = student.email?.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Enter a valid email address.');
    }

    if (!student.course?.trim()) {
      throw new Error('Course is required.');
    }

    if (!Number.isInteger(student.age) ||
        student.age < 16 ||
        student.age > 100) {
      throw new Error('Age must be between 16 and 100.');
    }

    const emailExists = this.students.some(s =>
      s.email.toLowerCase() === email &&
      s.id !== excludeId
    );

    if (emailExists) {
      throw new Error('A student with this email already exists.');
    }
  }
}