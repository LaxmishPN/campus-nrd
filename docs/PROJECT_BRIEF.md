# CampusNRD — College Management System
## Complete Project Context & Execution Brief

**Project Name:** CampusNRD  
**Project Type:** Flutter-Based College Management System  
**Tagline:** One Campus. One Platform. Complete Management.  
**College Scope:** Single VTU-affiliated engineering college  
**Primary Platform:** Flutter Mobile Application  
**User Roles:** Admin, Principal, HOD, Teacher, Student

---

# 1. Project Overview

CampusNRD is a centralized, role-based college management application designed to digitize and streamline the academic and administrative activities of an engineering college.

The platform connects college administration, the principal, department heads, teachers and students through one integrated system.

The primary objective is to replace fragmented manual processes, paper-based records, spreadsheets and disconnected communication with a centralized digital platform.

CampusNRD must allow each user to access a personalized dashboard based on their role and permissions.

The system must support the academic structure and workflows of a VTU engineering college while keeping examination schemes and assessment patterns configurable.

## Core Vision

Build one platform where:

- Admin controls the complete system.
- Principal supervises the college and its departments.
- HOD manages their assigned department.
- Teachers manage their assigned subjects, classes and academic activities.
- Students track their academic progress, attendance, marks, assignments and other information.

The application must be secure, scalable, modular, maintainable and suitable for real-world college deployment.

---

# 2. Product Architecture

Develop one Flutter application with role-based dashboards.

Do not create five separate applications.

After authentication, the application should identify the user's role and display the appropriate dashboard and features.

### User hierarchy

1. Admin
2. Principal
3. HOD
4. Teacher
5. Student

The hierarchy represents administrative oversight. It must not mean that every operation requires approval from all higher roles.

Implement role-based access control (RBAC) at the backend. Hiding a button in Flutter is not sufficient authorization.

---

# 3. User Roles and Functional Requirements

## 3.1 Admin Dashboard

Admin has the highest level of system authority.

### Features

**User Management**
- Create, update and deactivate user accounts.
- Create Principal, HOD, Teacher and Student accounts.
- Assign roles and permissions.
- Reset accounts and manage account status.
- Import users in bulk.

**College Management**
- Manage college information.
- Manage departments and branches.
- Manage programs and academic years.
- Manage semesters and sections.
- Manage subjects and subject codes.
- Configure academic schemes and regulations.

**Academic Configuration**
- Configure VTU academic structure.
- Configure examination and assessment patterns.
- Define maximum marks and evaluation components.
- Configure attendance rules and thresholds.
- Configure academic calendars.

**System Management**
- Configure application settings.
- View system-wide reports.
- Access audit logs.
- Monitor system activity.
- Manage announcements.
- Manage backups and recovery procedures.

## 3.2 Principal Dashboard

Principal supervises the complete college.

### Features

- View all departments and HODs.
- Monitor teacher and department performance.
- View college-wide attendance reports.
- Monitor examination performance.
- View academic progress.
- Manage college-wide notices.
- Manage academic calendar, holidays and events.
- Review HOD requests.
- Approve or reject requests requiring principal authorization.
- Forward administrative requests to Admin.
- View department-wise and college-wide reports.

## 3.3 HOD Dashboard

HOD manages only their assigned department.

### Features

**Department Management**
- View and manage department information.
- Manage department teachers.
- View department students.
- Manage semesters, sections and batches within authorized scope.
- Assign teachers to subjects and classes.
- Monitor faculty workload.

**Academic Monitoring**
- Monitor subject-wise attendance.
- Monitor student attendance shortages.
- Track syllabus completion.
- Monitor internal examination marks.
- Monitor practical and laboratory performance.
- Track assignment and record completion.
- View student academic performance.

**Department Communication**
- Create department notices.
- Publish department announcements.
- Communicate important information to teachers and students.
- Manage department-level academic instructions.

**Approval and Reports**
- Review teacher requests.
- Review attendance correction requests.
- Review marks submissions where configured.
- Approve, reject or return submissions for correction.
- Forward requests to Principal when required.
- Generate department reports.

## 3.4 Teacher Dashboard

Teachers must only access the subjects, classes, semesters and students assigned to them.

A teacher must never be able to access or modify another teacher's unauthorized academic data.

### Features

**Subject and Class Management**
- View assigned subjects.
- View assigned classes and sections.
- View student lists.
- View subject details and syllabus.
- View class timetable.

**Attendance Management**
- Mark daily attendance.
- Mark attendance for assigned subjects and classes.
- View attendance history.
- View subject-wise attendance percentage.
- Generate attendance reports.
- Request corrections to submitted attendance.
- Prevent duplicate attendance entries.

**Examination and Marks**
- Enter first internal assessment marks.
- Enter second internal assessment marks.
- Enter practical examination marks.
- Enter other configured assessment marks.
- View student performance.
- Save marks as drafts.
- Submit marks for review.
- Correct returned submissions.
- Access only authorized assessment components.

**Assignment Management**
- Create assignments.
- Add assignment descriptions and instructions.
- Set submission deadlines.
- Upload reference materials.
- View student submissions.
- Evaluate assignments.
- Assign marks.
- Provide feedback.

**Practical and Laboratory Management**
- Manage laboratory sessions.
- Create experiment lists.
- Track experiment completion.
- Track laboratory record submissions.
- Evaluate records.
- Enter practical marks.
- Provide feedback.

**Syllabus Management**
- View assigned subject syllabus.
- Track completed modules.
- Update teaching progress.
- Upload learning materials and notes.

**Student Activities**
- Record student achievements.
- Record workshops and seminars.
- Record projects and technical activities.
- Maintain academic activity records.

## 3.5 Student Dashboard

Students can access only their own academic information.

### Features

**Student Profile**
- Name and USN.
- Department and branch.
- Academic year.
- Semester and section.
- Assigned subjects.
- Faculty details.

**Attendance**
- Overall attendance percentage.
- Subject-wise attendance percentage.
- Daily attendance records.
- Monthly attendance history.
- Attendance shortage alerts.
- Attendance reports.

**Examination Results**
- First internal marks.
- Second internal marks.
- Practical marks.
- Assignment marks.
- Laboratory record marks.
- External examination marks when officially available and published.
- Subject-wise performance.
- Overall academic performance.

**Assignments**
- View assignments.
- Download attachments.
- Submit assignments.
- View deadlines.
- Track submission status.
- View marks and teacher feedback.

**Laboratory**
- View practical schedules.
- View experiment lists.
- Track experiment completion.
- Track record submission status.
- View practical marks and feedback.

**Learning Materials**
- View syllabus.
- View completed modules.
- Access notes and study materials.
- Download learning resources.

**Activities**
- View achievements.
- View workshops and seminars.
- View projects and participation records.
- View certificates and activity information.

**Notifications**
- College announcements.
- Department notices.
- Teacher notices.
- Assignment deadlines.
- Attendance alerts.
- Examination updates.

---

# 4. Academic Structure

The system must follow a VTU engineering college-oriented academic hierarchy.

College  
→ Department  
→ Program / Branch  
→ Academic Year  
→ Semester  
→ Section  
→ Subjects  
→ Students

### Important requirements

- Support different VTU schemes and regulations.
- Support different academic batches.
- Allow academic configuration to change over time.
- Do not hardcode one examination scheme.
- Maintain historical academic records.
- Support student promotion between semesters.
- Preserve previous semester marks and attendance.
- Support subject allocation to teachers.
- Associate students with their academic year, semester and section.

---

# 5. Attendance Management

Attendance must be subject-wise and session-based.

### Workflow

1. Teacher logs in.
2. Teacher selects an assigned subject and class.
3. Teacher selects the attendance date and session.
4. Teacher marks student attendance.
5. System validates the entries.
6. Attendance is saved.
7. Student dashboard is updated.
8. HOD can monitor department attendance.

### Requirements

- Prevent duplicate attendance for the same student, subject and session.
- Support configurable attendance statuses.
- Automatically calculate attendance percentages.
- Support attendance history.
- Support date-wise and subject-wise reports.
- Allow authorized corrections.
- Record all attendance modifications in audit logs.
- Notify students when attendance falls below configured thresholds.

---

# 6. Examination and Marks Management

The examination system must be configurable.

Do not hardcode only two internals or a fixed assessment structure.

### Configurable assessment components

- First internal assessment.
- Second internal assessment.
- Additional internal assessments where applicable.
- Practical examination.
- Laboratory evaluation.
- Assignment marks.
- Record marks.
- Project evaluation.
- External examination.
- Other institution-configured components.

Admin must be able to configure:

- Assessment name.
- Applicable academic scheme.
- Academic batch and semester.
- Subject.
- Maximum marks.
- Minimum marks where applicable.
- Weightage.
- Evaluation type.
- Examination date.
- Publication status.

### Marks workflow

Teacher enters marks  
→ Teacher submits marks  
→ HOD reviews when required  
→ Corrections if required  
→ Authorized publication  
→ Student views published marks

### Requirements

- Validate marks against maximum marks.
- Support absent and other examination statuses.
- Save drafts.
- Submit marks for review.
- Support approval and correction workflows.
- Restrict students to published marks.
- Prevent unauthorized modifications after publication.
- Maintain marks history and audit logs.
- Support bulk marks import/export.
- Distinguish institution-entered internal marks from official external results.

---

# 7. Assignment Management

### Teacher workflow

1. Select assigned subject.
2. Create assignment.
3. Enter title and description.
4. Add instructions and attachments.
5. Set deadline.
6. Publish assignment.
7. Review student submissions.
8. Evaluate submissions.
9. Enter marks and feedback.

### Student workflow

1. View available assignments.
2. Open assignment details.
3. Download reference material.
4. Submit work.
5. Track submission status.
6. View marks and feedback after publication.

The system must record submission timestamps and handle late submissions according to configurable rules.

---

# 8. Practical and Laboratory Management

Features:

- Create laboratory sessions.
- Add experiment details.
- Assign experiments to subjects.
- Track experiment completion.
- Track record submissions.
- Evaluate laboratory records.
- Enter practical examination marks.
- Provide feedback.
- Generate laboratory performance reports.

Students should be able to track their practical and record completion status.

---

# 9. Notice and Notification Management

Support the following notice categories:

- College-wide notices.
- Department notices.
- Examination notices.
- Academic notices.
- Assignment notices.
- Event notices.
- Emergency notices.

### Requirements

- Role-based audience selection.
- Department-specific targeting.
- Semester and section targeting where needed.
- Publish and expiry dates.
- Attachments.
- In-app notifications.
- Push notifications.
- Notice history.

A department notice must not automatically become a college-wide notice.

---

# 10. Approval Workflow

Implement configurable approval workflows.

The general administrative escalation path is:

HOD → Principal → Admin

However, only operations that require higher authorization should follow this path.

Examples:

| Operation | Workflow |
|---|---|
| Department notice | HOD publishes |
| College-wide announcement | Principal authorization |
| Administrative request | HOD → Principal → Admin |
| Marks submission | Teacher → HOD review, where configured |
| Attendance correction | Teacher request → HOD approval, where configured |

Approval functionality must include:

- Pending status.
- Approved status.
- Rejected status.
- Correction requested status.
- Comments and rejection reasons.
- Approval history.
- Notifications.
- Role-based authorization.

---

# 11. Common Application Modules

All roles should have a consistent design system, with features visible according to permissions.

Common modules:

1. Authentication and account management.
2. Role-based dashboards.
3. Notifications.
4. Timetable.
5. Academic calendar.
6. Document and file management.
7. Reports and analytics.
8. User profiles.
9. Search and filtering.
10. Communication and announcements.

---

# 12. Data Model

Design the database with clear relationships and data integrity.

Core entities:

- College
- Department
- Program
- AcademicYear
- Semester
- Section
- Subject
- User
- Role
- Student
- Teacher
- HOD
- SubjectAllocation
- ClassSchedule
- Attendance
- Examination
- AssessmentComponent
- Marks
- Assignment
- AssignmentSubmission
- PracticalSession
- LaboratoryRecord
- SyllabusModule
- SyllabusProgress
- Notice
- StudentActivity
- ApprovalRequest
- Notification
- AuditLog

### Data design rules

- Separate authentication accounts from academic profiles.
- Maintain unique USNs.
- Maintain subject and department relationships.
- Maintain teacher-subject allocations.
- Maintain student academic history.
- Use proper foreign keys and constraints.
- Prevent duplicate records.
- Associate assessments with the applicable academic scheme.
- Preserve historical records.
- Use timestamps for important changes.

---

# 13. Security and Authorization

Security is a critical requirement.

Implement:

- Secure authentication.
- Role-based access control.
- Backend authorization.
- Secure password storage.
- Protected file access.
- Session management.
- Input validation.
- Audit logs.
- Secure API communication.
- Account activation and deactivation.
- Permission checks for sensitive operations.

### Mandatory access rules

- Admin has system-wide authority.
- Principal has college-wide oversight.
- HOD can manage only their assigned department.
- Teacher can manage only assigned subjects and classes.
- Student can access only their own records.
- Students cannot modify marks or attendance.
- Published marks cannot be silently modified.
- Sensitive modifications must be recorded.

Never rely exclusively on Flutter UI restrictions for security.

---

# 14. UI/UX Requirements

Create a modern, professional college management application.

### Design direction

- Clean and modern interface.
- Professional academic dashboard.
- Consistent typography.
- Consistent spacing and layout.
- Clear navigation.
- Role-specific dashboards.
- Reusable UI components.
- Responsive layouts.
- Light and dark theme support.
- Meaningful icons.
- Clear status indicators.
- Search, filtering and sorting.
- Loading, empty and error states.
- Confirmation dialogs for sensitive actions.

### Dashboard expectations

**Admin:** Institutional overview, user statistics, department statistics and system management.

**Principal:** College performance, department summaries, attendance and examination reports.

**HOD:** Department statistics, faculty overview, attendance and academic monitoring.

**Teacher:** Assigned classes, attendance actions, assignments, marks and syllabus progress.

**Student:** Attendance, marks, assignments, timetable, notices and academic progress.

Do not show the same dashboard to all roles.

---

# 15. Recommended Technical Architecture

Use Flutter for the mobile application and a separate backend service.

Recommended starting stack:

### Frontend
- Flutter.
- Dart.
- Material 3.
- Riverpod for state management.
- GoRouter for navigation.
- Dio for API communication.
- Feature-based project architecture.

### Backend
- Node.js.
- NestJS or Express.js.
- REST API.
- JWT-based authentication with secure refresh-token handling.
- Server-side RBAC and validation.

### Database
- PostgreSQL.
- Prisma ORM or TypeORM.
- Proper relational data modelling.
- Database migrations.

### File Storage
- S3-compatible object storage or another secure storage provider.
- Protected access to uploaded assignments, notes and documents.

### Notifications
- Firebase Cloud Messaging for push notifications.

### Development Tools
- VS Code.
- Flutter SDK.
- Android Studio / Xcode tooling.
- Git and GitHub.
- Postman or equivalent API testing tool.

These are recommended implementation choices, not existing project dependencies. Evaluate compatibility and document the final selections before implementation.

---

# 16. Suggested Flutter Project Structure

Use feature-based architecture.

```text
campus_nrd/
│
├── android/
├── ios/
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── lib/
│   ├── main.dart
│   ├── app/
│   │   ├── app.dart
│   │   ├── router/
│   │   └── theme/
│   │
│   ├── core/
│   │   ├── constants/
│   │   ├── errors/
│   │   ├── network/
│   │   ├── storage/
│   │   ├── utils/
│   │   └── widgets/
│   │
│   ├── features/
│   │   ├── authentication/
│   │   ├── admin/
│   │   ├── principal/
│   │   ├── hod/
│   │   ├── teacher/
│   │   ├── student/
│   │   ├── attendance/
│   │   ├── examinations/
│   │   ├── assignments/
│   │   ├── laboratory/
│   │   ├── timetable/
│   │   ├── notices/
│   │   ├── notifications/
│   │   ├── academic_structure/
│   │   └── reports/
│   │
│   └── shared/
│       ├── models/
│       ├── services/
│       └── widgets/
│
├── test/
├── integration_test/
├── pubspec.yaml
└── README.md
```

Each feature should contain its own screens, models, providers/controllers, repositories and widgets as appropriate.

Avoid putting all application logic in main.dart.

---

# 17. Development Roadmap

Build CampusNRD incrementally.

## Phase 1 — Foundation

- Initialize Flutter project.
- Set up architecture.
- Establish design system and theme.
- Set up backend.
- Set up PostgreSQL.
- Configure API communication.
- Implement authentication.
- Implement role-based access control.
- Implement user profiles.

## Phase 2 — College and Academic Setup

- College management.
- Department management.
- Program and branch management.
- Academic year and semester management.
- Section management.
- Subject management.
- Student and teacher management.
- Subject allocation.

## Phase 3 — Core Academic Operations

- Attendance management.
- Internal examination management.
- Marks entry and publication.
- Assignment management.
- Student academic dashboard.

## Phase 4 — Department and College Administration

- HOD dashboard.
- Principal dashboard.
- Department monitoring.
- Approval workflows.
- Reports and analytics.
- Notices and announcements.

## Phase 5 — Advanced Academic Modules

- Practical and laboratory management.
- Record evaluation.
- Syllabus progress tracking.
- Timetable.
- Academic calendar.
- Bulk import/export.
- Push notifications.

## Phase 6 — Testing and Deployment

- Unit testing.
- API testing.
- Integration testing.
- Role-based authorization testing.
- Performance testing.
- Security testing.
- Bug fixing.
- Production deployment.

---

# 18. Testing Requirements

Test every role independently.

### Admin tests
- Can create and manage accounts.
- Can configure departments and academic structure.
- Can configure assessment schemes.
- Can access authorized system reports.

### Principal tests
- Can view college-wide information.
- Can monitor departments.
- Can process authorized requests.

### HOD tests
- Can manage assigned department.
- Cannot modify another department's data.
- Can review authorized teacher submissions.

### Teacher tests
- Can manage assigned subjects and classes.
- Cannot access unauthorized subjects.
- Can mark attendance.
- Can submit marks.
- Can manage assignments.

### Student tests
- Can view only personal records.
- Can view published marks.
- Can view attendance.
- Can submit assignments.
- Cannot modify academic records.

Test backend authorization directly, including attempts to access restricted APIs.

---

# 19. Important Business Rules

1. Teachers can manage only assigned subjects and classes.
2. HODs can manage only their assigned department.
3. Students can access only their own academic data.
4. Attendance must not contain duplicate session entries.
5. Marks must not exceed configured maximum marks.
6. Published marks must not be silently modified.
7. Sensitive operations must be audited.
8. Academic schemes must be configurable.
9. External examination results must be distinguished from internal marks.
10. Approval workflows must be configurable.
11. Student academic history must be retained.
12. Every API must enforce authorization on the server.
13. Historical records must not be lost when students move to another semester.
14. Different academic batches may follow different applicable schemes.

---

# 20. Instructions for Claude — Execution Rules

Act as a senior Flutter architect, backend engineer, database designer and UI/UX engineer.

Your task is to help develop CampusNRD into a complete, functional college management application.

Follow these instructions strictly:

1. Treat this as a completely new project.
2. Do not reuse assumptions, code or architecture from unrelated projects.
3. Follow this project brief as the primary product specification.
4. Do not skip core features.
5. Do not create non-functional placeholder buttons or fake workflows.
6. Do not hardcode academic schemes or assessment patterns.
7. Implement proper role-based authorization in the backend.
8. Keep Flutter frontend, backend and database responsibilities separate.
9. Use reusable components and modular architecture.
10. Maintain clean, readable and maintainable code.
11. Validate all forms and API requests.
12. Implement proper loading, error and empty states.
13. Use realistic development seed data for all five roles.
14. Do not expose secrets or API keys in source code.
15. Write database migrations and document schema changes.
16. Add tests for critical business logic and permissions.
17. Keep API documentation updated.
18. Update README.md with setup and execution instructions.
19. Maintain a clear implementation checklist.
20. Never claim a feature is complete unless it has been implemented and tested.

## Execution Strategy

Do not attempt to generate the entire application in one step.

Work phase by phase.

Before implementing each phase:

- Inspect the existing project files.
- Identify dependencies and prerequisites.
- Explain the architecture and files that will be created or modified.
- Identify dependencies on other modules.
- Implement the phase.
- Run appropriate checks and tests.
- Fix errors before moving forward.
- Update documentation and the implementation checklist.

If a requirement is ambiguous, ask for clarification rather than inventing an important business rule.

Do not proceed to the next phase until the current phase is verified.

## First Task

Start with **Phase 1 — Foundation**.

First provide:

1. Final architecture proposal.
2. Flutter and backend technology choices.
3. Database architecture.
4. Authentication and RBAC design.
5. Complete initial project directory structure.
6. API communication strategy.
7. Development environment setup instructions.
8. Phase 1 implementation checklist.

After presenting the plan, begin implementation in small, verifiable steps.

**Final objective:** Deliver CampusNRD as a fully functional, secure, role-based college management system for a single VTU engineering college.