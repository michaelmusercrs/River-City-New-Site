
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThumbsUp, ChevronDown, ChevronUp, Quote } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { NominateGoatForm } from './NominateGoatForm';

// Placeholder data - we'll replace this with dynamic data later
const nominees = [
  {
    id: 1,
    name: 'Michael Jordan',
    team: 'U12 Net Reepers',
    reason: 'Scored the game-winning basket and showed incredible sportsmanship throughout the entire tournament.',
    image: '/uploads/placeholder-player-1.png',
    votes: 125,
    qanda: [
        { question: "Pineapples on pizza?", answer: "Absolutely not. It's a crime against pizza." },
        { question: "What makes a good teammate?", answer: "Someone who lifts you up when you're down and pushes you to be better every day." },
        { question: "What does integrity mean to you?", answer: "Doing the right thing, even when no one is watching. It's about being honest with yourself and others." }
    ]
  },
  {
    id: 2,
    name: 'Larry Bird',
    team: 'U14 Ballers',
    reason: 'Led the team in assists and was the first to arrive at practice and the last to leave.',
    image: '/uploads/placeholder-player-2.png',
    votes: 98,
     qanda: [
        { question: "Do you have a hidden talent?", answer: "I can juggle. It helps with hand-eye coordination!" },
        { question: "How do team sports affect character?", answer: "They teach you accountability. Your team depends on you, and that responsibility makes you a better person on and off the court." },
        { question: "What does integrity mean to you?", answer: "It means being reliable. Your word is your bond, and people should be able to count on you." }
    ]
  },
  {
    id: 3,
    name: 'Magic Johnson',
    team: 'U12 Net Reepers',
    reason: 'Volunteered to help a player on the opposing team who got injured during the game.',
    image: '/uploads/placeholder-player-3.png',
    votes: 110,
     qanda: [
        { question: "Pineapples on pizza?", answer: "Yes! Sweet and savory is a winning combination." },
        { question: "What makes a good teammate?", answer: "A great teammate is someone who communicates, stays positive, and celebrates everyone's success, not just their own." },
        { question: "What does integrity mean to you?", answer: "Integrity is about respecting the game, your coaches, your teammates, and your opponents. It's the foundation of sportsmanship." }
    ]
  },
  {
    id: 4,
    name: 'Kareem Abdul-Jabbar',
    team: 'U14 Ballers',
    reason: 'Maintained a perfect academic record while leading the team in points and rebounds.',
    image: '/uploads/placeholder-player-4.png',
    votes: 85,
     qanda: [
        { question: "Do you have a hidden talent?", answer: "I'm surprisingly good at chess. It's all about strategy, just like basketball." },
        { question: "How do team sports affect character?", answer: "They teach you how to handle both winning and losing with grace. That resilience is one of the most important lessons you can learn." },
        { question: "What does integrity mean to you?", answer: "It's about having strong moral principles and sticking to them, no matter how much pressure you're under. It defines who you are." }
    ]
  },
];

const NomineeCard = ({ nominee, onVote, hasVoted }: { nominee: typeof nominees[0], onVote: (id: number) => void, hasVoted: boolean }) => {
    return (
        <Card className="flex flex-col h-full bg-card/50 overflow-hidden transform transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
            <CardHeader className="flex-row items-start gap-4 p-4">
                <Avatar className="w-20 h-20 border-2 border-primary/50">
                    <AvatarImage src={nominee.image} alt={nominee.name} />
                    <AvatarFallback>{nominee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <CardTitle className="font-headline text-2xl">{nominee.name}</CardTitle>
                    <CardDescription>{nominee.team}</CardDescription>
                     <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                        <Quote className="inline-block h-4 w-4 -mt-1 mr-1 text-primary/50"/>
                        {nominee.reason}
                    </p>
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow space-y-4">
                 {nominee.qanda.map((item, index) => (
                    <div key={index}>
                        <p className="font-semibold text-sm text-primary">{item.question}</p>
                        <p className="text-sm text-muted-foreground">{item.answer}</p>
                    </div>
                ))}
            </CardContent>
            <div className="p-4 mt-auto">
                 <Button className="w-full font-bold" onClick={() => onVote(nominee.id)} disabled={hasVoted}>
                    <ThumbsUp className="mr-2 h-5 w-5" />
                    Vote for {nominee.name.split(' ')[0]} ({nominee.votes})
                </Button>
            </div>
        </Card>
    )
}

export default function GoatPage() {
  const [votedFor, setVotedFor] = useState<number | null>(null);

  const handleVote = (id: number) => {
    // In a real app, this would be a server action to prevent multiple votes
    // and would handle the "once per day" logic.
    // For now, we'll just disable voting after one click.
    setVotedFor(id);
    console.log(`Voted for nominee ${id}`);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Headline Voting Section */}
      <section className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Vote for the Goat of the Week
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          This week's challenge is live for 5 days. Cast your vote once per day to support your favorite player!
        </p>
      </section>

      {/* Voting Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {nominees.map(nominee => (
          <NomineeCard key={nominee.id} nominee={nominee} onVote={handleVote} hasVoted={votedFor !== null} />
        ))}
      </section>
      
      {/* Nomination Section */}
      <section className="max-w-3xl mx-auto">
         <Collapsible>
            <CollapsibleTrigger asChild>
                <div className="text-center">
                     <h2 className="font-headline text-3xl font-bold">Have a Player in Mind?</h2>
                    <Button variant="ghost" className="text-primary hover:text-primary/80 text-lg">
                        Nominate Someone for Next Week's Challenge
                        <ChevronDown className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
                <NominateGoatForm />
            </CollapsibleContent>
        </Collapsible>
      </section>
    </div>
  );
}
