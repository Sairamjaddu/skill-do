import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  slug: string;
  title: string;
  tagline: string;
  stats: string;
}

export const CourseCard = ({ slug, title, tagline, stats }: CourseCardProps) => {
  return (
    <Card className="h-full hover-scale">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{tagline}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm">{stats}</p>
        <div className="flex gap-3">
          <Link to={`/courses/${slug}`}><Button size="sm">Details</Button></Link>
          <Link to="/admission"><Button size="sm" variant="secondary">Enroll</Button></Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
