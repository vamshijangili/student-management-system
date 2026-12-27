import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
  'http://localhost:8081/api/students';

  private readonly studentsState = signal<Student[]>([]);
  readonly loadError = signal('');

  readonly students = this.studentsState.asReadonly();

  constructor() {
    this.loadStudents().subscribe({
      error: (error) => {
        console.error('Unable to load students:', error);
        this.loadError.set(
          'Unable to load students. Make sure the backend is running.'
        );
      }
    });
  }

  // Dashboard: Total students
  readonly totalStudents = computed(
    () => this.students().length
  );

  // Dashboard: Total courses
  readonly totalCourses = computed(
    () => new Set(
      this.students().map(s =>
        s.course.trim().toLowerCase()
      )
    ).size
  );

  // Dashboard: Average age
  readonly averageAge = computed(() => {

    const students = this.students();

    if (students.length === 0) {
      return 0;
    }

    const total = students.reduce(
      (sum, student) => sum + student.age,
      0
    );

    return Math.round(total / students.length);
  });

  // READ: Load students from backend
  loadStudents(): Observable<Student[]> {

    return this.http.get<Student[]>(this.apiUrl).pipe(
      tap(students => {
        this.studentsState.set(students);
        this.loadError.set('');
      })
    );
  }

  // READ: Get cached students
  getStudents(): Student[] {

    return this.students().map(s => ({ ...s }));
  }

  // CREATE: Register student in MySQL
  addStudent(student: Omit<Student, 'id'>): Observable<Student> {

    this.validateStudent(student);

    return this.http.post<Student>(
      this.apiUrl,
      student
    ).pipe(
      tap(newStudent => {
        this.studentsState.update(students => [
          ...students,
          newStudent
        ]);
      })
    );
  }

  // READ: Find student by ID from cached data
  getStudentById(id: number): Student | undefined {

    const student = this.students().find(
      s => s.id === id
    );

    return student ? { ...student } : undefined;
  }

  // UPDATE: Update student in MySQL
  updateStudent(student: Student): Observable<Student> {

    this.validateStudent(student, student.id);

    return this.http.put<Student>(
      `${this.apiUrl}/${student.id}`,
      student
    ).pipe(
      tap(() => {
        this.studentsState.update(students =>
          students.map(s =>
            s.id === student.id ? { ...student } : s
          )
        );
      })
    );
  }

  // DELETE: Delete student from MySQL
  deleteStudent(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    ).pipe(
      tap(() => {
        this.studentsState.update(students =>
          students.filter(s => s.id !== id)
        );
      })
    );
  }

  // SEARCH: Search cached students
  searchStudents(keyword: string): Student[] {

    const search = keyword.trim().toLowerCase();

    return this.students()
      .filter(student =>
        student.fullName.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search)
      )
      .map(student => ({ ...student }));
  }

  // VALIDATION
  private validateStudent(
    student: Omit<Student, 'id'>,
    excludeId?: number
  ): void {

    if (!student.fullName?.trim() ||
        student.fullName.trim().length < 2) {
      throw new Error(
        'Full name must contain at least 2 characters.'
      );
    }

    const email = student.email?.trim().toLowerCase();

    if (!email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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

    const emailExists = this.students().some(s =>
      s.email.toLowerCase() === email &&
      s.id !== excludeId
    );

    if (emailExists) {
      throw new Error(
        'A student with this email already exists.'
      );
    }
  }
}