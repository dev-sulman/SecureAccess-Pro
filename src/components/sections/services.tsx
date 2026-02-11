import { services, serviceIcons } from '@/lib/data';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import type { LucideIcon } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Our Services
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
              Comprehensive Locksmith Solutions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From emergency lockouts to advanced security system installations, we provide a full range of professional locksmith services.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl pt-12">
          <Tabs defaultValue="residential" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
              {Object.entries(services).map(([key, service]) => (
                <TabsTrigger key={key} value={key}>
                  <service.icon className="mr-2 h-4 w-4" />
                  {service.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {Object.entries(services).map(([key, service]) => (
              <TabsContent key={key} value={key} className="mt-8">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {service.details.map((detail) => {
                    const Icon = serviceIcons[detail.title] as LucideIcon | undefined;
                    return (
                        <Card key={detail.title}>
                            <CardHeader>
                                {Icon && <Icon className="h-8 w-8 text-primary mb-2" />}
                                <CardTitle>{detail.title}</CardTitle>
                                <CardDescription>{detail.description}</CardDescription>
                            </CardHeader>
                        </Card>
                    )
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
