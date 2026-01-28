import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SessionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Sessions</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Your upcoming and past sessions will be displayed here.</p>
      </CardContent>
    </Card>
  );
}
