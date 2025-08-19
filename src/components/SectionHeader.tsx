import Link from "next/link";
import { Button } from "@/components/ui/button";

interface SectionHeaderProps {
  title: string;
  viewAllHref?: string;
  className?: string;
}

export function SectionHeader({ title, viewAllHref, className = "" }: SectionHeaderProps) {
  return (
    <div className={`flex items-center justify-between mb-8 ${className}`}>
      <h2 className="text-2xl font-bold text-black tracking-wide">
        {title}
      </h2>

      {viewAllHref && (
        <Link href={viewAllHref}>
          <Button variant="ghost" className="text-sm text-gray-600 hover:text-black p-0 h-auto font-medium">
            READ MORE {title} STORIES →
          </Button>
        </Link>
      )}
    </div>
  );
}
