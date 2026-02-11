import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Phone, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="container relative z-10 text-white text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Your Key to Security & Peace of Mind
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-lg text-gray-200 md:text-xl">
          24/7 Professional Locksmith Services for Your Home, Business, and
          Vehicle. Fast, Reliable, and Secure.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <a href="tel:123-456-7890">
              <Phone className="mr-2 h-5 w-5" />
              Emergency Lockout Service
            </a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="#services">
                <ShieldCheck className="mr-2 h-5 w-5" />
                Explore Our Services
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
