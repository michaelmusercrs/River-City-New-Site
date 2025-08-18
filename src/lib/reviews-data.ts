
export interface Review {
  id: number;
  author: string;
  content: string;
  teamMemberSlugs?: string[]; // Optional: link reviews to team members
}

export const reviews: Review[] = [
  {
    "id": 1,
    "author": "Jimmy S",
    "content": "River City Roofing especially Brendon Muse took great care of our Lake House. From setting up the roofers to picking up leftover materials.",
    "teamMemberSlugs": [
      "brendon"
    ]
  },
  {
    "id": 4,
    "author": "J.D. S.",
    "content": "Excellent service… helped handle insurance claims… Kudos to Brendan and his entire Team. I highly recommend River City Roofing!",
    "teamMemberSlugs": [
      "brendon"
    ]
  },
  {
    "id": 101,
    "author": "Cynthia Marte",
    "content": "Working with Brendan on my total roof replacement was a breeze… got it 100% covered…",
    "teamMemberSlugs": [
      "brendon"
    ]
  },
  {
    "id": 107,
    "author": "Tom Hill",
    "content": "Came out the day and time agreed… excellent job on my shingle repair…",
    "teamMemberSlugs": [
      "brendon"
    ]
  },
  {
    "id": 108,
    "author": "Linda Prince",
    "content": "Very satisfied with the service… color selection came out exactly as I expected…",
    "teamMemberSlugs": [
      "brendon"
    ]
  },
  {
    "id": 5,
    "author": "Helen C.",
    "content": "Adam 'Rudy' Rudell contacted me… was honest… made me feel like I was in good hands… crew was respectful… spectacular job… cleanup…",
    "teamMemberSlugs": [
      "rudy"
    ]
  },
  {
    "id": 6,
    "author": "Justin W",
    "content": "I highly recommend River City Roofing. Adam Rudell was very detailed. He will walk you around… show you photos… blows all competition out of the water.",
    "teamMemberSlugs": [
      "rudy"
    ]
  },
  {
    "id": 102,
    "author": "Sam Mangham",
    "content": "Fantastic team… Rudy was exceptionally communicative and followed up…",
    "teamMemberSlugs": [
      "rudy"
    ]
  },
  {
    "id": 109,
    "author": "Carol Norris",
    "content": "Represented the company very well… very professional and knew his business…",
    "teamMemberSlugs": [
      "rudy"
    ]
  },
  {
    "id": 110,
    "author": "Nam Dang",
    "content": "Rudy was awesome to work with… super professional, responsive, and fast…",
    "teamMemberSlugs": [
      "rudy"
    ]
  },
  {
    "id": 7,
    "author": "Alison C.",
    "content": "...contact person Aaron Lussi. They were prompt, hard working and honest... Beautiful work and completed with a thorough clean up…",
    "teamMemberSlugs": [
      "aaron"
    ]
  },
  {
    "id": 103,
    "author": "WZL",
    "content": "Most professional & helpful contractor I’ve ever dealt with…",
    "teamMemberSlugs": [
      "aaron"
    ]
  },
  {
    "id": 104,
    "author": "Sarah Kirshtein",
    "content": "Made me feel like I was in good hands… roof crew respectful and efficient…",
    "teamMemberSlugs": [
      "aaron"
    ]
  },
  {
    "id": 3,
    "author": "stacie f.",
    "content": "Rick worked tirelessly to help get our roof replaced through our insurance company. Probably wouldn’t have happened without his help…",
    "teamMemberSlugs": [
      "rick"
    ]
  },
  {
    "id": 105,
    "author": "Sandy Fields",
    "content": "Worked with my insurance personally… job done in a day and a half…",
    "teamMemberSlugs": [
      "rick"
    ]
  },
  {
    "id": 106,
    "author": "Nickie Fry",
    "content": "Couldn’t be happier… Rick was outstanding…",
    "teamMemberSlugs": [
      "rick"
    ]
  },
  {
    "id": 111,
    "author": "Stephen Lee",
    "content": "Helped deal with the insurance company… coverage sorted out quickly…",
    "teamMemberSlugs": [
      "rick"
    ]
  },
  {
    "id": 2,
    "author": "Austin T",
    "content": "I’m going to tell you something!... this guy right here will bust his rump for you... helped me through a battle with an insurance agency… didn’t charge me one tiny coin for his efforts…",
    "teamMemberSlugs": []
  },
  {
    "id": 9,
    "author": "Hongfei Cheng",
    "content": "...they did an excellent job. The team was professional, knowledgeable, and completed the work in a timely manner. I am extremely satisfied...",
    "teamMemberSlugs": []
  }
];
