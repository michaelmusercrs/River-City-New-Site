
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
  return teamMembers.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamMemberPage({ params }: { params: { slug:string } }) {
  const member = getTeamMemberBySlug(params.slug);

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


  const isSara = member.slug === 'sara-hill';
  const isBrendon = member.slug === 'brendon';
  const isHunter = member.slug === 'hunter';
  const isTia = member.slug === 'tia';
  const isAaronB = member.slug === 'aaron-b';
  const isAaron = member.slug === 'aaron';
  const isJohn = member.slug === 'john';
  const isRudy = member.slug === 'rudy';
  const isRick = member.slug === 'rick';
  const isChris = member.slug === 'chris-muse';
  const isMichael = member.slug === 'michael-muse';
  const isGreg = member.slug === 'greg';
  const isBart = member.slug === 'bart';
  const isDestin = member.slug === 'destin';
  const isTae = member.slug === 'tae';

  const BrendonTruckGame = () => (
    <div className="mt-6">
      <Link href="/game/brendon-game" target="_blank" title="Play a Game!">
        <Image
          src="https://placehold.co/400x250.png"
          alt="Brendon's black Dodge Ram"
          width={400}
          height={250}
          className="rounded-lg shadow-lg object-cover w-full h-full cursor-pointer hover:scale-105 transition-transform"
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
                {isSara ? (
                  <>
                    <p>
                      As the dedicated {member.position} at River City Roofing Solutions, {member.name} brings a wealth of experience and a passion for excellence to every project. With a strong commitment to customer satisfaction, {member.name.split(' ')[0]} plays a vital role in upholding our company's standards for quality and integrity.
                    </p>
                    <p>
                      When not focused on delivering top-tier roofing solutions, {member.name.split(' ')[0]} enjoys watching Alabama football and Braves baseball. She is also the proud owner of the office mascot,{' '}
                      <Link href="/team/chipper" className="text-primary hover:underline">
                        Chipper the Goldendoodle
                      </Link>
                      . This connection to the community reinforces our company's identity as a trusted, local business.
                    </p>
                  </>
                ) : isChris ? (
                  <>
                    <p>
                      Chris is a dedicated family man with a son, Brendon (who is also on the team), and two daughters, Katie Bell and Elizabeth. He has a long and deep history in construction, having worked every role from framing to roofing. His hands-on experience includes installing roofs, leading crews, sales, and project management.
                    </p>
                    <p>
                      This comprehensive background gives him a unique understanding of the entire roofing process. Having personally handled thousands of insurance claims, he's an expert at navigating the system to ensure homeowners get the coverage they deserve. His favorite shingle is the IKO Royal Estate in Shadow Slate, a choice that reflects his eye for quality and durability.
                    </p>
                    <p>
                      Outside of work, Chris is an avid golfer and enjoys watching Alabama football on Saturdays and cheering on the Atlanta Braves. He is very involved in youth basketball, coaching and managing the very successful "River City Net Reepers" girls youth squad. Above all, he enjoys helping homeowners and takes great pride in watching the River City team grow and succeed.
                    </p>
                  </>
                ) : isMichael ? (
                   <>
                    <p>
                      Michael is a proud family man with two sons, Michael Jr. and Boston, and two wonderful grandkids, Skis and Wrenly. He was actively involved in his sons' lives growing up, coaching their football teams when they were young.
                    </p>
                    <p>
                      Like his brother Chris, Michael has a deep and comprehensive background in the roofing industry. He has mastered every step of the process, from hands-on installation to sales and project management. His favorite shingle is the IKO Nordic in Granite Black, a testament to his appreciation for top-tier durability and style.
                    </p>
                    <p>
                      Having helped thousands of homeowners replace their roofs, Michael finds immense satisfaction in seeing the River City team assist homeowners with their needs. He is passionate about helping his team continuously improve and deliver the best possible service.
                    </p>
                  </>
                ) : isBrendon ? (
                  <>
                    <p>
                      As the son of owner Chris Muse, Brendon is proud to be the 3rd generation in the family business. He brings a deep-rooted passion for quality craftsmanship and customer service to his role as a Sales Inspector.
                    </p>
                    <p>
                      When he's not on a roof, Brendon is a devoted husband to his beautiful wife, A'Lena Muse, and a passionate fan of Alabama football. He takes pride in upholding the family legacy of trust and excellence that River City Roofing Solutions is known for.
                    </p>
                    <p>
                      Don't be surprised when he pulls up to your property in his signature black Dodge Ram 2500 Cummins dually – a truck as reliable and hard-working as he is.
                    </p>
                     <BrendonTruckGame />
                  </>
                ) : isHunter ? (
                  <>
                    <p>
                      A true cornerstone of River City Roofing Solutions, Hunter has been an indispensable part of our journey since day one. His unwavering dedication and deep-seated knowledge of the roofing industry have been instrumental in shaping our company's commitment to quality and customer satisfaction. As one of our original team members, Hunter embodies the spirit and work ethic that our reputation is built upon.
                    </p>
                    <p>
                      As a Sales Inspector, Hunter is known for his meticulous and honest assessments. He believes in empowering homeowners with clear, straightforward information, ensuring they can make confident decisions about their property. His goal isn't just to make a sale, but to build lasting relationships based on trust and transparency.
                    </p>
                    <p>
                      Outside of work, Hunter is a devoted family man, happily married to Mary Rivers. Together, they are raising their wonderful child and their beloved dog, Bandit. He cherishes his off-time, enjoying well-deserved moments with his family. When you schedule an inspection, you can expect Hunter to arrive at your property in his tan Chevy Silverado Z71, ready to provide the expert, friendly service he's known for.
                    </p>
                    <HunterRoofSweepGame />
                  </>
                ) : isTia ? (
                  <>
                      <p>
                          Tia brings a vibrant and positive energy to our team. She is a supermom to her adventurous 7-year-old, Mathias, and her resilient three-legged cat, Tipsy. Her family is a powerhouse of love and inspiration that shines through in her work.
                      </p>
                      <p>
                          When asked what makes River City Roofing Solutions special, Tia says, "It's the family vibe. Half of us might be family by blood, but here, it feels like we're all family." This sentiment is at the core of our company culture. Her preferred roofing material is the IKO Dynasty in the Pacific Rim color, a choice as stylish and dependable as she is.
                      </p>
                      <p>
                          Outside the office, Tia's greatest treasure is quality time with Mathias, whether they're exploring the wonders of nature or expressing their creativity with arts and crafts, especially painting. As an avid nature watcher and a die-hard Georgia Bulldogs fan, her enthusiasm is truly contagious.
                      </p>
                  </>
                ) : isAaronB ? (
                  <>
                    <p>
                      Aaron is a proud father of two amazing kids, Jr. and Araiana. He brings a vibrant, team-oriented energy to his work, fueled by his passion for sports—he's a die-hard Alabama Roll Tide fan, a loyal supporter of the Braves, and roots for the Steelers in the NFL.
                    </p>
                    <p>
                      His shingle of choice is the IKO Dynasty in Driftshake. When asked why he loves working at River City, Aaron says, "I’m able to be myself and have the support not just from co-workers or a team, but from a family." This reflects the close-knit, supportive culture we cherish.
                    </p>
                    <p>
                      Outside of work, Aaron still enjoys playing basketball when he can and has a passion for coaching. He's always up for trying new food spots and isn't afraid to order steak for breakfast. His authenticity and joyful personality are a fantastic addition to the RCRS family.
                    </p>
                  </>
                ) : isAaron ? (
                  <>
                    <p>
                      Aaron is a dedicated family man, married to his beautiful wife, Hannah, with whom he shares three wonderful children and three beloved dogs. His work as a Sales Inspector often rewards him with breathtaking views from rooftops across the region—a perk he enjoys almost as much as meeting friendly dogs on the job. His preferred shingle is the IKO Dynasty in the striking color Biscayne.
                    </p>
                    <p>
                      His background is as impressive as his work ethic. Aaron proudly served in the Marines for 8 years, completing four tours in Afghanistan and Iraq. This experience instilled a deep sense of discipline and commitment that he brings to every inspection. Before joining us, he honed his expertise as an insurance adjuster for five years, giving him an invaluable perspective on the claims process.
                    </p>
                    <p>
                      An avid traveler who has visited 18 countries, Aaron’s leadership extends beyond his role at RCRS. He also serves as the President of his BNI chapter, demonstrating his commitment to professional growth and community networking. We are proud to have his experience, dedication, and positive energy on our team.
                    </p>
                  </>
                ) : isJohn ? (
                  <>
                    <p>
                      As our invaluable Project Manager, John brings a fantastic attitude, dedication, and a commitment to quality to every job site. He is a cornerstone of our operations, ensuring that projects run smoothly and efficiently.
                    </p>
                    <p>
                      John's favorite part of the job is interacting with everyone involved, from our skilled crew to our valued customers, ensuring clear communication and a positive experience for all. His shingle of choice is the IKO Dynasty in Glacier—a testament to his eye for quality.
                    </p>
                    <p>
                      A former Auburn Tiger, John is as comfortable in the great outdoors as he is on a roof. When he's not in the woods or on a roof, you might find him enjoying a good game of cards. We're incredibly lucky to have John's leadership and positive energy on the River City team.
                    </p>
                  </>
                ) : isRudy ? (
                  <>
                    <p>
                      Adam brings a unique blend of expertise and passion to his role. His favorite part of the job is empowering homeowners by educating them on roofing products, navigating insurance claims, and clarifying the entire installation process. He is a dedicated customer advocate, ensuring every project runs smoothly from start to finish.
                    </p>
                    <p>
                      With a degree in music, Adam's creativity and discipline shine through in his work. He played guitar professionally in Nashville for five years before he settled in Decatur, where he is a proud and active member of the North Alabama community. His favorite shingles are the IKO Dynasty in Biscayne.
                    </p>
                    <p>
                      At home, he's a devoted cat dad to Trinket. We're thrilled to have Adam's diverse background and commitment to excellence as part of the River City Roofing Solutions family.
                    </p>
                  </>
                ) : isRick ? (
                  <>
                     <p>
                      As a dedicated {member.position} at River City Roofing Solutions, Rick brings a wealth of experience and a passion for excellence to every project. He's known for working tirelessly to help customers navigate the insurance claims process to ensure they get the coverage they deserve.
                    </p>
                    <p>
                       With his keen eye for detail and commitment to quality, Rick plays a vital role in upholding our company's standards for integrity. He's not just a sales inspector; he's a supply chain guru, ensuring our projects have the right materials at the right time.
                    </p>
                    <RickSupplyGame />
                  </>
                ) : isGreg ? (
                  <>
                    <p>
                      As a Sales Inspector, Greg is one of the friendly faces you'll meet when you schedule a free inspection. He brings a positive attitude and a keen eye for detail to every property he visits. He's passionate about helping homeowners find the best solutions for their roofing needs, whether it's a minor repair or a full replacement.
                    </p>
                    <p>
                      His favorite shingle is the IKO Dynasty in a stunning Pacific Rim color, a testament to his great taste. Greg loves the family atmosphere at River City Roofing Solutions, where everyone supports each other to provide the best service possible.
                    </p>
                    <p>
                      In his free time, Greg is a true competitor. He's an avid golfer and a skilled "Shingle Slayer." Think you have what it takes to beat his high score?
                    </p>
                    <GregShingleGame />
                  </>
                ) : isBart ? (
                  <>
                    <p>
                      As a key part of our team, Bart masterfully helps homeowners navigate the complexities of insurance claims, ensuring they receive the support they deserve. His favorite shingle is the stylish and durable IKO Dynasty in Granite Black.
                    </p>
                    <p>
                      For Bart, the best part of working at RCRS is the family atmosphere. This sense of community extends to his own family—he loves spending time with his wife Carolyn, their son Andrew, and their adorable dog, Yoshi.
                    </p>
                    <p>
                      When he's not on the job, Bart is a passionate Alabama Football fan (Roll Tide!), an avid hiker, and a dedicated father who enjoys watching his son play sports. His hard work and a positive attitude make him an invaluable asset to the River City family.
                    </p>
                  </>
                ) : isDestin ? (
                  <>
                    <p>
                      Destin is a proud mom to her two wonderful children, Paisley and Memphis, who are the light of her life. Her favorite shingles are the stylish and durable IKO Nordic in Granite Black.
                    </p>
                    <p>
                      What Destin loves most about RCRS is the incredible work family she's a part of. She looks forward to connecting with her team and meeting new people every day.
                    </p>
                    <p>
                      Outside of work, Destin is a coffee enthusiast with a passion for all genres of music. She believes in spreading positivity wherever she goes, and her dedicated and cheerful presence is a great asset to our team.
                    </p>
                  </>
                ) : isTae ? (
                  <>
                    <p>
                      Tae brings a remarkable spirit of hard work and dedication to the River City Roofing team. He is a driven individual, passionate about his work, and committed to getting every job done right.
                    </p>
                    <p>
                      His approach is built on honesty and transparency, ensuring fairness in all his interactions. His shingle of choice is the IKO Dynasty in the color Biscayne. For Tae, the best part of RCRS is the team itself, saying, "Everyone here feels like family... we always get the job done together."
                    </p>
                    <p>
                      Happily married to his wife, Keyerra, Tae also loves to give back to the community by coaching and training kids in basketball. In his downtime, he enjoys traveling. We are incredibly fortunate to have Tae's passion and team spirit in our family.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      As a dedicated {member.position} at River City Roofing Solutions, {member.name} brings a wealth of experience and a passion for excellence to every project. With a strong commitment to customer satisfaction, {member.name.split(' ')[0]} plays a vital role in upholding our company's standards for quality and integrity.
                    </p>
                    <p>
                      [Placeholder for more detailed bio: Discuss {member.name}'s background, specific expertise, years in the industry, and personal approach to their work. You could mention a key achievement or what they enjoy most about working with clients.]
                    </p>
                    <p>
                      When not focused on delivering top-tier roofing solutions, {member.name.split(' ')[0]} enjoys [Placeholder for a personal interest or hobby, e.g., "spending time with family," "fishing on the Tennessee River," or "volunteering in the local community."] This connection to the community reinforces our company's identity as a trusted, local business.
                    </p>
                  </>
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
