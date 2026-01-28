import Image from "next/image";
import Link from "next/link";
import type { Tutor } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star, StarHalf } from "lucide-react";

function Rating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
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

export function TutorCard({ tutor }: { tutor: Tutor }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={tutor.image.url}
            alt={`Portrait of ${tutor.name}`}
            fill
            className="object-cover"
            data-ai-hint={tutor.image.hint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl mb-2 font-headline">{tutor.name}</CardTitle>
        <div className="flex items-center gap-2 mb-2">
          <Rating rating={tutor.rating} />
          <span className="text-sm text-muted-foreground">({tutor.reviewsCount} reviews)</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {tutor.subjects.slice(0, 2).map((subject) => (
            <Badge key={subject} variant="secondary" className="font-normal">
              {subject}
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {tutor.intro}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold">
          ${tutor.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span>
        </p>
        <Button asChild>
          <Link href={`/tutors/${tutor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
