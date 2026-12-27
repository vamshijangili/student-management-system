# Student Management System

## Assignment 3: Full Stack Web Application

### Developed By
Vamshi

## 1. Project Overview

The Student Management System is a full-stack web application developed using Angular, Spring Boot, and PostgreSQL.

The application allows users to register, view, update, search, and delete student records.

Angular is used for the frontend, Spring Boot provides REST APIs, and PostgreSQL stores student information.

## 2. Technologies Used

### Frontend
- Angular
- TypeScript
- HTML
- CSS
- Angular HttpClient

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Postman
- pgAdmin
- Google Chrome

## 3. Project Features

### Student Registration
Users can register students by entering:
- Full Name
- Email
- Course
- Age

### View Students
Displays all registered students.

### Update Student
Allows users to modify existing student details.

### Delete Student
Allows users to delete student records.

### Search Student
Allows users to search students by:
- Name
- Email
- Course

### Dashboard
Displays:
- Total Students
- Total Courses
- Average Age
- Students by Course

### Form Validation
Validates student details before registration.

## 4. Project Architecture

Angular Frontend
       |
       v
Spring Boot REST API
       |
       v
Spring Data JPA
       |
       v
PostgreSQL Database

## 5. Project Folder Structure

student-management-system/
|
|-- README.md
|
|-- student-management-ui/
|   |
|   |-- src/
|       |
|       |-- app/
|           |
|           |-- components/
|           |   |-- dashboard/
|           |   |-- student-form/
|           |   |-- student-list/
|           |   |-- student-management/
|           |
|           |-- models/
|           |   |-- student.ts
|           |
|           |-- services/
|           |   |-- student.ts
|           |
|           |-- app.config.ts
|           |-- app.routes.ts
|
|-- student-management-backend/
    |
    |-- src/main/java/
    |
    |-- pom.xml

## 6. REST API Endpoints

Base URL:

http://localhost:8081/api/students

### Register Student

Method: POST

Endpoint:
/api/students

### View All Students

Method: GET

Endpoint:
/api/students

### View Student By ID

Method: GET

Endpoint:
/api/students/{id}

### Update Student

Method: PUT

Endpoint:
/api/students/{id}

### Delete Student

Method: DELETE

Endpoint:
/api/students/{id}

## 7. Sample Student JSON

{
  "fullName": "Vamshi",
  "email": "vamshi@example.com",
  "course": "Java",
  "age": 22
}

## 8. Database Configuration

Database Name:

student_management

Database Type:

PostgreSQL

Database Port:

5432

Backend Port:

8081

Frontend Port:

4200

Database credentials are configured separately and should not be included in the project documentation.

## 9. How to Run the Project

### Step 1: Start PostgreSQL

Ensure the PostgreSQL database server is running.

### Step 2: Start Spring Boot Backend

Open the backend project folder:

student-management-backend

Configure the PostgreSQL password using the DB_PASSWORD environment variable.

Run:

mvn spring-boot:run

Backend URL:

http://localhost:8081

### Step 3: Start Angular Frontend

Open the frontend project folder:

student-management-ui

Run:

npm install

Then:

npm start

Frontend URL:

http://localhost:4200

### Step 4: Open Application

Open the browser and navigate to:

http://localhost:4200

## 10. Testing

The following operations were tested successfully:

- Student Registration (POST)
- View Students (GET)
- Update Student (PUT)
- Delete Student (DELETE)
- Angular and Spring Boot Integration
- PostgreSQL Database Connection
- CORS Configuration

## 11. Project Result

The Student Management System successfully integrates Angular, Spring Boot, and PostgreSQL.

Users can perform CRUD operations through the Angular interface.

Student records are stored in PostgreSQL and accessed through Spring Boot REST APIs.

## 12. Future Enhancements

- User Login and Authentication
- Role-Based Access Control
- Pagination
- Advanced Search
- Export Student Records
- Deployment to Cloud

## 13. Conclusion

This project demonstrates the development of a full-stack web application using Angular, Spring Boot, and PostgreSQL.

It provides practical experience in REST API development, frontend-backend integration, database connectivity, and CRUD operations.

## Project Status

Assignment 3: Completed

## Author

Vamshi