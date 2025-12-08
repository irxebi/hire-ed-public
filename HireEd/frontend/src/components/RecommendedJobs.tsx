
import { Card, CardContent } from "@/components/ui/card";

type Job = {
    job_id: number;
    job_title: string;
    company_name: string;
    matching_skills?: number;
    aligned?: number;
    missing?: number;
    missingSkills?: string[];
};

type Props = {
    jobs: Job[];
    loading?: boolean;
};

export const RecommendedJobs = ({ jobs, loading }: Props) => {
    if (loading) return <p className="text-sm text-muted-foreground">Loading jobs...</p>;
    if (!jobs.length) return <p className="text-sm text-muted-foreground">No recommendations yet.</p>;

    return (
        <div className="space-y-4">
        {jobs.map((job) => (
            <Card key={job.job_id} className="border">
            <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold">{job.job_title}</p>
                    <p className="text-sm text-muted-foreground">{job.company_name}</p>
                </div>
                {typeof job.matching_skills === "number" && (
                    <span className="text-sm text-muted-foreground">
                    {job.matching_skills} matching skills
                    </span>
                )}
                </div>
                {(job.aligned || job.missing) && (
                <p className="text-sm text-muted-foreground mt-2">
                    {job.aligned || 0} aligned • {job.missing || 0} missing
                    {job.missingSkills?.length ? ` • Missing: ${job.missingSkills.join(", ")}` : ""}
                </p>
                )}
            </CardContent>
            </Card>
        ))}
        </div>
    );
};