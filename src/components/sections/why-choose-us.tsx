import { whyChooseUs } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function WhyChooseUs() {
  const whyUsImage = PlaceHolderImages.find((img) => img.id === 'why-us');
  return (
    <section id="why-us" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Why Choose Us
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">
              Your Trusted Security Partner
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
              We are committed to providing top-quality locksmith services with a
              focus on professionalism, reliability, and customer satisfaction.
            </p>
            <div className="grid gap-6 pt-6">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            {whyUsImage && (
              <Image
                src={whyUsImage.imageUrl}
                alt={whyUsImage.description}
                width={800}
                height={600}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:aspect-square"
                data-ai-hint={whyUsImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
