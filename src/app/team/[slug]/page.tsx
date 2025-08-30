
'use client';

import { getTeamMemberBySlug } from '@/lib/team-data-client';
import { Phone, Mail, ArrowLeft, QrCode, Globe, Award, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import type { TeamMember } from '@/lib/team-data-client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';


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


export default function TeamMemberPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [member, setMember] = useState<TeamMember | undefined>(undefined);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [memberReviews, setMemberReviews] = useState(reviews.filter(r => r.teamMemberSlugs?.includes(slug)));
  const [clickCount, setClickCount] = useState(0);
  const [showGame, setShowGame] = useState(false);
  
  useEffect(() => {
    const fetchMemberData = async () => {
      const memberData = getTeamMemberBySlug(slug);
      if (memberData) {
        setMember(memberData);

        const extensions = ['png', 'jpg', 'jpeg', 'webp'];
        let foundImage: string | null = null;
        for (const ext of extensions) {
            const imagePath = `/uploads/${memberData.slug}.${ext}`;
            try {
                const res = await fetch(imagePath, { method: 'HEAD' });
                if (res.ok) {
                    foundImage = imagePath;
                    break;
                }
            } catch (e) { /* ignore */ }
        }
        setProfileImage(foundImage);

        if (memberData.phone && memberData.altEmail) {
            const host = window.location.host;
            const protocol = window.location.protocol;
            const profileUrl = `${protocol}//${host}/team/${memberData.slug}`;
            const vCardData = await generateVCard(memberData.name, memberData.position, memberData.altEmail, profileUrl, profileUrl);
            const qrUrl = await generateQrCodeDataUrl(vCardData);
            setQrCodeDataUrl(qrUrl);
        }
      }
    };
    if (slug) {
        fetchMemberData();
    }
  }, [slug]);


  const handleNameClick = () => {
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    if (newClickCount >= 5) {
      setShowGame(true);
    }
  };
  
  if (!member) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Button asChild variant="ghost" className="mb-8">
            <Link href="/team">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Team
            </Link>
        </Button>
        <div>Loading profile...</div>
      </div>
    );
  }

  const GameComponent = () => (
     <div className="mt-6">
      <Link href={member.gameUrl!} target="_blank" title="Play a Game!">
        <Card className="bg-primary/10 border-primary/50 hover:bg-primary/20 transition-all cursor-pointer animate-in fade-in zoom-in-95">
            <CardHeader className="flex-row items-center gap-4">
                <Sparkles className="h-10 w-10 text-primary" />
                <div>
                    <h3 className="font-headline text-xl font-bold text-primary">Secret Unlocked!</h3>
                    <p className="text-muted-foreground text-sm">You found a secret game. Click here to play!</p>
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
                      <h1 className="font-headline text-4xl font-bold cursor-pointer" onClick={handleNameClick} title="What could happen?">{member.name}</h1>
                      <p className="text-primary font-semibold text-xl mt-1">{member.position}</p>
                       {member.gameUrl ? (
                             <Badge variant="secondary" className="mt-4 flex items-center gap-2 text-base py-1 px-3 hover:bg-primary/20 transition-colors cursor-pointer" onClick={handleNameClick}>
                                <Award className="h-4 w-4" />
                                {member.category}
                            </Badge>
                       ) : member.category === 'Regional Partner' && member.region ? (
                             <Badge variant="secondary" className="mt-4 flex items-center gap-2 text-base py-1 px-3">
                                <Globe className="h-4 w-4" />
                                {member.region} Partner (Launching {member.launchDate})
                            </Badge>
                        ) : member.category !== 'In Loving Memory' ? (
                            <Badge variant="secondary" className="mt-4 flex items-center gap-2 text-base py-1 px-3">
                                <Award className="h-4 w-4" />
                                {member.category}
                            </Badge>
                        ) : null}
                      
                     {member.category !== 'In Loving Memory' && (
                        <>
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
                        </>
                      )}
                      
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
                 {member.slug === 'sara-hill' && (
                     <p>
                      She is also the proud owner of the office mascot,{' '}
                      <Link href="/team/chipper" className="text-primary hover:underline">
                        Chipper the Goldendoodle
                      </Link>
                      .
                    </p>
                 )}
              </div>
              
              {showGame && member.gameUrl && <GameComponent />}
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
