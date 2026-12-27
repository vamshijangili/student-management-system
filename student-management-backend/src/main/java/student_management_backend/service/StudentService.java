package student_management_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import student_management_backend.entity.Student;
import student_management_backend.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    // Add student
    public Student addStudent(Student student) {
        return repository.save(student);
    }

    // View all students
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // Find student by ID
    public Student getStudentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Student not found with ID: " + id));
    }

    // Update student
    public Student updateStudent(Long id, Student details) {

        Student student = getStudentById(id);

        student.setFullName(details.getFullName());
        student.setEmail(details.getEmail());
        student.setCourse(details.getCourse());
        student.setAge(details.getAge());

        return repository.save(student);
    }

    // Delete student
    public void deleteStudent(Long id) {

        Student student = getStudentById(id);

        repository.delete(student);
    }
}