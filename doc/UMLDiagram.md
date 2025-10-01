# UML Diagram & __________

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

* **Skills:** Stores individual skills that users may possess or that jobs may require. Attributes include:
  * ```skill_id``` (Primary Key)
  * ```skill_name```

* **Courses:** Contains information about educational courses. Attributes include:
  * ```course_id``` (Primary Key)
  * ```subject```
  * ```course_title```
  * ```level```
  * ```rating```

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
* _**Users - Course:**_ This is a **many-many** relationship. A user can take multiple courses, and a course can be taken by multiple users.
* _**Users - Jobs:**_ This is a **many-many** relationship. A user can save multiple jobs, and a job can be saved by multiple users.
* _**Courses - Skills:**_ This is a **many-many** relationship. A course can link to multiple skills, and a skill can be linked to multiple courses.
* _**Jobs - Skills:**_ This is a **many-many** relationship. A job can link to multiple skills, and a skill can be linked to multiple jobs.
* _**Companies - Jobs:**_ This is a **1-many** relationship. A company can have multiple jobs, but a job cannot be linked to multiple companies. Even if multiple companies have similar positions, each job is considered distinct because it belongs to a specific company.

## Normalizing Database

## Converting UML Diagram to Relational Schema
