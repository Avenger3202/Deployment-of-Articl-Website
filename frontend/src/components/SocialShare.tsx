import { Share2, Twitter, Linkedin, MessageCircle, Copy, Send, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface SocialShareProps {
  title: string;
  summary: string;
  url: string;
}

const SocialShare = ({ title, summary, url }: SocialShareProps) => {
  const { toast } = useToast();
  const [isSharing, setIsSharing] = useState(false);

  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `${title} - ${summary}`
    )}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    reddit: `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} - ${summary} ${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      setIsSharing(true);
      try {
        await navigator.share({
          title: title,
          text: summary,
          url: url,
        });
        toast({
          title: "Shared successfully",
          description: "Article shared via native share",
        });
      } catch (error) {
        // User cancelled sharing or error occurred
        if ((error as Error).name !== 'AbortError') {
          toast({
            title: "Share failed",
            description: "Unable to share article",
            variant: "destructive"
          });
        }
      } finally {
        setIsSharing(false);
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Link copied",
        description: "Article URL copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy link to clipboard",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground mr-2">Share:</span>
      
      {/* Native Share (if supported) */}
      {navigator.share && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNativeShare}
          disabled={isSharing}
          className="hover:bg-primary/10"
        >
          <Share2 className="h-4 w-4 mr-1" />
          Share
        </Button>
      )}

      {/* Twitter */}
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="hover:bg-blue-500/10 hover:text-blue-500"
      >
        <a
          href={shareUrls.twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Twitter"
        >
          <Twitter className="h-4 w-4" />
        </a>
      </Button>

      {/* LinkedIn */}
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="hover:bg-blue-700/10 hover:text-blue-700"
      >
        <a
          href={shareUrls.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </Button>

      {/* Reddit */}
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="hover:bg-orange-500/10 hover:text-orange-500"
      >
        <a
          href={shareUrls.reddit}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Reddit"
        >
          <Hash className="h-4 w-4" />
        </a>
      </Button>

      {/* WhatsApp */}
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="hover:bg-green-500/10 hover:text-green-500"
      >
        <a
          href={shareUrls.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      </Button>

      {/* Telegram */}
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="hover:bg-blue-400/10 hover:text-blue-400"
      >
        <a
          href={shareUrls.telegram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Telegram"
        >
          <Send className="h-4 w-4" />
        </a>
      </Button>

      {/* Copy Link */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCopyLink}
        className="hover:bg-gray-500/10"
      >
        <Copy className="h-4 w-4 mr-1" />
        Copy
      </Button>
    </div>
  );
};

export default SocialShare;