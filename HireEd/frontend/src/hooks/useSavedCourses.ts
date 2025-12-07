import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface SavedCourse {
  id: number;
  course_id: number;
  saved_at: string;
  subject: string;
  course_title: string;
  rating?: number;
  level?: string;
  status?: string;
}

export const useSavedCourses = (userId: string | number | undefined) => {
  const [savedCourses, setSavedCourses] = useState<SavedCourse[]>([]);
  const [savedCourseIds, setSavedCourseIds] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchSavedCourses = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/user-courses/${userId}`);
      const data = await res.json();

      const courses = data.savedCourses || [];

      setSavedCourses(courses);
      setSavedCourseIds(new Set(courses.map((c: SavedCourse) => c.course_id)));
    } catch (error) {
      console.error("Error fetching saved courses:", error);
      toast({
        title: "Error",
        description: "Failed to fetch saved courses.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveCourse = async (courseId: number) => {
    if (!userId) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to save courses.",
        variant: "destructive",
      });
      return false;
    }

    try {
      await fetch("http://localhost:3000/user-courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, courseId }),
      });

      setSavedCourseIds(prev => new Set([...prev, courseId]));
      toast({ title: "Course saved!", description: "Added to your saved courses." });
      return true;
    } catch (error) {
      console.error("Error saving course:", error);
      toast({
        title: "Error",
        description: "Failed to save course.",
        variant: "destructive",
      });
      return false;
    }
  };

  const removeCourse = async (courseId: number) => {
    if (!userId) return false;

    try {
      await fetch("http://localhost:3000/user-courses", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, courseId }),
      });

      setSavedCourseIds(prev => {
        const updated = new Set(prev);
        updated.delete(courseId);
        return updated;
      });

      setSavedCourses(prev => prev.filter(c => c.course_id !== courseId));
      toast({ title: "Course removed", description: "Removed from your saved courses." });
      return true;
    } catch (error) {
      console.error("Error removing course:", error);
      toast({
        title: "Error",
        description: "Failed to remove course.",
        variant: "destructive",
      });
      return false;
    }
  };

  const completeCourse = async (courseId: number) => {
    if (!userId) return false;

    try {
      const res = await fetch(`http://localhost:3000/user-courses/completed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, courseId }),
      });

      if (!res.ok) throw new Error("Failed to mark as completed");

      setSavedCourses(prev =>
        prev.map(c =>
          c.course_id === courseId ? { ...c, status: "completed" } : c
        )
      );

      toast({
        title: "Completed!",
        description: "Course marked as completed.",
      });
      return true;
    } catch (err) {
      console.error(err);
      toast({
        title: "Error",
        description: "Could not mark course completed.",
        variant: "destructive",
      });
      return false;
    }
  };

  useEffect(() => {
    fetchSavedCourses();
  }, [userId]);

  return {
    savedCourses,
    savedCourseIds,
    loading,
    saveCourse,
    removeCourse,
    completeCourse,
    refreshSavedCourses: fetchSavedCourses,
  };
};
