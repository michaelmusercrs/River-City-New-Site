
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { blogPosts } from '@/lib/blog-data';
import { Home as HomeIcon, Wrench, Layers, Star, ArrowRight, Users, Wind, ShieldCheck, Phone } from 'lucide-react';
import LoadingScreen from '@/components/LoadingScreen';
import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { reviews } from '@/lib/reviews-data';
import { ReviewCard } from '@/components/ReviewCard';
import Image from 'next/image';
import StaticImage from '@/components/StaticImage';
import placeholderImages from '@/lib/placeholder-images.json';

const services = [
  {
    icon: <HomeIcon className="h-10 w-10 text-primary" />,
    title: 'Roof Replacement',
    description: 'High-quality materials and expert installation for a long-lasting new roof.',
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: 'Roof Repair',
    description: 'Quick and reliable repairs for leaks, storm damage, and wear and tear.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Gutter Services',
    description: 'Protect your home with seamless gutter replacement and LeafX protection systems.',
  },
  {
    icon: <Wind className="h-10 w-10 text-primary" />,
    title: 'Chimney Caps',
    description: 'Protect your chimney from the elements and pests with a durable chimney cap.',
  }
];

const rotatingPhrases = [
    "We Keep You Covered.",
    "Family Owned. Family Treatment.",
    "North Alabama's Most Trusted Roofers.",
    "Quality You Can Count On."
];

export default function Home() {
  const latestPosts = blogPosts.slice(0, 3);
  const [loading, setLoading] = useState(true);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const generalReviews = reviews.filter(r => !r.teamMemberSlugs || r.teamMemberSlugs.length === 0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [heroVideoUrl, setHeroVideoUrl] = useState('');
  const [teaserVideoUrl, setTeaserVideoUrl] = useState('');

  useEffect(() => {
    setHeroVideoUrl(placeholderImages['hero-video'].src);
    setTeaserVideoUrl(placeholderImages['about-teaser-video'].src);
    const timer = setTimeout(() => setLoading(false), 2000); // Simulate loading time
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setPhraseIndex((prevIndex) => (prevIndex + 1) % rotatingPhrases.length);
        setIsFading(false);
      }, 500); // fade duration
    }, 3000); // time each phrase is shown

    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVideoEnd = () => {
      if (!hasPlayedOnce) {
        video.pause();
        setHasPlayedOnce(true);
      }
    };
    
    // Play once and stop logic
    video.addEventListener('ended', handleVideoEnd);

    // Ensure it plays on load
    video.play().catch(error => {
      console.error("Video autoplay failed:", error);
    });
    
    return () => {
      video.removeEventListener('ended', handleVideoEnd);
    };
  }, [hasPlayedOnce]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <video
          ref={videoRef}
          key={heroVideoUrl}
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
          autoPlay
          muted
          loop={!hasPlayedOnce}
          playsInline
        >
          <source src={heroVideoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="z-20 container mx-auto px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
            Your Local Roofing Professionals
          </h1>
          <p className={cn("font-body text-lg md:text-2xl max-w-3xl mx-auto mb-8 text-primary transition-opacity duration-500", isFading ? 'opacity-0' : 'opacity-100')}>
            {rotatingPhrases[phraseIndex]}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="font-bold">
                <Link href="/contact">Get a Free Inspection</Link>
            </Button>
            <Button asChild size="lg" className="font-bold" variant="outline">
                <a href="tel:256-274-8530" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call Us Now
                </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="text-center bg-card hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <div className="mx-auto w-fit bg-muted p-4 rounded-full mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Teaser */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative w-full aspect-video rounded-lg shadow-xl overflow-hidden">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                key={teaserVideoUrl}
              >
                <source src={teaserVideoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Your Trusted Local Roofers</h2>
              <p className="mb-6 text-lg text-muted-foreground">
                For over a decade, River City Roofing Solutions has been proudly serving the community. We're a family-owned business dedicated to providing honest, high-quality roofing services you can depend on. We work with all insurance companies to make the storm damage process simple and stress-free.
              </p>
              <Button asChild variant="outline">
                <Link href="/about" className="flex items-center gap-2">
                  Meet The Team <Users className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
                Autoplay({
                  delay: 4000,
                  stopOnInteraction: true,
                }),
              ]}
            className="w-full"
          >
            <CarouselContent>
              {generalReviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <ReviewCard review={review} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">From Our Blog</h2>
            <Button asChild variant="link" className="text-primary hover:text-primary/80">
              <Link href="/blog" className="flex items-center gap-2">
                View All Posts <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary/50 transform hover:-translate-y-2">
                  <div className="w-full h-48 relative">
                    <Image
                      src={post.image || `https://picsum.photos/seed/${post.slug}/400/250`}
                      alt={post.title}
                      fill
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${post.slug}/400/250`; }}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{post.date}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

    

    