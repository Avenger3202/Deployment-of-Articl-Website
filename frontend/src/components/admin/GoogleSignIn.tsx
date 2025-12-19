import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAdmin } from '@/contexts/AdminContext';
import { LogIn, LogOut, Shield } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import { useToast } from '@/hooks/use-toast';

const GoogleSignIn = () => {
  const { isSignedIn, isAdmin, user, signIn, signOut } = useAdmin();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSignIn = async () => {
    setLoading(true);
    try {
      await signIn();
      toast({
        title: 'Welcome!',
        description: 'You have successfully signed in.',
      });
    } catch (error) {
      console.error('Sign in error:', error);
      toast({
        title: 'Sign in failed',
        description: error instanceof Error ? error.message : 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      toast({
        title: 'Signed out',
        description: 'You have been signed out successfully.',
      });
    } catch (error) {
      console.error('Sign out error:', error);
      toast({
        title: 'Sign out failed',
        description: 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (isSignedIn && isAdmin) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-green-500" />
          <div className="text-sm">
            <p className="font-medium">{user?.displayName || user?.email}</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSignOut}
          disabled={loading}
        >
          {loading ? <LoadingSpinner size="sm" /> : <LogOut className="h-4 w-4 mr-2" />}
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <Card className="glass card-shadow max-w-md mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-6 w-6 text-primary" />
          <CardTitle>Admin Access Required</CardTitle>
        </div>
        <CardDescription>
          Sign in with your authorized Google account to manage articles
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          variant="hero"
          size="lg"
          onClick={handleSignIn}
          disabled={loading}
          className="w-full"
        >
          {loading ? (
            <LoadingSpinner size="sm" />
          ) : (
            <>
              <LogIn className="h-5 w-5 mr-2" />
              Sign in with Google
            </>
          )}
        </Button>
        <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-600 dark:text-amber-400">
            <strong>Note:</strong> Only the authorized admin email can access this panel. 
            Unauthorized access attempts will be rejected.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default GoogleSignIn;
