"use client";

import { useState } from "react";
import { Heart, Share2, Bookmark, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/contexts/UserContext";
import { AuthDialog } from "@/components/auth/AuthDialog";

interface ArticleActionsProps {
  articleId: string;
  title: string;
  href: string;
}

export function ArticleActions({ articleId, title, href }: ArticleActionsProps) {
  const { isAuthenticated, isFavorited, addToFavorites, removeFromFavorites, addToHistory } = useUser();
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isFav = isFavorited(articleId);

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      setAuthDialogOpen(true);
      return;
    }

    if (isFav) {
      removeFromFavorites(articleId);
    } else {
      addToFavorites(articleId);
      addToHistory(articleId);
    }
  };

  const handleShare = (platform: string) => {
    const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${href}` : href;
    const encodedUrl = encodeURIComponent(fullUrl);
    const encodedTitle = encodeURIComponent(title);

    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case 'pinterest':
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const handleCopyLink = async () => {
    const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${href}` : href;

    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center space-x-2">
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-8 w-8 hover:bg-gray-100"
            onClick={handleFavoriteClick}
          >
            <Heart
              className={`h-4 w-4 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-500'}`}
            />
          </Button>

          {/* Share Button */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="p-1 h-8 w-8 hover:bg-gray-100"
              >
                <Share2 className="h-4 w-4 text-gray-500" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => handleShare('twitter')}>
                <span className="mr-2">🐦</span>
                分享到 Twitter
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('facebook')}>
                <span className="mr-2">📘</span>
                分享到 Facebook
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('linkedin')}>
                <span className="mr-2">💼</span>
                分享到 LinkedIn
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('pinterest')}>
                <span className="mr-2">📌</span>
                分享到 Pinterest
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleCopyLink}>
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                    已复制链接
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    复制链接
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Reading indicator (optional) */}
        <div className="text-xs text-gray-400">
          {isAuthenticated && "👁 已读"}
        </div>
      </div>

      {/* Auth Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
      />
    </>
  );
}
