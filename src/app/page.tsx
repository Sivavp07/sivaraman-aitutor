import Image from "next/image";
import { tutors, subjects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { TutorCard } from "@/components/tutor-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  return (
    <div className="flex-1">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline">
            Find Your Perfect Tutor Today
          </h1>
          <p className="max-w-[700px] mx-auto text-lg text-muted-foreground">
            Connect with expert tutors for personalized learning in any subject.
            Achieve your academic goals with TutorLink.
          </p>
          <div className="mx-auto max-w-4xl pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-4 rounded-lg bg-background shadow-lg border">
              <Input
                type="text"
                placeholder="Search by name or keyword..."
                className="col-span-1 md:col-span-1 h-12 text-base"
              />
              <Select>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.name} value={subject.name}>
                      <div className="flex items-center gap-2">
                        <subject.icon className="h-4 w-4" />
                        {subject.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="lg" className="h-12 text-base w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </div>
        </div>
        {heroImage && (
          <div className="absolute inset-0 -z-10 opacity-10">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          </div>
        )}
      </section>

      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12 font-headline">
            Featured Tutors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {tutors.map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
