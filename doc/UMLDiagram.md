# UML Diagram & Relational Schema

## UML Diagram
(Insert later)

## Explaining Assumptions

### Entities
* **Users:** Represents the users of the system, primarily college students. In addition to standard user information, it includes academic details. Attributes include:
  * ```user_id``` (Primary Key)
  * ```username``` 
  * ```email``` 
  * ```major``` 
  * ```degree``` 

* **Courses:** Contains information about educational courses. Attributes include:
  * ```course_id``` (Primary Key)
  * ```subject```
  * ```course_title```
  * ```level```
  * ```rating```

* **Institutions:** Contains information about institutions that provide courses. Attributes include:
  * ```inst_id``` (Primary Key)
  * ```inst_name```
  * ```year_started```

* **Jobs:** Represents job listings posted by companies. Each job is associated with one company. Attributes include:
  * ```job_id``` (Primary Key)
  * ```job_title```
  * ```qualification```
  * ```salary_min```
  * ```salary_max```

* **Companies:** Contains information about companies that post jobs. Attributes include:
  * ```company_id``` (Primary Key)
  * ```company_name```
  * ```company_profile```
  * ```size```

### Relationships
* _**Enrollments:**_ This is a **many-many** relationship between _Users_ and _Courses_. A user can take multiple courses, and a course can be taken by multiple users.
* _**Interested Jobs:**_ This is a **many-many** relationship between _Users_ and _Jobs_. A user can save multiple jobs, and a job can be saved by multiple users.
* _**Offered Courses:**_ This is a **1-many** relationship between _Institutions_ and _Courses_. An institution can provide multiple courses, but a course cannot be provided by multiple institutions. Even if multiple institutions have similar courses, each course is considered distinct because it belongs to a specific institution.
* _**Job Lists:**_ This is a **1-many** relationship between _Companies_ and _Jobs_. A company can have multiple jobs, but a job cannot be linked to multiple companies. Even if multiple companies have similar positions, each job is considered distinct because it belongs to a specific company.
* _**Skills:**_ This is a **many-many** relationship. A course can allow the user to acquire multiple skills, and a job can require the user to have multiple skills.

## Normalizing Database

## Converting UML Diagram to Relational Schema
