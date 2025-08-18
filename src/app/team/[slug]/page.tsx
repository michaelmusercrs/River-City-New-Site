
import { teamMembers, getTeamMemberBySlug } from '@/lib/team-data';
import { notFound } from 'next/navigation';
import { Phone, Mail, ArrowLeft, QrCode, Warehouse, Globe, Award, Gamepad2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import QRCode from 'qrcode';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { reviews } from '@/lib/reviews-data';
import { ReviewCard } from '@/components/ReviewCard';
import { Badge } from '@/components/ui/badge';
import { headers } from 'next/headers';


function getProfileImage(slug: string): string | null {
  const extensions = ['png', 'jpg', 'jpeg', 'webp'];
  for (const ext of extensions) {
    const imagePath = path.join(process.cwd(), 'public', 'uploads', `${slug}.${ext}`);
    if (fs.existsSync(imagePath)) {
      return `/uploads/${slug}.${ext}`;
    }
  }
  return null;
}

async function generateVCard(name: string, role: string, phone: string, email: string, profileUrl: string) {
    const nameParts = name.split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
    
    const vCard = `BEGIN:VCARD
VERSION:4.0
N:${lastName};${firstName};;;
FN:${name}
ORG:River City Roofing Solutions
TITLE:${role}
TEL;TYPE=work,voice;VALUE=uri:tel:${phone}
EMAIL:${email}
URL:${profileUrl}
END:VCARD`;

    return vCard;
}

async function generateQrCodeDataUrl(vCard: string) {
    try {
        return await QRCode.toDataURL(vCard, {
            errorCorrectionLevel: 'H',
            type: 'image/png',
            quality: 0.92,
            margin: 1,
        });
    } catch (err) {
        console.error(err);
        return null;
    }
}


export async function generateStaticParams() {
  const allMembers = await teamMembers();
  return allMembers.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamMemberPage({ params }: { params: { slug:string } }) {
  const member = await getTeamMemberBySlug(params.slug);

  if (!member) {
    notFound();
  }
  
  const headersList = headers();
  const host = headersList.get('host') || 'localhost:3000';
  const protocol = host.startsWith('localhost') ? 'http' : 'https';
  const profileUrl = `${protocol}://${host}/team/${member.slug}`;

  const profileImage = getProfileImage(member.slug);
  const vCardData = await generateVCard(member.name, member.position, member.altEmail, profileUrl, profileUrl);
  const qrCodeDataUrl = await generateQrCodeDataUrl(vCardData);
  const memberReviews = reviews.filter(r => r.teamMemberSlugs?.includes(member.slug));

  const isBrendon = member.slug === 'brendon';
  const isRick = member.slug === 'rick';
  const isChris = member.slug === 'chris-muse';
  const isGreg = member.slug === 'greg';
  const isHunter = member.slug === 'hunter';
  const isSara = member.slug === 'sara-hill';

  const BrendonTruckGame = () => (
    <div className="mt-6">
      <Link href="/game/brendon-game" target="_blank" title="Play a Game!">
        <Image
          src="https://placehold.co/400x250.png"
          alt="Brendon's black Dodge Ram"
          width={400}
          height={250}
          className="rounded-lg shadow-lg object-cover w-full h-full cursor-pointer hover:scale-105 transition-transform"
          data-ai-hint="black truck"
        />
      </Link>
    </div>
  );

  const RickSupplyGame = () => (
    <div className="mt-6">
      <Link href="/game/rick-game" target="_blank" title="Play Roofing Supply Empire!">
        <Card className="bg-muted hover:border-primary/50 transition-all cursor-pointer">
            <CardHeader className="flex-row items-center gap-4">
                <Warehouse className="h-10 w-10 text-primary" />
                <div>
                    <h3 className="font-headline text-xl font-bold">Supply Chain Guru</h3>
                    <p className="text-muted-foreground text-sm">Think you can manage the inventory? Click to play!</p>
                </div>
            </CardHeader>
        </Card>
      </Link>
    </div>
  );

  const GregShingleGame = () => (
    <div className="mt-6">
      <Link href="/game/greg-game" target="_blank" title="Play Shingle Slayer!">
        <Card className="bg-muted hover:border-primary/50 transition-all cursor-pointer">
          <CardHeader className="flex-row items-center gap-4">
            <Gamepad2 className="h-10 w-10 text-primary" />
            <div>
              <h3 className="font-headline text-xl font-bold">Shingle Slayer</h3>
              <p className="text-muted-foreground text-sm">Ready for a challenge? Click to play!</p>
            </div>
          </CardHeader>
        </Card>
      </Link>
    </div>
  );

  const HunterRoofSweepGame = () => (
    <div className="mt-6">
      <Link href="/game/hunter-game" target="_blank" title="Play Roof Sweep!">
        <Card className="bg-muted hover:border-primary/50 transition-all cursor-pointer">
          <CardHeader className="flex-row items-center gap-4">
            <Gamepad2 className="h-10 w-10 text-primary" />
            <div>
              <h3 className="font-headline text-xl font-bold">Roof Sweep</h3>
              <p className="text-muted-foreground text-sm">Think you can clear the roof? Click to play!</p>
            </div>
          </CardHeader>
        </Card>
      </Link>
    </div>
  );

  return (
    <div>
      <div className="container mx-auto px-4 py-16">
          <Button asChild variant="ghost" className="mb-8">
              <Link href="/team">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Team
              </Link>
          </Button>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
              <Card className="bg-card">
                  <CardContent className="pt-6 flex flex-col items-center text-center">
                      <Avatar className="w-48 h-48 mx-auto mb-4 border-4 border-primary">
                          {profileImage ? (
                            <AvatarImage src={profileImage} alt={member.name} className="object-cover" />
                          ) : (
                            <AvatarImage src="https://placehold.co/192x192.png" alt={member.name} className="object-cover" />
                          )}
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <h1 className="font-headline text-4xl font-bold">{member.name}</h1>
                      <p className="text-primary font-semibold text-xl mt-1">{member.position}</p>
                       {isChris ? (
                            <Link href="/game/chris-game" target="_blank" title="Play Franchise Empire!">
                                <Badge variant="secondary" className="mt-4 flex items-center gap-2 text-base py-1 px-3 hover:bg-primary/20 transition-colors cursor-pointer">
                                    <Award className="h-4 w-4" />
                                    {member.category}
                                </Badge>
                            </Link>
                       ) : member.category === 'Regional Partner' && member.region ? (
                             <Badge variant="secondary" className="mt-4 flex items-center gap-2 text-base py-1 px-3">
                                <Globe className="h-4 w-4" />
                                {member.region} Partner (Launching {member.launchDate})
                            </Badge>
                        ) : null}
                      
                      <div className="mt-6 space-y-4 text-left w-full">
                           <div className="flex items-center gap-4">
                              <Mail className="h-5 w-5 text-muted-foreground" />
                              <a href={`mailto:${member.altEmail}`} className="text-foreground hover:text-primary transition-colors">
                                  {member.altEmail}
                              </a>
                          </div>
                          <div className="flex items-center gap-4">
                              <Phone className="h-5 w-5 text-muted-foreground" />
                              <a href={`tel:${member.phone}`} className="text-foreground hover:text-primary transition-colors">
                                  {member.phone}
                              </a>
                          </div>
                      </div>

                      <Button asChild size="lg" className="mt-8 w-full">
                          <Link href="/contact">Contact {member.name.split(' ')[0]}</Link>
                      </Button>
                      
                      {qrCodeDataUrl && (
                          <Dialog>
                              <DialogTrigger asChild>
                                   <Button variant="outline" className="mt-4 w-full">
                                      <QrCode className="mr-2 h-5 w-5"/>
                                      Save Contact (QR)
                                  </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-[425px]">
                                  <DialogHeader>
                                      <DialogTitle>Scan to Save Contact</DialogTitle>
                                      <DialogDescription>
                                          Open your phone's camera and point it at the QR code below to save {member.name}'s contact information.
                                      </DialogDescription>
                                  </DialogHeader>
                                  <div className="flex justify-center p-4">
                                      <Image src={qrCodeDataUrl} alt={`QR Code for ${member.name}`} width={256} height={256} />
                                  </div>
                              </DialogContent>
                          </Dialog>
                      )}

                  </CardContent>
              </Card>
          </div>
          <div className="md:col-span-2">
              <h2 className="font-headline text-3xl font-bold mb-4">About {member.name}</h2>
              <div className="prose prose-lg dark:prose-invert text-muted-foreground space-y-4">
                 {member.bio.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
                 {isSara && (
                     <p>
                      She is also the proud owner of the office mascot,{' '}
                      <Link href="/team/chipper" className="text-primary hover:underline">
                        Chipper the Goldendoodle
                      </Link>
                      .
                    </p>
                 )}
              </div>
              
              {isBrendon && <BrendonTruckGame />}
              {isHunter && <HunterRoofSweepGame />}
              {isRick && <RickSupplyGame />}
              {isGreg && <GregShingleGame />}
          </div>
        </div>
      </div>
      
      {memberReviews.length > 0 && (
        <section className="bg-muted -mx-4 mt-16 px-4 py-16">
            <div className="container mx-auto">
                <h2 className="font-headline text-3xl font-bold text-center mb-12">What Clients Say About {member.name.split(' ')[0]}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {memberReviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </div>
            </div>
        </section>
      )}

    </div>
  );
}
