
export interface Review {
  id: number;
  author: string;
  content: string;
  teamMemberSlugs?: string[]; // Optional: link reviews to team members
}

export const reviews: Review[] = [
  // Brendon Muse Reviews
  {
    id: 1,
    author: 'Jimmy S',
    content: 'River City Roofing especially Brendon Muse took great care of our Lake House. From setting up the roofers to picking up leftover materials.',
    teamMemberSlugs: ['brendon'],
  },
  {
    id: 2,
    author: 'J.D. S.',
    content: 'Excellent service… helped handle insurance claims… Kudos to Brendan and his entire Team. I highly recommend River City Roofing!',
    teamMemberSlugs: ['brendon'],
  },
   {
    id: 3,
    author: 'Cynthia Marte',
    content: 'Working with Brendon on my total roof replacement was a breeze. He worked with my State Farm agent to get it 100% covered, and I didn\'t pay a cent over my deductible. My new roof looks beautiful!',
    teamMemberSlugs: ['brendon'],
  },

  // Rudy (Adam Rudell) Reviews
  {
    id: 4,
    author: 'Helen C.',
    content: 'Adam \'Rudy\' Rudell contacted me… was honest… made me feel like I was in good hands… crew was respectful… spectacular job… cleanup…',
    teamMemberSlugs: ['rudy'],
  },
  {
    id: 5,
    author: 'Justin W',
    content: 'I highly recommend River City Roofing. Adam Rudell was very detailed. He will walk you around… show you photos… blows all competition out of the water.',
    teamMemberSlugs: ['rudy'],
  },
  {
    id: 6,
    author: 'Sam Mangham',
    content: 'Fantastic team did a great job on my roof. Worked with Rudy, who was exceptionally communicative and personally followed up on the job at each step.',
    teamMemberSlugs: ['rudy'],
  },

  // Aaron Lussi Reviews
  {
    id: 7,
    author: 'Alison C.',
    content: '...contact person Aaron Lussi. They were prompt, hard working and honest... Beautiful work and completed with a thorough clean up…',
    teamMemberSlugs: ['aaron'],
  },
   {
    id: 8,
    author: 'WZL',
    content: 'Extremely happy with our choice to go with RCR for our roof replacement. From the initial inspection & estimate, Aaron L. was the most professional & helpful contractor I have ever dealt with.',
    teamMemberSlugs: ['aaron'],
  },
  {
    id: 9,
    author: 'Sarah Kirshtein',
    content: 'She gave me Aaron\'s name and he made me feel like I was in good hands. He was responsive and made sure the roof crew was respectful and efficient. The new roof looks amazing!',
    teamMemberSlugs: ['aaron'],
  },


  // Rick Geahr Reviews
  {
    id: 10,
    author: 'stacie f.',
    content: 'Rick worked tirelessly to help get our roof replaced through our insurance company. Probably wouldn’t have happened without his help…',
    teamMemberSlugs: ['rick'],
  },
  {
    id: 11,
    author: 'Sandy Fields',
    content: 'Rick Geahr did a wonderful job for me. He worked with my insurance personally and made sure they saw the damage to my roof. He got the job, got it done in a day and a half and everything worked out just as it should have.',
    teamMemberSlugs: ['rick'],
  },
   {
    id: 12,
    author: 'Nickie Fry',
    content: 'I can\'t say enough about how happy we are. Richard Geahr was our sales representative. He was extremely professional, understanding, patient, and respectful.',
    teamMemberSlugs: ['rick'],
  },

  // Hunter Rivers Reviews
  {
    id: 13,
    author: 'Terry Moore',
    content: 'Hunter Rivers helped my husband and I with all aspects of replacing our roof. He was exceptional in his knowledge and was always willing to help us understand everything we needed to know about the process.',
    teamMemberSlugs: ['hunter'],
  },
  {
    id: 14,
    author: 'Chris Humphries',
    content: 'River City Roofing has always been easy to work with. Hunter really knows his stuff! They don’t try to sell you things that you don’t actually need!',
    teamMemberSlugs: ['hunter'],
  },

  // Chris Muse Reviews
  {
    id: 15,
    author: 'Brandy McBee',
    content: 'Highly recommend River City Roofing Solutions! My roof was damaged in a storm and Chris made the process super easy, by taking care of everything from dealing with the adjuster, handling things with the insurance company, and making sure the job was done perfectly.',
    teamMemberSlugs: ['chris-muse'],
  },

  // Michael Muse Reviews
  {
    id: 16,
    author: 'Rebekah Brunton',
    content: 'This company has integrity and good communication. I recently had my roof replaced with new decking. Michael Muse had excellent communication skills with helping me with my insurance carrier.',
    teamMemberSlugs: ['michael-muse'],
  },
  
  // Greg Muse Reviews
  {
    id: 17,
    author: 'Robyn Griffin',
    content: 'From start to finish Greg Muse made this process simple and fast! Very detailed on the process and answered all my questions and concerns. During roof install he was very attentive making sure everything went smooth.',
    teamMemberSlugs: ['greg'],
  },

  // General Reviews
  {
    id: 18,
    author: 'Austin T',
    content: 'I’m going to tell you something!... this guy right here will bust his rump for you... helped me through a battle with an insurance agency… didn’t charge me one tiny coin for his efforts…',
  },
  {
    id: 19,
    author: 'Hongfei Cheng',
    content: '...they did an excellent job. The team was professional, knowledgeable, and completed the work in a timely manner. I am extremely satisfied...',
  },
  {
    id: 20,
    author: 'Dark Bear',
    content: '...experience was okay, with decent pricing and good customer service… quality of work could have been better.',
  },
  {
    id: 21,
    author: 'Ashley G.',
    content: 'We cannot express how much we DO NOT recommend… had our entire roof replaced… leak and buckling issues… nobody showed up... do not stand by their work.',
  },
];
