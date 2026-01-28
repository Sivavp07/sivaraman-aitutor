import Image from "next/image";
import { tutors } from "@/lib/data";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, StarHalf, CheckCircle2, BookOpen } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function Rating({ rating, className }: { rating: number, className?: string }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-4 h-4 text-accent fill-accent" />
      ))}
      {halfStar && <StarHalf className="w-4 h-4 text-accent fill-accent" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-muted-foreground/30 fill-muted-foreground/30" />
      ))}
    </div>
  );
}

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id.toString() === params.id);

  if (!tutor) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-8">
          {/* Tutor Intro */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="relative w-32 h-32 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-lg flex-shrink-0">
              <Image
                src={tutor.profileImage.url}
                alt={`Profile of ${tutor.name}`}
                fill
                className="object-cover"
                data-ai-hint={tutor.profileImage.hint}
              />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">{tutor.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <Rating rating={tutor.rating} />
                <span className="text-muted-foreground">{tutor.rating.toFixed(1)} ({tutor.reviewsCount} reviews)</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {tutor.subjects.map((subject) => (
                  <Badge key={subject} variant="secondary" className="text-sm py-1 px-3">
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          {/* About Section */}
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">About {tutor.name.split(' ')[0]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>{tutor.intro}</p>
              <p>{tutor.experience}</p>
            </CardContent>
          </Card>

          {/* Qualifications */}
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {tutor.qualifications.map((q, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {/* Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Student Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {tutor.reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={review.studentImage.url} alt={review.studentName} data-ai-hint={review.studentImage.hint} />
                    <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{review.studentName}</p>
                      <Rating rating={review.rating} />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                    <p className="text-xs text-muted-foreground/70 mt-2">{review.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        
        {/* Booking Section */}
        <div className="md:col-span-1 space-y-6">
          <Card className="sticky top-24 shadow-xl">
            <CardHeader className="text-center">
              <p className="text-3xl font-bold">
                ${tutor.hourlyRate}<span className="text-lg font-normal text-muted-foreground">/hr</span>
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Calendar
                mode="single"
                selected={new Date()}
                className="rounded-md border p-0"
              />
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg">
                <BookOpen className="mr-2 h-5 w-5" /> Book a Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
