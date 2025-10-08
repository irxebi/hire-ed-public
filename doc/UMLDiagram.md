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
* _**Enrollment:**_ This is a **many-many** relationship. A user can take multiple courses, and a course can be taken by multiple users.
* _**Interested Job:**_ This is a **many-many** relationship. A user can save multiple jobs, and a job can be saved by multiple users.
* _**Acquired Skill:**_ This is a **many-many** relationship. A course can link to multiple skills, and a skill can be linked to multiple courses.
* _**Required Skill:**_ This is a **many-many** relationship. A job can link to multiple skills, and a skill can be linked to multiple jobs.
* _**Job List:**_ This is a **1-many** relationship. A company can have multiple jobs, but a job cannot be linked to multiple companies. Even if multiple companies have similar positions, each job is considered distinct because it belongs to a specific company.
* _**Skill:**_ This is a **many-many** relationship. A course can allow the user to acquire multiple skills, and a job can require the user to have multiple skills.

## Normalizing Database

## Converting UML Diagram to Relational Schema
