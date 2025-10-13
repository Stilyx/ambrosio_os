
"use client";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function CameraView() {
  const cameraImage = PlaceHolderImages.find(p => p.id === 'camera-feed-1');

  if (!cameraImage) return null;

  return (
    <Card className="h-full flex flex-col">
      <CardContent className="flex-1 p-2 relative">
          <Image
              src={cameraImage.imageUrl}
              alt={cameraImage.description}
              data-ai-hint={cameraImage.imageHint}
              fill
              className="object-cover rounded-md"
          />
      </CardContent>
    </Card>
  );
}
