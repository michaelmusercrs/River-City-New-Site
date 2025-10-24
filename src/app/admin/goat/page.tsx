
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Construction, Loader2, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getGoatFeatureState, setGoatFeatureState } from './actions';

export default function ManageGoatPage() {
  const { toast } = useToast();
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchState() {
      const state = await getGoatFeatureState();
      setIsEnabled(state.isEnabled);
      setIsLoading(false);
    }
    fetchState();
  }, []);

  const handleToggle = async (checked: boolean) => {
    setIsEnabled(checked);
    const result = await setGoatFeatureState(checked);
    if (result.success) {
      toast({
        title: 'Success',
        description: result.message,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.message,
      });
      // Revert state on failure
      setIsEnabled(!checked);
    }
  };


  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Goat of the Week Management
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Activate the feature, manage nominations, and view results.
        </p>
      </section>

      <div className="max-w-2xl mx-auto space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Feature Visibility</CardTitle>
                <CardDescription>Use this toggle to show or hide the "Goat of the Week" feature from the public website.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <Loader2 className="h-6 w-6 animate-spin"/>
                ) : (
                    <div className="flex items-center space-x-2">
                        <Switch
                            id="goat-feature-toggle"
                            checked={isEnabled}
                            onCheckedChange={handleToggle}
                        />
                        <Label htmlFor="goat-feature-toggle" className="flex items-center gap-2">
                            {isEnabled ? <Eye className="h-4 w-4"/> : <EyeOff className="h-4 w-4"/>}
                            {isEnabled ? 'Visible to Public' : 'Hidden from Public'}
                        </Label>
                    </div>
                )}
            </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
              <div className="mx-auto w-fit bg-muted p-4 rounded-full mb-4">
                  <Construction className="h-12 w-12 text-primary" />
              </div>
              <CardTitle>Nomination & Voting Dashboard</CardTitle>
              <CardDescription>
                  This section is under development. The backend is being set up to handle nominations and voting.
              </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
              <Button asChild variant="outline">
                  <Link href="/admin">
                      Back to Dashboard
                  </Link>
              </Button>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
