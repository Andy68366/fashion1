import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  image: string;
  brand: string;
  name: string;
  price: string;
  href: string;
}

export function ProductCard({ image, brand, name, price, href }: ProductCardProps) {
  return (
    <Card className="border border-gray-200 overflow-hidden group hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={image}
            alt={`${brand} ${name}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-4 text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {brand}
          </p>

          <h3 className="text-sm font-medium text-black mb-2 line-clamp-2">
            {name}
          </h3>

          <p className="text-sm font-medium text-black mb-3">
            {price}
          </p>

          <Link href={href}>
            <Button className="w-full bg-black text-white hover:bg-gray-800 text-xs font-medium py-2">
              SHOP NOW
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
