import { Recommendations } from './components/Recommendations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomeOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, John!</h1>
        <p className="text-muted-foreground">Here's what's new for you at BioBloom.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personalized For You</CardTitle>
          <CardDescription>
            Based on your recent activity, we think you'll love these.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Recommendations />
        </CardContent>
      </Card>
    </div>
  );
}
