import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { pricing } from '@/lib/data';

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Pricing
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
              Transparent & Affordable
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer competitive pricing for our professional locksmith services. Here is an overview of our approximate costs.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-2xl pt-12">
            <div className="border rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[70%]">Service</TableHead>
                        <TableHead className="text-right">Price Range</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pricing.map((item) => (
                            <TableRow key={item.service}>
                                <TableCell className="font-medium">{item.service}</TableCell>
                                <TableCell className="text-right">{item.range}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
                (Prices vary by region, time of day, and complexity of the job)
            </p>
        </div>
      </div>
    </section>
  );
}
