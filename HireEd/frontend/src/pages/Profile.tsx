import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { User } from "@supabase/supabase-js";
import { useSavedCourses } from "@/hooks/useSavedCourses";
import { SavedCoursesSection } from "@/components/SavedCoursesSection";

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [major, setMajor] = useState("");
  const [degree, setDegree] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  const { savedCourses, loading: loadingSavedCourses, removeCourse, completeCourse, refreshSavedCourses } = useSavedCourses(user?.id);

  useEffect(() => {
    const loadUserData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      setUser(session.user);

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (error) {
        console.error("Error loading profile:", error);
      } else if (profile) {
        setFullName(profile.full_name || "");
        setBio(profile.bio || "");
        setMajor(profile.major || "");
        setDegree(profile.degree || "");
      }

      setLoadingProfile(false);
    };

    loadUserData();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);

    try {
      const { error: supabaseError } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          bio: bio,
          major: major,
          degree: degree,
        })
        .eq("id", user.id);

      if (supabaseError) throw supabaseError;

      const { error: mysqlError } = await supabase.functions.invoke('mysql-sync-user', {
        body: {
          userId: user.id,
          email: user.email,
          fullName,
          major,
          degree,
        }
      });

      if (mysqlError) {
        console.error('MySQL sync warning:', mysqlError);
      }

      toast({
        title: "Success!",
        description: "Your profile has been updated.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleRemoveCourse = async (courseId: number) => {
    await removeCourse(courseId);
    refreshSavedCourses();
  };

  const handleCompleteCourse = async (courseId: number) => {
    await completeCourse(courseId);
    refreshSavedCourses();
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 
            onClick={() => navigate("/")}
            className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent cursor-pointer"
          >
            HireEd
          </h1>
          <Button variant="outline" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>
              Manage your account information and preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="bg-muted"
                />
                <p className="text-sm text-muted-foreground">
                  Email cannot be changed
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="major">Major</Label>
                <Input
                  id="major"
                  type="text"
                  placeholder="Enter your major"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Input
                  id="degree"
                  type="text"
                  placeholder="Enter your degree (e.g., Bachelor's, Master's)"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us a little about yourself"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Updating..." : "Update Profile"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Saved Courses</CardTitle>
            <CardDescription>
              Courses you've bookmarked for later
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SavedCoursesSection 
              courses={savedCourses}
              onRemove={handleRemoveCourse}
              onComplete={handleCompleteCourse}
              loading={loadingSavedCourses}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recomended Jobs</CardTitle>
            <CardDescription>
              Job recomendations based on your saved courses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SavedCoursesSection 
              courses={savedCourses}
              onRemove={handleRemoveCourse}
              onComplete={handleCompleteCourse}
              loading={loadingSavedCourses}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
