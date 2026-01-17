import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Shield, Trophy, Users } from "lucide-react";
import heroImage from "@assets/generated_images/bjj_training_mats_dramatic_lighting.png";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const MOCK_SCHOOLS = [
  { id: 1, name: "Alliance Jiu Jitsu", location: "Atlanta, GA", members: 450 },
  { id: 2, name: "Renzo Gracie Academy", location: "New York, NY", members: 1200 },
  { id: 3, name: "Art of Jiu Jitsu", location: "Costa Mesa, CA", members: 800 },
  { id: 4, name: "Atos HQ", location: "San Diego, CA", members: 600 },
];

export default function Landing() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSchools = MOCK_SCHOOLS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="BJJ Mats" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tighter">
              DISCIPLINE <span className="text-primary">DEFINED</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light">
              The premier management platform for modern Jiu-Jitsu academies. 
              Track attendance, manage belts, and build your legacy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="h-14 px-8 text-lg font-display uppercase tracking-wider">
                Find Your Academy
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-display uppercase tracking-wider bg-background/10 backdrop-blur border-primary/20 hover:bg-primary/10">
                Start Free Trial
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* School Selector Section (Addressing the ID issue) */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-display font-bold mb-2">Select Your School</h2>
              <p className="text-muted-foreground">Find your academy to log in or register.</p>
            </div>
            <div className="w-full md:w-96 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search academy name..." 
                className="pl-10 h-12 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSchools.map((school, index) => (
              <motion.div
                key={school.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/dashboard?school_id=${school.id}`}>
                  <Card className="cursor-pointer hover:border-primary transition-colors group h-full">
                    <CardContent className="p-6 flex flex-col items-center text-center h-full justify-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Shield className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold">{school.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" /> {school.location}
                        </p>
                      </div>
                      <div className="mt-auto pt-4 flex gap-4 text-xs font-mono text-muted-foreground">
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {school.members}</span>
                        <span className="flex items-center gap-1"><Trophy className="h-3 w-3" /> Top 10</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}