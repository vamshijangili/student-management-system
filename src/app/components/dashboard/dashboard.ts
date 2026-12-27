import { Component, computed, inject } from '@angular/core';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  private readonly studentService = inject(StudentService);

  readonly totalStudents = this.studentService.totalStudents;
  readonly totalCourses = this.studentService.totalCourses;
  readonly averageAge = this.studentService.averageAge;
  readonly loadError = this.studentService.loadError;

  readonly courseSummary = computed(() => {
    const students = this.studentService.students();

    const counts = new Map<string, number>();

    for (const student of students) {
      const course = student.course.trim();

      counts.set(
        course,
        (counts.get(course) ?? 0) + 1
      );
    }

    return Array.from(
      counts,
      ([course, count]) => ({ course, count })
    );
  });
}
