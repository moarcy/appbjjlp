import { useLocation } from "wouter";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Home, Calendar, Users, Settings, LogOut, CheckCircle2, TrendingUp, Activity } from "lucide-react";

export default function Dashboard() {
  const [location] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const schoolId = params.get("school_id") || "1";
  
  // Mock data based on school_id
  const schoolName = schoolId === "1" ? "Alliance Jiu Jitsu" : "Academy #" + schoolId;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Simple Sidebar Mock */}
      <aside className="w-64 border-r bg-card hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h2 className="font-display text-2xl font-bold text-primary">MAT MANAGER</h2>
          <p className="text-xs text-muted-foreground mt-1">{schoolName}</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-3">
            <Home className="h-4 w-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Calendar className="h-4 w-4" /> Schedule
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Users className="h-4 w-4" /> Students
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Activity className="h-4 w-4" /> Performance
          </Button>
        </nav>
        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold">Welcome back, Athlete</h1>
              <p className="text-muted-foreground">Here is your training summary for this week.</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-bold">Purple Belt</p>
                 <p className="text-xs text-muted-foreground">3 Stripes</p>
               </div>
               <div className="h-12 w-12 rounded-full bg-purple-600 border-4 border-white shadow-lg"></div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Classes</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4/5</div>
                <p className="text-xs text-muted-foreground mt-1">On track to hit goal</p>
                <Progress value={80} className="mt-3 h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mat Time</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">6.5 Hours</div>
                <p className="text-xs text-muted-foreground mt-1">+2.5h from last week</p>
                <div className="flex gap-1 mt-3">
                  {[1,2,3,4,5,6,7].map(d => (
                    <div key={d} className={`h-2 flex-1 rounded-full ${d > 4 ? 'bg-secondary' : 'bg-primary'}`} />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Win Rate (Sparring)</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">64%</div>
                <p className="text-xs text-muted-foreground mt-1">Based on 25 rounds</p>
                <div className="mt-3 text-xs font-mono text-primary">
                  SUBMISSIONS: 8
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <Card className="h-[400px]">
               <CardHeader>
                 <CardTitle>Upcoming Classes</CardTitle>
               </CardHeader>
               <CardContent>
                 <div className="space-y-4">
                   {[
                     { name: "Advanced Gi", time: "Today, 6:00 PM", instructor: "Prof. Mendes" },
                     { name: "No-Gi Fundamentals", time: "Tomorrow, 10:00 AM", instructor: "Coach Sarah" },
                     { name: "Open Mat", time: "Saturday, 11:00 AM", instructor: "All Levels" },
                   ].map((cls, i) => (
                     <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
                       <div className="flex items-center gap-4">
                         <div className="h-10 w-10 rounded bg-primary/20 flex items-center justify-center font-bold text-primary">
                           {cls.name[0]}
                         </div>
                         <div>
                           <p className="font-bold">{cls.name}</p>
                           <p className="text-sm text-muted-foreground">{cls.time}</p>
                         </div>
                       </div>
                       <Button size="sm" variant="outline">Register</Button>
                     </div>
                   ))}
                 </div>
               </CardContent>
             </Card>

             <Card className="h-[400px] bg-primary text-primary-foreground relative overflow-hidden">
               <div className="absolute inset-0 bg-black/10 z-0" />
               <CardHeader className="relative z-10">
                 <CardTitle className="text-white">Seminar Announcement</CardTitle>
               </CardHeader>
               <CardContent className="relative z-10 flex flex-col h-full">
                 <div className="flex-1 flex flex-col justify-center">
                   <h3 className="text-4xl font-display font-bold mb-4">MASTER SEMINAR</h3>
                   <p className="text-lg opacity-90 mb-8">Join us for an exclusive 3-hour seminar on modern guard passing techniques.</p>
                   <Button variant="secondary" size="lg" className="w-fit text-primary font-bold">Reserve Spot - $50</Button>
                 </div>
               </CardContent>
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}