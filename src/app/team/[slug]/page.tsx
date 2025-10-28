
'use client';

import { getTeamMemberBySlug } from '@/lib/team-data-client';
import { Phone, Mail, ArrowLeft, QrCode, Globe, Award } from 'lucide-react';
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
import { useEffect, useState, useRef } from 'react';
import { useParams, notFound } from 'next/navigation';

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


export default function TeamMemberPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const memberReviews = reviews.filter(r => r.teamMemberSlugs?.includes(slug));
  
  useEffect(() => {
    const memberData = getTeamMemberBySlug(slug);
    if (memberData) {
      setMember(memberData);
    }
    setLoading(false);
  }, [slug]);

  useEffect(() => {
    const generateAndDrawQrCode = async () => {
      // This effect runs only on the client, and only when the dialog is open and we have a member
      if (isQrDialogOpen && member?.phone && member?.altEmail && canvasRef.current && typeof window !== 'undefined') {
        try {
          const host = window.location.host;
          const protocol = window.location.protocol;
          const profileUrl = `${protocol}//${host}/team/${member.slug}`;
          const vCardData = await generateVCard(member.name, member.position, member.phone, member.altEmail, profileUrl);
          await QRCode.toCanvas(canvasRef.current, vCardData, {
            errorCorrectionLevel: 'H',
            width: 256,
            margin: 1,
          });
        } catch (err) {
          console.error('Failed to generate QR code:', err);
        }
      }
    };
    generateAndDrawQrCode();
  }, [isQrDialogOpen, member]);

  if (loading) {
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
    )
  }
  
  if (!member) {
    notFound();
  }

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
                          <AvatarImage src={member.profileImage} alt={member.name} className="object-cover w-full h-full" />
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <h1 className="font-headline text-4xl font-bold">{member.name}</h1>
                      <p className="text-primary font-semibold text-xl mt-1">{member.position}</p>
                       {member.category === 'Regional Partner' && member.region ? (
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
                                {member.altEmail && (
                                <div className="flex items-center gap-4">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                    <a href={`mailto:${member.altEmail}`} className="text-foreground hover:text-primary transition-colors break-all">
                                        {member.altEmail}
                                    </a>
                                </div>
                                )}
                                {member.phone && (
                                <div className="flex items-center gap-4">
                                    <Phone className="h-5 w-5 text-muted-foreground" />
                                    <a href={`tel:${member.phone}`} className="text-foreground hover:text-primary transition-colors">
                                        {member.phone}
                                    </a>
                                </div>
                                )}
                            </div>
                            <Button asChild size="lg" className="mt-8 w-full">
                                <Link href="/contact">Contact {member.name.split(' ')[0]}</Link>
                            </Button>
                        </>
                      )}
                      
                      {member.phone && member.altEmail && (
                          <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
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
                                      <canvas ref={canvasRef} />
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
