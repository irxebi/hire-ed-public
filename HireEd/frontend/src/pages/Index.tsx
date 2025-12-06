import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { SearchSection } from "@/components/SearchSection";
import { ResultsSection } from "@/components/ResultsSection";

// Mock data - will be replaced with real database queries
const mockCourses = {
  "data scientist": [
    {
      id: "2",
      name: "Database Systems",
      code: "CS 4400",
      matchPercentage: 88,
      skills: ["SQL", "Database Design", "Data Modeling", "Query Optimization"],
    },
    {
      id: "3",
      name: "Data Visualization",
      code: "CS 4460",
      matchPercentage: 85,
      skills: ["Data Visualization", "Python", "Tableau", "D3.js"],
    }
  ]
};

const mockCareers = [
  {
    id: "1",
    title: "Data Analyst",
    matchPercentage: 78,
    matchedSkills: ["Python", "SQL", "Statistics", "Data Visualization"],
    missingSkills: [
      "Business Intelligence Tools",
      "Excel Advanced",
      "A/B Testing",
    ],
  },
  {
    id: "2",
    title: "Software Developer",
    matchPercentage: 72,
    matchedSkills: ["Programming", "Algorithms", "Database Design"],
    missingSkills: ["Web Development", "API Design", "Cloud Computing"],
  }
];

const Index = () => {
  const [resultType, setResultType] = useState<"courses" | "careers" | null>(
    null
  );
  const [courses, setCourses] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // User enters a job → show courses
  const handleCareerSearch = async (career: string) => {
    setSearchQuery(career);

    try {
      const res = await fetch(`http://localhost:3000/courses?course=${encodeURIComponent(career)}`);
      const data = await res.json();

      // Map backend course objects
      const mappedCourses = data.map((course: any) => ({
        course_id: course.course_id,
        subject: course.subject,
        course_title: course.course_title,
        rating: course.rating,
        level: course.level,
        institution_id: course.institution_id,
      }));

      setCourses(mappedCourses);
      setResultType("courses");
      scrollToResults();
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // User enters courses → show jobs
  const handleCourseSearch = async (selectedCourses: string[]) => {
    setSearchQuery(selectedCourses.join(", "));

    try {
      const res = await fetch(`http://localhost:3000/jobs?career=${encodeURIComponent(selectedCourses.join(","))}`);
      const data = await res.json();

      // Map backend job objects
      const mappedCareers = data.map((job: any) => ({
        job_id: job.job_id,
        job_title: job.job_title,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        qualification: job.qualification,
        company_id: job.company_id,
      }));

      setCareers(mappedCareers);
      setResultType("careers");
      scrollToResults();
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleGetStarted = () => {
    document
      .querySelector('[role="tablist"]')
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero onGetStarted={handleGetStarted} />
      <SearchSection
        onCareerSearch={handleCareerSearch}
        onCourseSearch={handleCourseSearch}
      />
      <div ref={resultsRef}>
        <ResultsSection
          type={resultType}
          courses={courses}
          careers={careers}
          searchQuery={searchQuery}
        />
      </div>
    </div>
  );
};

export default Index;
