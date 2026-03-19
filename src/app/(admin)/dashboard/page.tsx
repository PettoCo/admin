import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Dog, FileText, Heart, Link2, CreditCard, MapPin, CalendarDays } from "lucide-react";

const stats = [
  { title: "Total Users", value: "0", icon: Users, description: "Registered users" },
  { title: "Total Pets", value: "0", icon: Dog, description: "Pet profiles" },
  { title: "Total Posts", value: "0", icon: FileText, description: "Feed posts" },
  { title: "Total Matches", value: "0", icon: Heart, description: "Pet matches" },
  { title: "Active Subscriptions", value: "0", icon: CreditCard, description: "Premium users" },
  { title: "Total Venues", value: "0", icon: MapPin, description: "Pet-friendly places" },
  { title: "Total Events", value: "0", icon: CalendarDays, description: "Upcoming events" },
  { title: "Active Conversations", value: "0", icon: Link2, description: "Direct & group chats" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of Petto platform metrics</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
