
export interface TeamMember {
  slug: string;
  name: string;
  category: 'Leadership' | 'Regional Partner' | 'Office' | 'Production';
  position: string;
  phone: string;
  email: string;
  altEmail: string;
  displayOrder: number;
  bio: string;
  region?: string;
  launchDate?: string;
}

export const teamCategories = ['Leadership', 'Regional Partner', 'Office', 'Production'] as const;

export const teamPositions: Record<typeof teamCategories[number], string[]> = {
    Leadership: ['Owner'],
    'Regional Partner': ['Founding Partner'],
    Office: ['Office Manager', 'Admin', 'Operations', 'Customer Service', 'Marketing Director'],
    Production: ['Production Manager', 'Sales Inspector', 'Quality Control', 'Insurance Specialist']
};


export const teamMembers: TeamMember[] = [
  {
    "slug": "chris-muse",
    "name": "Chris Muse",
    "category": "Leadership",
    "position": "Owner",
    "phone": "256-648-1224",
    "email": "chrismuse@RiverCityRoofingSolutions.com",
    "altEmail": "chrismuse@rcrsal.com",
    "displayOrder": 1,
    "bio": "Chris is a dedicated family man with a son, Brendon (who is also on the team), and two daughters, Katie Bell and Elizabeth. He has a long and deep history in construction, having worked every role from framing to roofing. His hands-on experience includes installing roofs, leading crews, sales, and project management. This comprehensive background gives him a unique understanding of the entire roofing process. Having personally handled thousands of insurance claims, he's an expert at navigating the system to ensure homeowners get the coverage they deserve. His favorite shingle is the IKO Royal Estate in Shadow Slate, a choice that reflects his eye for quality and durability. Outside of work, Chris is an avid golfer and enjoys watching Alabama football on Saturdays and cheering on the Atlanta Braves. He is very involved in youth basketball, coaching and managing the very successful \"River City Net Reepers\" girls youth squad. Above all, he enjoys helping homeowners and takes great pride in watching the River City team grow and succeed."
  },
  {
    "slug": "michael-muse",
    "name": "Michael Muse",
    "category": "Leadership",
    "position": "Owner",
    "phone": "256-221-4290",
    "email": "michaelmuse@rcrsal.com",
    "altEmail": "michaelmuse@rcrsal.com",
    "displayOrder": 2,
    "bio": "Michael, much like his brother Chris, brings extensive experience to the roofing industry. He has worked in every aspect of the business, from hands-on installation to developing effective sales and marketing strategies. His preferred shingle is the IKO Nordic in Granite Black, a choice reflecting his appreciation for superior durability and hail resistance. Having assisted thousands of homeowners with roof replacements, Michael derives great satisfaction from seeing the River City team consistently meet and exceed customer expectations. He is passionate about empowering his team to continuously improve and deliver exceptional service. A dedicated family man, Michael has two sons, Michael Jr. and Boston, and two grandchildren, Skis and Wrenly. He enjoyed coaching his sons' football teams when they were younger."
  },
  {
    "slug": "hunter",
    "name": "Hunter",
    "category": "Regional Partner",
    "position": "Founding Partner",
    "phone": "256-221-0548",
    "email": "hunter@RiverCityRoofingSolutions.com",
    "altEmail": "hunter@rcrsal.com",
    "displayOrder": 3,
    "region": "Birmingham",
    "launchDate": "Q4 2025",
    "bio": "A true cornerstone of River City Roofing Solutions, Hunter has been an indispensable part of our journey since day one. His unwavering dedication and deep-seated knowledge of the roofing industry have been instrumental in shaping our company's commitment to quality and customer satisfaction. As one of our original team members, Hunter embodies the spirit and work ethic that our reputation is built upon. As a Sales Inspector, Hunter is known for his meticulous and honest assessments. He believes in empowering homeowners with clear, straightforward information, ensuring they can make confident decisions about their property. His goal isn't just to make a sale, but to build lasting relationships based on trust and transparency. Outside of work, Hunter is a devoted family man, happily married to Mary Rivers. Together, they are raising their wonderful child and their beloved dog, Bandit. He cherishes his off-time, enjoying well-deserved moments with his family. When you schedule an inspection, you can expect Hunter to arrive at your property in his tan Chevy Silverado Z71, ready to provide the expert, friendly service he's known for."
  },
  {
    "slug": "aaron",
    "name": "Aaron",
    "category": "Regional Partner",
    "position": "Founding Partner",
    "phone": "256-656-7856",
    "email": "aaron@RiverCityRoofingSolutions.com",
    "altEmail": "aaron@rcrsal.com",
    "displayOrder": 4,
    "region": "Nashville",
    "launchDate": "2026",
    "bio": "Aaron is a dedicated family man, married to his beautiful wife, Hannah, with whom he shares three wonderful children and three beloved dogs. His work as a Sales Inspector often rewards him with breathtaking views from rooftops across the region—a perk he enjoys almost as much as meeting friendly dogs on the job. His preferred shingle is the IKO Dynasty in the striking color Biscayne. His background is as impressive as his work ethic. Aaron proudly served in the Marines for 8 years, completing four tours in Afghanistan and Iraq. This experience instilled a deep sense of discipline and commitment that he brings to every inspection. Before joining us, he honed his expertise as an insurance adjuster for five years, giving him an invaluable perspective on the claims process. An avid traveler who has visited 18 countries, Aaron’s leadership extends beyond his role at RCRS. He also serves as the President of his BNI chapter, demonstrating his commitment to professional growth and community networking. We are proud to have his experience, dedication, and positive energy on our team."
  },
  {
    "slug": "sara-hill",
    "name": "Sara Hill",
    "category": "Office",
    "position": "Office Manager",
    "phone": "256-810-3594",
    "email": "sara@RiverCityRoofingSolutions.com",
    "altEmail": "sara@rcrsal.com",
    "displayOrder": 5,
    "bio": "As the dedicated Office Manager at River City Roofing Solutions, Sara brings a wealth of experience and a passion for excellence to every project. With a strong commitment to customer satisfaction, she plays a vital role in upholding our company's standards for quality and integrity. When not focused on delivering top-tier roofing solutions, Sara enjoys watching Alabama football and Braves baseball. She is also the proud owner of the office mascot, Chipper the Goldendoodle. This connection to the community reinforces our company's identity as a trusted, local business."
  },
  {
    "slug": "destin",
    "name": "Destin",
    "category": "Office",
    "position": "Admin",
    "phone": "256-905-7738",
    "email": "destin@RiverCityRoofingSolutions.com",
    "altEmail": "destin@rcrsal.com",
    "displayOrder": 6,
    "bio": "Destin is a proud mom to her two wonderful children, Paisley and Memphis, who are the light of her life. Her favorite shingles are the stylish and durable IKO Nordic in Granite Black. What Destin loves most about RCRS is the incredible work family she's a part of. She looks forward to connecting with her team and meeting new people every day. Outside of work, Destin is a coffee enthusiast with a passion for all genres of music. She believes in spreading positivity wherever she goes, and her dedicated and cheerful presence is a great asset to our team."
  },
  {
    "slug": "tia",
    "name": "Tia",
    "category": "Office",
    "position": "Admin",
    "phone": "256-394-8396",
    "email": "tia@RiverCityRoofingSolutions.com",
    "altEmail": "tia@rcrsal.com",
    "displayOrder": 7,
    "bio": "Tia brings a vibrant and positive energy to our team. She is a supermom to her adventurous 7-year-old, Mathias, and her resilient three-legged cat, Tipsy. Her family is a powerhouse of love and inspiration that shines through in her work. When asked what makes River City Roofing Solutions special, Tia says, \"It's the family vibe. Half of us might be family by blood, but here, it feels like we're all family.\" This sentiment is at the core of our company culture. Her preferred roofing material is the IKO Dynasty in the Pacific Rim color, a choice as stylish and dependable as she is. Outside the office, Tia's greatest treasure is quality time with Mathias, whether they're exploring the wonders of nature or expressing their creativity with arts and crafts, especially painting. As an avid nature watcher and a die-hard Georgia Bulldogs fan, her enthusiasm is truly contagious."
  },
  {
    "slug": "john",
    "name": "John",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-654-0875",
    "email": "john@RiverCityRoofingSolutions.com",
    "altEmail": "john@rcrsal.com",
    "displayOrder": 8,
    "bio": "As our invaluable Project Manager, John brings a fantastic attitude, dedication, and a commitment to quality to every job site. He is a cornerstone of our operations, ensuring that projects run smoothly and efficiently. John's favorite part of the job is interacting with everyone involved, from our skilled crew to our valued customers, ensuring clear communication and a positive experience for all. His shingle of choice is the IKO Dynasty in Glacier—a testament to his eye for quality. A former Auburn Tiger, John is as comfortable in the great outdoors as he is on a roof. When he's not in the woods or on a roof, you might find him enjoying a good game of cards. We're incredibly lucky to have John's leadership and positive energy on the River City team."
  },
  {
    "slug": "bart",
    "name": "Bart",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-654-0747",
    "email": "bart@RiverCityRoofingSolutions.com",
    "altEmail": "bart@rcrsal.com",
    "displayOrder": 9,
    "bio": "As a key part of our team, Bart masterfully helps homeowners navigate the complexities of insurance claims, ensuring they receive the support they deserve. His favorite shingle is the stylish and durable IKO Dynasty in Granite Black. For Bart, the best part of working at RCRS is the family atmosphere. This sense of community extends to his own family—he loves spending time with his wife Carolyn, their son Andrew, and their adorable dog, Yoshi. When he's not on the job, Bart is a passionate Alabama Football fan (Roll Tide!), an avid hiker, and a dedicated father who enjoys watching his son play sports. His hard work and a positive attitude make him an invaluable asset to the River City family."
  },
  {
    "slug": "tae",
    "name": "Tae",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-200-3467",
    "email": "tae@RiverCityRoofingSolutions.com",
    "altEmail": "tae@rcrsal.com",
    "displayOrder": 10,
    "bio": "Tae brings a remarkable spirit of hard work and dedication to the River City Roofing team. He is a driven individual, passionate about his work, and committed to getting every job done right. His approach is built on honesty and transparency, ensuring fairness in all his interactions. His shingle of choice is the IKO Dynasty in the color Biscayne. For Tae, the best part of RCRS is the team itself, saying, \"Everyone here feels like family... we always get the job done together.\" Happily married to his wife, Keyerra, Tae also loves to give back to the community by coaching and training kids in basketball. In his downtime, he enjoys traveling. We are incredibly fortunate to have Tae's passion and team spirit in our family."
  },
  {
    "slug": "rick",
    "name": "Rick",
    "category": "Production",
    "position": "Quality Control",
    "phone": "256-701-7376",
    "email": "rick@rcrsal.com",
    "altEmail": "rick@rcrsal.com",
    "displayOrder": 11,
    "bio": "As a dedicated Quality Control specialist at River City Roofing Solutions, Rick brings a wealth of experience and a passion for excellence to every project. He's known for working tirelessly to help customers navigate the insurance claims process to ensure they get the coverage they deserve. With his keen eye for detail and commitment to quality, Rick plays a vital role in upholding our company's standards for integrity. He's not just a quality inspector; he's a supply chain guru, ensuring our projects have the right materials at the right time."
  },
  {
    "slug": "rudy",
    "name": "Rudy",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0102",
    "email": "adam@rcrsal.com",
    "altEmail": "adam@rcrsal.com",
    "displayOrder": 12,
    "bio": "Adam brings a unique blend of expertise and passion to his role. His favorite part of the job is empowering homeowners by educating them on roofing products, navigating insurance claims, and clarifying the entire installation process. He is a dedicated customer advocate, ensuring every project runs smoothly from start to finish. With a degree in music, Adam's creativity and discipline shine through in his work. He played guitar professionally in Nashville for five years before he settled in Decatur, where he is a proud and active member of the North Alabama community. His favorite shingles are the IKO Dynasty in Biscayne. At home, he's a devoted cat dad to Trinket. We're thrilled to have Adam's diverse background and commitment to excellence as part of the River City Roofing Solutions family."
  },
  {
    "slug": "aaron-b",
    "name": "Aaron B",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0101",
    "email": "aaron.b@RiverCityRoofingSolutions.com",
    "altEmail": "aaron.b@rcrsal.com",
    "displayOrder": 13,
    "bio": "Aaron is a proud father of two amazing kids, Jr. and Araiana. He brings a vibrant, team-oriented energy to his work, fueled by his passion for sports—he's a die-hard Alabama Roll Tide fan, a loyal supporter of the Braves, and roots for the Steelers in the NFL. His shingle of choice is the IKO Dynasty in Driftshake. When asked why he loves working at River City, Aaron says, \"I’m able to be myself and have the support not just from co-workers or a team, but from a family.\" This reflects the close-knit, supportive culture we cherish. Outside of work, Aaron still enjoys playing basketball when he can and has a passion for coaching. He's always up for trying new food spots and isn't afraid to order steak for breakfast. His authenticity and joyful personality are a fantastic addition to the RCRS family."
  },
  {
    "slug": "brendon",
    "name": "Brendon",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-616-6174",
    "email": "brendon@rcrsal.com",
    "altEmail": "brendon@rcrsal.com",
    "displayOrder": 14,
    "bio": "As the son of owner Chris Muse, Brendon is proud to be the 3rd generation in the family business. He brings a deep-rooted passion for quality craftsmanship and customer service to his role as a Sales Inspector. When he's not on a roof, Brendon is a devoted husband to his beautiful wife, A'Lena Muse, and a passionate fan of Alabama football. He takes pride in upholding the family legacy of trust and excellence that River City Roofing Solutions is known for. Don't be surprised when he pulls up to your property in his signature black Dodge Ram 2500 Cummins dually – a truck as-reliable-and-hard-working-as-he-is."
  },
  {
    "slug": "greg",
    "name": "Greg",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-221-1809",
    "email": "greg@RiverCityRoofingSolutions.com",
    "altEmail": "greg@rcrsal.com",
    "displayOrder": 15,
    "bio": "As a Sales Inspector, Greg is one of the friendly faces you'll meet when you schedule a free inspection. He brings a positive attitude and a keen eye for detail to every property he visits. He's passionate about helping homeowners find the best solutions for their roofing needs, whether it's a minor repair or a full replacement. His favorite shingle is the IKO Dynasty in a stunning Pacific Rim color, a testament to his great taste. Greg loves the family atmosphere at River City Roofing Solutions, where everyone supports each other to provide the best service possible. In his free time, Greg is a true competitor. He's an avid golfer and a skilled \"Shingle Slayer.\""
  },
  {
    "slug": "travis",
    "name": "Travis",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0103",
    "email": "travis@rcrsal.com",
    "altEmail": "travis@rcrsal.com",
    "displayOrder": 16,
    "bio": "As a dedicated Sales Inspector at River City Roofing Solutions, Travis brings a wealth of experience and a passion for excellence to every project. With a strong commitment to customer satisfaction, he plays a vital role in upholding our company's standards for quality and integrity. When not focused on delivering top-tier roofing solutions, Travis enjoys spending time with family, fishing on the Tennessee River, and volunteering in the local community. This connection to the community reinforces our company's identity as a trusted, local business."
  },
  {
    "slug": "boston",
    "name": "Boston",
    "category": "Office",
    "position": "Marketing Director",
    "phone": "256-555-0104",
    "email": "boston@rcrsal.com",
    "altEmail": "boston@rcrsal.com",
    "displayOrder": 17,
    "bio": "He is a 3rd generation in the roofing business. He is a member of the Limestone Leaders BNI networking group. He enjoys networking and meeting new people to tell them about the quality work of River City Roofing Solutions. He has 2 dogs Stitch (because he knocked him down when rescuing him from the animal shelter) and Juniper. He enjoys fishing and offroading."
  }
];


export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}

// Legacy role mapping for backward compatibility if needed elsewhere
export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector', 'Quality Control', 'Regional Partner'];
