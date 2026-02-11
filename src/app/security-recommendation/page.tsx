'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSecurityRecommendationAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  propertyType: z.enum(['residential', 'commercial'], {
    required_error: 'Please select a property type.',
  }),
  location: z
    .string()
    .min(2, 'Location must be at least 2 characters.')
    .max(50, 'Location must be less than 50 characters.'),
  existingSecurityMeasures: z
    .string()
    .min(10, 'Please describe your security measures in at least 10 characters.')
    .max(500, 'Description must be less than 500 characters.'),
});

export default function SecurityRecommendationPage() {
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      propertyType: 'residential',
      location: '',
      existingSecurityMeasures: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation('');
    try {
      const result = await getSecurityRecommendationAction(values);
      if (result.success && result.data) {
        setRecommendation(result.data.recommendations);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description:
            result.error || 'An unknown error occurred.',
        });
      }
    } catch (error) {
       toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to connect to the AI service. Please try again later.',
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center space-y-4">
            <BrainCircuit className="mx-auto h-12 w-12 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            AI-Powered Security Assessment
          </h1>
          <p className="text-muted-foreground md:text-xl">
            Get personalized security recommendations for your property in
            seconds. Fill out the form below to get started.
          </p>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Your Property Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                        control={form.control}
                        name="propertyType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Property Type</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                disabled={isLoading}
                            >
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a property type" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="residential">Residential</SelectItem>
                                <SelectItem value="commercial">Commercial</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Location (e.g., "Downtown, Los Angeles")</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your property's location" {...field} disabled={isLoading} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="existingSecurityMeasures"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Existing Security Measures</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="e.g., 'I have a standard deadbolt on the front door and window locks.'"
                                className="resize-none"
                                {...field}
                                disabled={isLoading}
                                />
                            </FormControl>
                            <FormDescription>
                                Be as detailed as you like.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Get Recommendations
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <Card className="min-h-[400px]">
                    <CardHeader>
                        <CardTitle>Your Personalized Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="space-y-4">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        ) : recommendation ? (
                            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                                {recommendation}
                            </div>
                        ) : (
                            <div className="text-center text-muted-foreground pt-16">
                                <p>Your recommendations will appear here.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
