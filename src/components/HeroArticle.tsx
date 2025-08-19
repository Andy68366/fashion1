import Image from "next/image";
import Link from "next/link";

interface HeroArticleProps {
  image: string;
  title: string;
  subtitle?: string;
  href: string;
}

export function HeroArticle({ image, title, subtitle, href }: HeroArticleProps) {
  return (
    <Link href={href} className="block group">
      <div className="relative h-[500px] w-full overflow-hidden rounded-lg">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4 leading-tight group-hover:text-gray-200 transition-colors">
              {title}
            </h1>

            {subtitle && (
              <p className="text-lg text-gray-200 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
