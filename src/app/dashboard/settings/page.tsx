import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Your account settings will be available here.</p>
      </CardContent>
    </Card>
  );
}
