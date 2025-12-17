import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Search, Users, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  const features = [
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: 'Discover Opportunities',
      description: 'Easily find volunteer roles that match your passions and skills, from local events to global campaigns.',
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Matching',
      description: 'Our smart system connects you with the most relevant NGOs and events based on your interests and availability.',
    },
    {
      icon: <HeartHandshake className="h-8 w-8 text-primary" />,
      title: 'Connect with NGOs',
      description: 'Build relationships with organizations making a real difference and become part of their mission.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Join a Community',
      description: 'Be part of a growing network of volunteers dedicated to creating a positive impact in the world.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="container relative mx-auto px-4 text-center text-primary-foreground">
            <div className="max-w-3xl mx-auto bg-black/50 p-8 rounded-xl shadow-2xl backdrop-blur-sm">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
                Connect with Causes that Matter
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-200">
                VolConnect is your bridge to making a difference. Discover volunteer opportunities, connect with NGOs, and join a community of changemakers.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/signup">
                    Find an Opportunity
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/signup">Recruit Volunteers</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">
              <div className="lg:pr-8 lg:pt-4">
                <div className="lg:max-w-lg">
                  <h2 className="text-base font-semibold leading-7 text-primary">Our Mission</h2>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                    Empowering Change, One Volunteer at a Time
                  </p>
                  <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    At VolConnect, we believe in the power of collective action. Our platform is designed to seamlessly connect passionate individuals with organizations that need their help, fostering a global community dedicated to positive social impact.
                  </p>
                </div>
              </div>
               {PlaceHolderImages.find((img) => img.id === 'mission') &&
                (() => {
                  const missionImage = PlaceHolderImages.find((img) => img.id === 'mission')!;
                  return (
                    <Image
                      src={missionImage.imageUrl}
                      alt={missionImage.description}
                      className="w-[48rem] max-w-none rounded-xl shadow-xl ring-1 ring-border sm:w-[57rem] md:-ml-4 lg:-ml-0"
                      width={800}
                      height={600}
                      data-ai-hint={missionImage.imageHint}
                    />
                  );
                })()
              }
            </div>
          </div>
        </section>

        <section id="features" className="w-full bg-secondary py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Everything You Need to Make an Impact</h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Our platform provides the tools for both volunteers and organizations to thrive.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="w-full py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 text-center">
             <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Join thousands of volunteers and hundreds of organizations making a difference.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/signup">
                  Sign Up to Volunteer
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
