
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
    author: 'Cynthia Marte',
    content: 'Working with Brendon on my total roof replacement was a breeze. He worked with my State Farm agent to get it 100% covered, and I didn\'t pay a cent over my deductible. My new roof looks beautiful!',
    teamMemberSlugs: ['brendon'],
  },
  {
    id: 2,
    author: 'Tom Hill',
    content: 'Brendon Muse came out the day and time that was agreed to and did an excellent job on my shingle repair job. I highly recommend River City!',
    teamMemberSlugs: ['brendon'],
  },
  {
    id: 3,
    author: 'Jerry Wilhelm',
    content: 'Brendon Muse did the initial inspection and identified storm damage. He then became my representative in dealing with my insurance company. He supervised all aspects of roof replacement from beginning to end.',
    teamMemberSlugs: ['brendon'],
  },
  {
    id: 4,
    author: 'Laverne Gilbert',
    content: 'Mr Brendon Muse took very good care of providing me with information, pleasant and did a great job I want to thank him.',
    teamMemberSlugs: ['brendon'],
  },
    {
    id: 5,
    author: 'linda prince',
    content: 'I was very satisfied with the service provided. During the installation River City did an excellent job at protecting my property, plants, and garden. Afterwards the clean up was great. Thank you Brendon Muse!',
    teamMemberSlugs: ['brendon'],
  },

  // Rudy (Adam Rudell) Reviews
  {
    id: 6,
    author: 'Sam Mangham',
    content: 'Fantastic team did a great job on my roof. Worked with Rudy, who was exceptionally communicative and personally followed up on the job at each step. Helping deal with insurance was also a big plus!',
    teamMemberSlugs: ['rudy'],
  },
  {
    id: 7,
    author: 'Carol Norris',
    content: 'Adam Rudell (Rudy) represented the company very well for a new roof on my mom’s home. He was very professional and knew his business. The roofing crew worked hard and were diligent about cleaning up.',
    teamMemberSlugs: ['rudy'],
  },
  {
    id: 8,
    author: 'Nam Dang',
    content: 'Rudy with River City Roof was awesome to work with. Super professional, responsive, and got the job done fast. The roof looks great and the whole process was smooth from start to finish.',
    teamMemberSlugs: ['rudy'],
  },
    {
    id: 9,
    author: 'jon pittman',
    content: 'River City Roofing helped me out tremendously. Adam "Rudy" Rudell was honest and explained everything in detail to reassure any doubts we had. Highly recommend River City Roofing for any Roofing needs.',
    teamMemberSlugs: ['rudy'],
  },
  {
    id: 10,
    author: 'Chris Gilliland',
    content: 'Rudy and the rest of the team at River City Roofing were a tremendous help in getting my home repaired after storm damage. They not only replaced the roof, they also inspected the rafters for additional damage.',
    teamMemberSlugs: ['rudy'],
  },

  // Aaron Lussi Reviews
  {
    id: 11,
    author: 'Alison Crosby',
    content: 'I am so glad we chose River City Roofing to replace our roof. Our contact person was Aaron Lussi. He was always professional, prompt, helpful and honest. Aaron is a delight to work with.',
    teamMemberSlugs: ['aaron'],
  },
  {
    id: 12,
    author: 'WZL',
    content: 'Extremely happy with our choice to go with RCR for our roof replacement. From the initial inspection & estimate, Aaron L. was the most professional & helpful contractor I have ever dealt with.',
    teamMemberSlugs: ['aaron'],
  },
  {
    id: 13,
    author: 'Misti Easter',
    content: 'Aaron Lussi inspected my roof when I was concerned about a possible leak. He was very thorough and explained in detail what the issue was. He was friendly, professional & honest.',
    teamMemberSlugs: ['aaron'],
  },

  // Rick Geahr Reviews
  {
    id: 14,
    author: 'Sandy Fields',
    content: 'Rick Geahr did a wonderful job for me. He worked with my insurance personally and made sure they saw the damage to my roof. He got the job, got it done in a day and a half and everything worked out just as it should have.',
    teamMemberSlugs: ['rick'],
  },
  {
    id: 15,
    author: 'Nickie Fry',
    content: 'I can\'t say enough about how happy we are. Richard Geahr was our sales representative. He was extremely professional, understanding, patient, and respectful.',
    teamMemberSlugs: ['rick'],
  },

  // Hunter Rivers Reviews
  {
    id: 16,
    author: 'Terry Moore',
    content: 'Hunter Rivers helped my husband and I with all aspects of replacing our roof. He was exceptional in his knowledge and was always willing to help us understand everything we needed to know about the process.',
    teamMemberSlugs: ['hunter'],
  },
  {
    id: 17,
    author: 'Chris Humphries',
    content: 'River City Roofing has always been easy to work with. Hunter really knows his stuff! They don’t try to sell you things that you don’t actually need!',
    teamMemberSlugs: ['hunter'],
  },

    // Greg Muse Reviews
  {
    id: 18,
    author: 'Robyn Griffin',
    content: 'From start to finish Greg Muse made this process simple and fast! Very detailed on the process and answered all my questions and concerns. During roof install he was very attentive making sure everything went smooth.',
    teamMemberSlugs: ['greg'],
  },
  
  // Chris Muse Reviews
  {
    id: 19,
    author: 'Brandy McBee',
    content: 'Highly recommend River City Roofing Solutions! My roof was damaged in a storm and Chris made the process super easy, by taking care of everything from dealing with the adjuster, handling things with the insurance company, and making sure the job was done perfectly.',
    teamMemberSlugs: ['chris-muse'],
  },

  // Michael Muse Reviews
  {
    id: 20,
    author: 'Rebekah Brunton',
    content: 'This company has integrity and good communication. I recently had my roof replaced with new decking. Michael Muse had excellent communication skills with helping me with my insurance carrier.',
    teamMemberSlugs: ['michael-muse'],
  },

  // General Reviews
  {
    id: 21,
    author: 'Kristin Eaton',
    content: 'I couldn’t be more satisfied with the results of River City Roofing Solutions. From the very beginning, their team was professional, responsive, and knowledgeable. The initial consultation was thorough.',
  },
  {
    id: 22,
    author: 'Tech-Tonic',
    content: 'Handle everything from consulting with you and dealing with Adjusters and handling depreciation & the insurance process as a whole - extremely knowledgeable. Great work. Couldn\'t recommend a company more highly.',
  },
  {
    id: 23,
    author: 'James Boudreaux',
    content: 'RCRS is a veteran owned and operated small business that provided me with outstanding service and went above and beyond.',
  },
  {
    id: 24,
    author: 'Karen McTaggart',
    content: 'The initial drone inspection to installation and cleanup was a breeze.',
  },
  {
    id: 25,
    author: 'Aleah Hyman-Faulkner',
    content: 'As a person of color, he treated my husband and I like he valued our business.',
  },
  {
    id: 26,
    author: 'J.D. Stephens',
    content: 'Excellent service. River City came recommended, and they did not disappoint, when replacing our roof, after a recent hailstorm. This company has trained their personnel very well.',
  },
];
