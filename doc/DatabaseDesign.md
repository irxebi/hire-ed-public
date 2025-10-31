# Database Implementation & Indexing

## Data Definition Language (DDL) Commands

### Users

```sql
CREATE TABLE Users (
    user_id int,
    user_name varchar(255),
    email varchar(255),
    major varchar(255),
    degree varchar(255),
    PRIMARY KEY (user_id)
);
```

### Institutions

```sql
CREATE TABLE Institutions (
    inst_id int,
    inst_name varchar(255),
    year_founded int,
    PRIMARY KEY (inst_id)
);
```

### Companies

```sql
CREATE TABLE Companies (
    company_id int,
    company_name varchar(255),
    company_profile text,
    PRIMARY KEY (company_id)
); 
```

### Courses

```sql
CREATE TABLE Courses (
    course_id int,
    subject varchar(255),
    course_title varchar(255),
    rating double DEFAULT,
    level varchar(255) DEFAULT,
    inst_id int DEFAULT,
    PRIMARY KEY (course_id),
    FOREIGN KEY (inst_id) REFERENCES Institutions (inst_id) ON DELETE CASCADE
);
```

### Jobs

```sql
CREATE TABLE Jobs (
    job_id int,
    job_title varchar(255),
    qualification varchar(255),
    salary_min int,
    salary_max int,
    company_id int,
    PRIMARY KEY (job_id),
    FOREIGN KEY (company_id) REFERENCES Companies (company_id) ON DELETE CASCADE
);
```

### Skills

```sql
CREATE TABLE Skills (
    job_id int,
    course_id int,
    skill_name varchar(255),
    PRIMARY KEY (job_id,course_id),
    FOREIGN KEY (job_id) REFERENCES Jobs (job_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Courses (course_id) ON DELETE CASCADE
);
```

### UsersCourses

```sql
CREATE TABLE UsersCourses (
    user_id int,
    course_id int,
    status enum('planned','completed') DEFAULT 'planned',
    date_added datetime DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course_id),
    FOREIGN KEY (user_id) REFERENCES Users (user_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Courses (course_id) ON DELETE CASCADE
);
```

### UsersJobs

```sql
CREATE TABLE UsersJobs (
    user_id int,
    job_id int,
    status enum('saved','applied') DEFAULT 'saved',
    date_added datetime DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, job_id),
    FOREIGN KEY (user_id) REFERENCES Users (user_id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES Jobs (job_id) ON DELETE CASCADE
);
```

## Advanced Queries

### Advanced Query 1

**Goal:** Recommend courses for a target job (“Supply Chain Manager”) based on the most in-demand skills.

**Concepts:** ```JOIN```, Aggregation via ```GROUP BY```, ```SUBQUERY```

```sql
SELECT c.course_id, c.course_title, COUNT(s.skill_name) AS matched_skills
FROM Courses c
JOIN Skills s ON c.course_id = s.course_id
WHERE s.skill_name IN (
   SELECT skill_name
   FROM Skills
   WHERE job_id = (
       SELECT job_id
       FROM Jobs
       WHERE job_title = 'Supply Chain Manager'
       LIMIT 1
   )
)
GROUP BY c.course_id, c.course_title
ORDER BY matched_skills DESC
LIMIT 15;
```

**Results**

There are only 5 courses in the database that match the skills required for the “Supply Chain Manager” job.

(Paste the screenshot here.)

### Advanced Query 2

**Goal:** For a given user, identify which jobs best match their learned skills.

**Concepts:** ```JOIN```, Aggregation via ```GROUP BY```

```sql
SELECT
   j.job_id,
   j.job_title,
   c2.company_name,
   COUNT(DISTINCT s.skill_name) AS matching_skills
FROM Users u
JOIN UsersCourses uc ON u.user_id = uc.user_id
JOIN Courses c ON uc.course_id = c.course_id
JOIN Skills s ON c.course_id = s.course_id
JOIN Jobs j ON s.job_id = j.job_id
JOIN Companies c2 ON j.company_id = c2.company_id
WHERE u.user_id = 630
GROUP BY j.job_id, j.job_title, c2.company_name
HAVING COUNT(DISTINCT s.skill_name) > 0
ORDER BY matching_skills DESC
LIMIT 15;
```

**Results**

(Paste the screenshot here.)

### Advanced Query 3

**Purpose:** Find companies and institutions relevant to the user’s skills.

**Concepts:** ```A```, ```B```

```sql

```

**Results**

(Explain if < 15 outputs here.)

(Paste the screenshot here.)

### Advanced Query 4

**Purpose:** Suggest new courses to fill the user’s skill gaps for a target job.

**Concepts:** ```A```, ```B```

```sql
-- Step 1: Identify the skills required for the job
WITH job_skills AS (
   SELECT DISTINCT s.skill_name
   FROM Skills s
   JOIN Jobs j ON s.job_id = j.job_id
   WHERE LOWER(j.job_title) LIKE LOWER('%Supply Chain Manager%')
),


-- Step 2: Identify the skills the user already has
user_skills AS (
   SELECT DISTINCT s.skill_name
   FROM Skills s
   JOIN UsersCourses uc ON s.course_id = uc.course_id
   WHERE uc.user_id = 630
)


-- Step 3: Find courses teaching missing skills and count how many each covers
SELECT
   c.course_id,
   c.course_title,
   c.subject,
   COUNT(DISTINCT s.skill_name) AS missing_skills_covered
FROM Courses c
JOIN Skills s ON c.course_id = s.course_id
JOIN job_skills js ON s.skill_name = js.skill_name
LEFT JOIN user_skills us ON s.skill_name = us.skill_name
WHERE us.skill_name IS NULL  -- only skills user doesn't have
GROUP BY c.course_id, c.course_title, c.subject
ORDER BY missing_skills_covered DESC, c.subject, c.course_title
LIMIT 15;
```

**Results**

(Explain if < 15 outputs here.)

(Paste the screenshot here.)

## Indexing

### Advanced Query 1

**```EXPLAIN ANALYZE``` Before Indexing**

(Paste the output here.)

**Indexing Experiments**

| Index Attempt | Columns Indexed       | EXPLAIN ANALYZE Cost | Observations                |
|---------------|--------------------|--------------------|----------------------------------|
| 1             | ...                | ...                | ...                              |
| 2             | ...                | ...                | ...                              |
| 3             | ...                | ...                | ...                              |
| 4             | ...                | ...                | ...                              |  

**Final Index Design**

We decided to index ```attr_1``` and ```attr_2``` because [...], reducing the cost from [...] to [...].

### Advanced Query 2

**```EXPLAIN ANALYZE``` Before Indexing**

(Paste the output here.)

**Indexing Experiments**

| Index Attempt | Columns Indexed       | EXPLAIN ANALYZE Cost | Observations                |
|---------------|--------------------|--------------------|----------------------------------|
| 1             | ...                | ...                | ...                              |
| 2             | ...                | ...                | ...                              |
| 3             | ...                | ...                | ...                              |
| 4             | ...                | ...                | ...                              |  

**Final Index Design**

We decided to index ```attr_1``` and ```attr_2``` because [...], reducing the cost from [...] to [...].

### Advanced Query 3

**```EXPLAIN ANALYZE``` Before Indexing**

(Paste the output here.)

**Indexing Experiments**

| Index Attempt | Columns Indexed       | EXPLAIN ANALYZE Cost | Observations                |
|---------------|--------------------|--------------------|----------------------------------|
| 1             | ...                | ...                | ...                              |
| 2             | ...                | ...                | ...                              |
| 3             | ...                | ...                | ...                              |
| 4             | ...                | ...                | ...                              |  

**Final Index Design**

We decided to index ```attr_1``` and ```attr_2``` because [...], reducing the cost from [...] to [...].

### Advanced Query 4

**```EXPLAIN ANALYZE``` Before Indexing**

(Paste the output here.)

**Indexing Experiments**

| Index Attempt | Columns Indexed       | EXPLAIN ANALYZE Cost | Observations                |
|---------------|--------------------|--------------------|----------------------------------|
| 1             | ...                | ...                | ...                              |
| 2             | ...                | ...                | ...                              |
| 3             | ...                | ...                | ...                              |
| 4             | ...                | ...                | ...                              |  

**Final Index Design**

We decided to index ```attr_1``` and ```attr_2``` because [...], reducing the cost from [...] to [...].
