import { Header } from "@/components/Header";
import { HeroArticle } from "@/components/HeroArticle";
import { ArticleCard } from "@/components/ArticleCard";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <HeroArticle
            image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop"
            title="Count On It—These 43 Fall Finds Will Be Sold Out By September 1"
            subtitle="I'm rarely wrong about these things."
            href="/article/fall-finds-2025"
          />
        </div>

        {/* Trends Section */}
        <section className="mb-16">
          <SectionHeader title="TRENDS" viewAllHref="/trends" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ArticleCard
              id="fall-color-trends"
              image="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop"
              title="Fashion People Are Wearing These Fall Color Trends Instead of Black and White"
              author="ANA ESCALANTE"
              href="/article/fall-color-trends"
              size="medium"
            />

            <ArticleCard
              id="fall-best-pieces"
              image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop"
              title="Jeans, Flats, Jackets, and Sweaters—The Best of the Best In Each Category For Fall"
              subtitle="Meet your new hero pieces."
              author="ANNA LAPLACA"
              href="/article/fall-best-pieces"
              size="medium"
            />

            <ArticleCard
              id="parisian-style"
              image="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
              title="My Friend Wants to Look More Parisian—I Suggested She Wear These 4 Pieces"
              subtitle="Easy and chic vibes."
              author="BOBBY SCHUESSLER"
              href="/article/parisian-style"
              size="medium"
            />

            <ArticleCard
              id="light-wash-denim"
              image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop"
              title="Dua Lipa and Miley Cyrus Traded In Their Dark-Wash Denim for This '90s Throwback"
              subtitle="Halle Berry and Cindy Crawford also approve."
              author="JOSEPHINE HADJILOUCAS"
              href="/article/light-wash-denim"
              size="medium"
            />
          </div>
        </section>

        {/* The Latest Section */}
        <section className="mb-16">
          <SectionHeader title="THE LATEST" viewAllHref="/latest" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ArticleCard
              id="gucci-loafer-revival"
              image="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop"
              title="It's Happening, People: The *It* Loafer From 1953 Is Back From the Dead"
              subtitle="Ready or not."
              author="NIKKI CHWATT"
              href="/article/gucci-loafer-revival"
              size="medium"
            />

            <ArticleCard
              id="nordstrom-stylist-picks"
              image="https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop"
              title="I Was a VIP Nordstrom Stylist—These Are the 8 Fall Items I'm Excited to Wear First This Season"
              subtitle="Look chic all season long."
              author="BOBBY SCHUESSLER"
              href="/article/nordstrom-stylist-picks"
              size="medium"
            />

            <ArticleCard
              id="fall-colors"
              image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop"
              title="Fashion People Are Wearing These Fall Color Trends Instead of Black and White"
              author="ANA ESCALANTE"
              href="/article/fall-colors"
              size="medium"
            />

            <ArticleCard
              id="fall-priorities"
              image="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop"
              title="31 Fall Fashion and Beauty Picks I'm Prioritizing Over My Bills (Kidding... Kind Of)"
              subtitle="These items are worth breaking all the rules for."
              author="SIERRA MAYHEW"
              href="/article/fall-priorities"
              size="medium"
            />
          </div>
        </section>

        {/* Celebrity Style Section */}
        <section className="mb-16">
          <SectionHeader title="CELEBRITY STYLE" viewAllHref="/celebrity" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ArticleCard
              id="celebrity-loafers"
              image="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop"
              title="It's Happening, People: The *It* Loafer From 1953 Is Back From the Dead"
              subtitle="Ready or not."
              author="NIKKI CHWATT"
              href="/article/celebrity-loafers"
              size="medium"
            />

            <ArticleCard
              id="shoe-color-trend"
              image="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&h=500&fit=crop"
              title="Hold the Black Flats—Wearing This Shoe Color With Dresses Will Get You More Compliments"
              subtitle="If you don't own this trend, you should."
              author="ALLYSON PAYER"
              href="/article/shoe-color-trend"
              size="medium"
            />

            <ArticleCard
              id="celebrity-sneakers"
              image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop"
              title="These Are the It Sneakers Celebrities Love to Wear With Baggy Pants and Jeans"
              subtitle="Every It girl's gotta."
              author="KRIANE MARCELLUS"
              href="/article/celebrity-sneakers"
              size="medium"
            />

            <ArticleCard
              id="heel-trend"
              image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop"
              title="This Is the 'Dated' Heel Trend to Buy Instead of Basic Pumps If You Want Cooler Outfits This Fall"
              subtitle="Sophie Turner is making the switch."
              author="ALLYSON PAYER"
              href="/article/heel-trend"
              size="medium"
            />
          </div>
        </section>

        {/* Our Editors' Picks Section */}
        <section className="mb-16">
          <SectionHeader title="OUR EDITORS' PICKS" />
          <p className="text-sm text-gray-600 mb-8 text-center">
            When you purchase through links on our site, we may earn an affiliate commission. Here's how it works.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ProductCard
              image="https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=300&h=300&fit=crop"
              brand="RAINS"
              name="Lohja Jacket"
              price="$240"
              href="/product/lohja-jacket"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop"
              brand="DÔEN"
              name="Iona Shorts"
              price="$298"
              href="/product/iona-shorts"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop"
              brand="TOTEME"
              name="Heels"
              price="$520"
              href="/product/toteme-heels"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=300&h=300&fit=crop"
              brand="BENJAMIN"
              name="Cuff"
              price="$240"
              href="/product/benjamin-cuff"
            />
          </div>
        </section>

        {/* Video Section */}
        <section className="mb-16">
          <SectionHeader title="VIDEO" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-xl">▶</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-sm font-medium">Keke Palmer as Whitney Houston</h3>
              </div>
            </div>

            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-xl">▶</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-sm font-medium">Chanel Fall 2025 Couture Collection</h3>
              </div>
            </div>

            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-xl">▶</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-sm font-medium">The Summer I Turned Pretty's Cast On Their First Audition</h3>
              </div>
            </div>

            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-xl">▶</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-sm font-medium">Who Does Keke Palmer Want to Interview?</h3>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
