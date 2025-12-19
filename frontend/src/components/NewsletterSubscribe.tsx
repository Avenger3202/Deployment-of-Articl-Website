import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Check } from 'lucide-react';
import { newsletterAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const NewsletterSubscribe = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: 'Invalid email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      await newsletterAPI.subscribe(email);
      setIsSubscribed(true);
      toast({
        title: 'Success!',
        description: 'You\'ve been subscribed to our newsletter',
      });
      setEmail('');
    } catch (error) {
      toast({
        title: 'Subscription failed',
        description: error instanceof Error ? error.message : 'Please try again later',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubscribed) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 sm:p-4 text-center shadow-professional">
        <div className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-500/10 mb-1.5 sm:mb-2">
          <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
        </div>
        <h3 className="font-semibold text-xs sm:text-sm mb-0.5 sm:mb-1">Subscribed!</h3>
        <p className="text-[10px] sm:text-xs text-muted-foreground">
          Check your inbox for confirmation.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-2.5 sm:p-3 shadow-professional w-full">
      <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
        <div className="p-1 sm:p-1.5 rounded-md bg-primary/10 flex-shrink-0">
          <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-[10px] sm:text-xs">Newsletter</h3>
          <p className="text-[9px] sm:text-[10px] text-muted-foreground truncate">
            Get latest articles
          </p>
        </div>
      </div>

      <form onSubmit={handleSubscribe} className="space-y-1.5">
        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-7 sm:h-8 text-[10px] sm:text-xs w-full"
          disabled={isLoading}
          required
        />
        <Button 
          type="submit" 
          variant="hero"
          size="sm"
          className="w-full h-6 sm:h-7 text-[10px] sm:text-xs"
          disabled={isLoading}
        >
          {isLoading ? 'Subscribing...' : 'Subscribe'}
        </Button>
      </form>

      <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-1 sm:mt-1.5">
        No spam. Unsubscribe anytime.
      </p>
    </div>
  );
};

export default NewsletterSubscribe;
