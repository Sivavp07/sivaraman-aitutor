import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Your profile information and settings will be displayed here.</p>
      </CardContent>
    </Card>
  );
}
