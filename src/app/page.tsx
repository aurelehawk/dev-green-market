import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Leaf, Zap, Award } from 'lucide-react';
import NavBar from '@/components/common/NavBar';
import Footer from '@/components/common/Footer';
import { placeholderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-1');
  const productImages = [
    placeholderImages.find(p => p.id === 'product-1'),
    placeholderImages.find(p => p.id === 'product-2'),
    placeholderImages.find(p => p.id === 'product-3'),
  ].filter(Boolean);

  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: '100% Organic',
      description: 'All our products are sourced from certified organic farms, ensuring the best for your health and the planet.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Fast Delivery',
      description: 'Get your fresh produce delivered to your doorstep in record time, with our eco-friendly packaging.',
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Quality Guaranteed',
      description: 'We stand by the quality of our products. If you\'re not satisfied, we\'ll make it right.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="flex-grow">
        <section className="relative h-[60vh] md:h-[80vh] w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Welcome to BioBloom
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl">
              Your one-stop shop for fresh, organic, and sustainable products.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/markets/products">
                <ShoppingCart className="mr-2 h-5 w-5" /> Shop Now
              </Link>
            </Button>
          </div>
        </section>

        <section id="products" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {productImages.map((p, index) => p && (
                <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="p-0">
                    <div className="aspect-w-4 aspect-h-3">
                      <Image
                        src={p.imageUrl}
                        alt={p.description}
                        width={400}
                        height={300}
                        className="object-cover"
                        data-ai-hint={p.imageHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-xl">Organic Veggies</CardTitle>
                    <p className="mt-2 text-muted-foreground">Fresh from the farm</p>
                    <Button asChild variant="outline" className="mt-4">
                      <Link href="/markets/products">View Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center">
                  {feature.icon}
                  <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
