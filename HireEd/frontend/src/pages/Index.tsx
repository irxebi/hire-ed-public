import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { SearchSection } from "@/components/SearchSection";
import { ResultsSection } from "@/components/ResultsSection";

// Mock data - will be replaced with real database queries
const mockCourses = {
  "data scientist": [
    {
      id: "1",
      name: "Introduction to Machine Learning",
      code: "CS 4641",
      matchPercentage: 95,
      skills: ["Machine Learning", "Python", "Statistical Analysis", "Data Mining"]
    },
    {
      id: "2",
      name: "Database Systems",
      code: "CS 4400",
      matchPercentage: 88,
      skills: ["SQL", "Database Design", "Data Modeling", "Query Optimization"]
    },
    {
      id: "3",
      name: "Data Visualization",
      code: "CS 4460",
      matchPercentage: 85,
      skills: ["Data Visualization", "Python", "Tableau", "D3.js"]
    },
    {
      id: "4",
      name: "Applied Statistics",
      code: "STAT 4220",
      matchPercentage: 82,
      skills: ["Statistics", "R Programming", "Hypothesis Testing", "Regression Analysis"]
    }
  ],
  "ux designer": [
    {
      id: "5",
      name: "Human-Computer Interaction",
      code: "CS 3750",
      matchPercentage: 92,
      skills: ["User Research", "Prototyping", "Usability Testing", "Design Thinking"]
    },
    {
      id: "6",
      name: "Web Design",
      code: "DES 2100",
      matchPercentage: 88,
      skills: ["UI Design", "HTML/CSS", "Responsive Design", "Figma"]
    },
    {
      id: "7",
      name: "Psychology of Design",
      code: "PSYC 3400",
      matchPercentage: 85,
      skills: ["Cognitive Psychology", "User Behavior", "Visual Perception"]
    }
  ]
};

const mockCareers = [
  {
    id: "1",
    title: "Data Analyst",
    matchPercentage: 78,
    matchedSkills: ["Python", "SQL", "Statistics", "Data Visualization"],
    missingSkills: ["Business Intelligence Tools", "Excel Advanced", "A/B Testing"]
  },
  {
    id: "2",
    title: "Software Developer",
    matchPercentage: 72,
    matchedSkills: ["Programming", "Algorithms", "Database Design"],
    missingSkills: ["Web Development", "API Design", "Cloud Computing"]
  },
  {
    id: "3",
    title: "Machine Learning Engineer",
    matchPercentage: 68,
    matchedSkills: ["Python", "Machine Learning", "Statistics"],
    missingSkills: ["Deep Learning", "MLOps", "Cloud Deployment", "Model Optimization"]
  }
];

const Index = () => {
  const [resultType, setResultType] = useState<"courses" | "careers" | null>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  // const handleCareerSearch = async (career: string) => {
  //   setSearchQuery(career);
  //   const careerKey = career.toLowerCase();
  //   const results = mockCourses[careerKey as keyof typeof mockCourses] || mockCourses["data scientist"];
  //   setCourses(results);
  //   setResultType("courses");
  //   scrollToResults();
  // };
  const handleCareerSearch = async (career: string) => {
    setSearchQuery(career);
  
    try {
      const res = await fetch(`http://localhost:3000/jobs?career=${encodeURIComponent(career)}`);
      const data = await res.json(); // <-- this is your real backend data
  
      setCourses(data);       // <-- use backend data
      setResultType("courses");
      scrollToResults();
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleCourseSearch = (selectedCourses: string[]) => {
    setSearchQuery(selectedCourses.join(", "));
    setCareers(mockCareers);
    setResultType("careers");
    scrollToResults();
  };

  const handleGetStarted = () => {
    document.querySelector('[role="tablist"]')?.scrollIntoView({ behavior: "smooth" });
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
