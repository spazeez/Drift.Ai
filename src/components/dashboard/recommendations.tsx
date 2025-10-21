import Image from 'next/image';
import { recommendations } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

const Recommendations = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-4 font-headline">
        Personalized For You
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec) => {
          const image = PlaceHolderImages.find(
            (img: ImagePlaceholder) => img.id === rec.image
          );
          return (
            <Card key={rec.id} className="overflow-hidden flex flex-col">
              <div className="relative h-48 w-full">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={rec.title}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle>{rec.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{rec.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={rec.id === 3 ? "destructive" : "default"}>
                  <span>{rec.cta}</span>
                  <ArrowRight />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
