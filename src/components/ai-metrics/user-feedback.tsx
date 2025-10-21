import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ThumbsUp, ThumbsDown, MessageCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { userFeedback } from '@/lib/data';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function UserFeedback() {
  const userAvatar = PlaceHolderImages.find(
    (img: ImagePlaceholder) => img.id === 'user-avatar'
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Feedback</CardTitle>
        <CardDescription>Recent feedback on AI interactions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {userFeedback.map((feedback) => (
          <div key={feedback.id} className="flex items-start gap-4">
            <Avatar className="h-9 w-9 border">
              {userAvatar && (
                <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />
              )}
              <AvatarFallback>
                {feedback.user.substring(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <p className="font-medium">{feedback.user}</p>
                {feedback.rating === 'positive' ? (
                  <ThumbsUp className="w-4 h-4 text-green-500" />
                ) : (
                  <ThumbsDown className="w-4 h-4 text-red-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {feedback.comment}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {feedback.feature} &middot; {feedback.date}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
