import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArticleActions } from "@/components/ArticleActions";

interface ArticleCardProps {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  author?: string;
  href: string;
  size?: "small" | "medium" | "large";
}

export function ArticleCard({
  id,
  image,
  title,
  subtitle,
  author,
  href,
  size = "medium"
}: ArticleCardProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "aspect-[4/3]";
      case "large":
        return "aspect-[16/9]";
      default:
        return "aspect-[3/4]";
    }
  };

  return (
    <div className="group">
      <Card className="border-none shadow-none bg-transparent overflow-hidden">
        <CardContent className="p-0">
          {/* Image */}
          <Link href={href} className="block">
            <div className={`relative overflow-hidden rounded-lg ${getSizeClasses()}`}>
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Content */}
          <div className="pt-3">
            <Link href={href} className="block">
              <h3 className="text-lg font-medium text-black leading-tight mb-2 group-hover:text-gray-600 transition-colors">
                {title}
              </h3>

              {subtitle && (
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {subtitle}
                </p>
              )}

              {author && (
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
                  BY {author}
                </p>
              )}
            </Link>

            {/* Article Actions */}
            <ArticleActions
              articleId={id}
              title={title}
              href={href}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
