import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

interface CourseSummary {
  course: string;
  count: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalStudents = 0;
  totalCourses = 0;
  averageAge = 0;

  courseSummary: CourseSummary[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    const students: Student[] =
      this.studentService.getStudents();

    this.totalStudents = students.length;

    const courseCounts = new Map<string, number>();

    for (const student of students) {
      const course = student.course.trim();

      courseCounts.set(
        course,
        (courseCounts.get(course) ?? 0) + 1
      );
    }

    this.totalCourses = courseCounts.size;

    this.courseSummary = Array.from(
      courseCounts,
      ([course, count]) => ({ course, count })
    );

    if (students.length > 0) {
      const totalAge = students.reduce(
        (sum, student) => sum + student.age,
        0
      );

      this.averageAge = Math.round(
        totalAge / students.length
      );
    } else {
      this.averageAge = 0;
    }
  }
}