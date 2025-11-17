import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, TrendingUp, CheckCircle2 } from "lucide-react";

interface Course {
  id: string;
  name: string;
  code: string;
  matchPercentage: number;
  skills: string[];
}

interface Career {
  id: string;
  title: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
}

interface ResultsSectionProps {
  type: "courses" | "careers" | null;
  courses?: Course[];
  careers?: Career[];
  searchQuery: string;
}

export const ResultsSection = ({ type, courses, careers, searchQuery }: ResultsSectionProps) => {
  if (!type) return null;

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">
              {type === "courses" ? "Recommended Courses" : "Matching Careers"}
            </h2>
            <p className="text-muted-foreground">
              {type === "courses" 
                ? `Top courses to prepare for: ${searchQuery}`
                : `Careers matching your coursework`}
            </p>
          </div>

          {type === "courses" && courses && (
            <div className="space-y-4">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen className="h-5 w-5 text-primary" />
                          <span className="text-sm font-medium text-muted-foreground">
                            {course.code}
                          </span>
                        </div>
                        <CardTitle className="text-xl">{course.name}</CardTitle>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-success">
                          {course.matchPercentage}%
                        </div>
                        <div className="text-xs text-muted-foreground">Match</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3">
                      <Progress value={course.matchPercentage} className="h-2" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Relevant Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {course.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {type === "careers" && careers && (
            <div className="space-y-4">
              {careers.map((career) => (
                <Card key={career.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-5 w-5 text-primary" />
                          <span className="text-sm font-medium text-muted-foreground">
                            Career Match
                          </span>
                        </div>
                        <CardTitle className="text-xl">{career.title}</CardTitle>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-success">
                          {career.matchPercentage}%
                        </div>
                        <div className="text-xs text-muted-foreground">Match</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="mb-3">
                      <Progress value={career.matchPercentage} className="h-2" />
                    </div>
                    
                    {career.matchedSkills.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <p className="text-sm font-medium">Your Matching Skills:</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {career.matchedSkills.map((skill) => (
                            <Badge key={skill} className="bg-success/10 text-success hover:bg-success/20">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {career.missingSkills.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2 text-muted-foreground">
                          Skills to Develop:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {career.missingSkills.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
