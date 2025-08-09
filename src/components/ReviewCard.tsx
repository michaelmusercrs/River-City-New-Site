
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Review } from '@/lib/reviews-data';

export function ReviewCard({ review }: { review: Review }) {
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0].substring(0, 2);
  };

  return (
    <Card className="flex flex-col bg-card h-full">
      <CardContent className="pt-6 flex-grow">
        <div className="flex text-primary mb-2">
          {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="h-5 w-5" />)}
        </div>
        <p className="text-muted-foreground italic">"{review.content}"</p>
      </CardContent>
      <CardHeader className="flex-row items-center gap-4 pt-4">
        <Avatar>
          <AvatarFallback>{getInitials(review.author)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-bold">{review.author}</p>
        </div>
      </CardHeader>
    </Card>
  );
}
