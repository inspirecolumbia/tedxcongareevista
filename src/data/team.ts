// The organizing team, shown on both the 2026 and the Converge About pages.
import Shyam from "../assets/headshots/team/shyam.webp";
import Darssan from "../assets/headshots/team/darssan.webp";
import Luke from "../assets/headshots/team/luke.webp";
import Sai from "../assets/headshots/team/sai.webp";
import Simran from "../assets/headshots/team/simran.webp";
import Vaishali from "../assets/headshots/team/vaishali.webp";
import Mohin from "../assets/headshots/team/mohin.webp";
import Owen from "../assets/headshots/team/owen.webp";
import Amenah from "../assets/headshots/team/amenah.webp";
import Tyler from "../assets/headshots/team/tyler.webp";
import Tim from "../assets/headshots/team/tim.webp";
// A 600px copy, because the original is 2753px wide.
import TylerSmall from "../assets/converge/team-tyler.webp";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  smallPhotoUrl?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Shyam Ganesh Babu",
    role: "Lead Organizer",
    photoUrl: Shyam,
    bio: `Shyam Ganesh Babu is a graduate of the University of South Carolina pursuing a career in healthcare. A Columbia native, he takes pride in the incredible people and ideas emerging from the city.
He is the founder of MedElem, a program that delivers hands-on health education to underserved communities, and PhysiLink, a mentorship platform that connects pre-health students with physicians. Shyam’s work is driven by a passion for healthcare education, leadership, and service. He believes in innovation, impact, grassroots action, and breaking barriers.`,
  },
  {
    name: "Darssan Eswaramoorthi",
    role: "Executive Producer (Co-organizer)",
    photoUrl: Darssan,
    bio: `Darssan L. Eswaramoorthi is a graduate of the University of South Carolina with a B.S.E. Computer Engineering, with research spanning Hybrid AI and hardware cybersecurity. Passionate about creating opportunities for others, he leads initiatives that spotlight people’s strengths, from co-organizing TEDxCongaree Vista to founding and growing organizations that connect students with industry, service, and leadership experiences. His work bridges technology, community, and creativity, aiming to empower individuals to share ideas, develop skills, and make a lasting impact.`,
  },
  {
    name: "Luke Jannazzo",
    role: "Event Manager (Co-organizer)",
    photoUrl: Luke,
    bio: `Luke Jannazzo is a senior Computer Engineering student at the University of South Carolina, with professional experience spanning state government, startups, and small businesses. He currently serves as Event Manager for TEDxCongaree Vista, overseeing day-of logistics, ticketing, venue procurement, and catering. He also founded Inspire Columbia, the parent nonprofit organization of TEDxCongaree Vista.
He is an introductory physics teaching assistant, and serves as president of Kappa Theta Pi, an organization connecting nonprofits with students to provide technology consulting free of charge. He is passionate about the intersection of technology, business, finance, and world issues, and strives to have an impact on these areas.`,
  },
  {
    name: "Sai Varun Nallu",
    role: "Sponsorships & Budget Director",
    photoUrl: Sai,
    bio: `Sai Varun Nallu is a Pre-Medical student at the University of South Carolina Honors College and a Neuroscience major. He currently serves as the Sponsorships and Budget Director for TEDxCongaree Vista. Passionate about connecting vision with impact, Sai wants to help bring transformative ideas to life by ensuring the resources behind each TEDx talk match the power of its message.
He is highly involved both on campus, throughout the city of Columbia, and in the state of South Carolina. Sai is committed to building stronger, more informed communities. Through a combination of service, collaboration, and advocacy, he wants to create spaces where voices are amplified and change takes root.`,
  },
  {
    name: "Simran Tippabhatla",
    role: "Marketing Director",
    photoUrl: Simran,
    bio: `Simran Tippabhatla is a Biological Sciences graduate of the University of South Carolina pursuing a career in healthcare. She currently serves as the Marketing and Promotion Director of TEDxCongaree Vista.
On campus, she is a peer leader for the school’s University 101 program, and serves on multiple executive boards for both cultural and healthcare organizations. Passionate about rural healthcare disparities and healthcare education, she hopes to empower others to serve their communities.`,
  },
  {
    name: "Vaishali Allibada",
    role: "Curation Director",
    photoUrl: Vaishali,
    bio: `Vaishali Allibada is a Mechanical Engineering student at the University of South Carolina, with interests spanning engineering, biomedicine, clean energy and integrated systems modeling. A University Scholar and South Carolina STEM Signing Day Honoree, she is passionate about using engineering as a tool to solve complex challenges and create meaningful impact.
Driven by the intersection of innovation, service, and hands-on design, she engages in research and engineering organizations such as the American Society of Mechanical Engineers, where she collaborates on projects that connect technical knowledge with real-world applications. Her work bridges engineering, community, and impact, with the goal of developing solutions that improve lives and inspire others to engage with STEM.`,
  },
  {
    name: "Mohin Amin",
    role: "Sponsorships Manager",
    photoUrl: Mohin,
    bio: `Mohin Amin is a senior at the University of South Carolina Honors College, majoring in Cardiovascular Technology on the pre-med track. As a Sponsorships Manager for TEDxCongaree Vista, Mohin is passionate about building partnerships and securing resources that create a platform where every speaker’s voice can be heard and amplified. Through this work, he hopes to bring about meaningful change within the community and beyond.
He is actively involved in campus leadership through Delta Epsilon Psi Fraternity, Inc., Alpha Epsilon Delta, NMDP, the Indian Cultural Organization, and as an Ambassador for the College of Arts and Sciences. In addition to his leadership roles, he conducts undergraduate research in the Webb Lab, focusing on the effects of hypertension and vascular dysfunction on cardiovascular disease.`,
  },
  {
    name: "Tyler Zolkos",
    role: "Technical Producer",
    photoUrl: Tyler,
    smallPhotoUrl: TylerSmall,
    bio: `Tyler Zolkos is a senior at the University of South Carolina majoring in Computer Science with a concentration in Cybersecurity. With years of experience in event production, lighting design, and graphic design, he brings both technical knowledge and creative vision to live events and visual storytelling. Tyler is passionate about using his skills in to create experiences that bring people together in Columbia.`
  },
  {
    name: "Dr. Amenah Salman",
    role: "Mentorship Director",
    photoUrl: Amenah,
    bio: `Amenah Salman is a full-time English professor at Midlands Technical College. She holds a PhD in Linguistics from the University of South Carolina, where she taught a variety of Linguistics and English courses from 2021 to 2025. 
      Her research in sociophonetics and underrepresented languages focuses on dialects that reflect marginalized communities, because she believes diversity isn't just about who's in the room; it's about whose voices we amplify and whose stories we choose to prioritize. She joined the TEDxCongaree Vista curation panel and mentorship team to help drive positive change in her community and beyond.`,
  },
  {
    name: "Owen Coulam",
    role: "Curation Director Emeritus",
    photoUrl: Owen,
    bio: `Owen Coulam is a student at the University of South Carolina, where he is pursuing a career in the tech industry. He formerly served as the Curation Director for TEDxCongaree Vista. Passionate about technology and entrepreneurship, Owen is focused on creating space and support for changemakers who turn bold ideas into real-world impact.
On campus, he founded Kappa Theta Pi, a philanthropic organization that provides tech solutions to nonprofits, helping mission-driven groups expand their reach through innovation and collaboration. He believes changemakers are defined not by titles, but by the problems they choose to solve, and through this TEDx event, he hopes to elevate voices building smarter systems, reimagining industries, and driving meaningful change.`,
  },
  {
    name: "Timothy George",
    role: "Curation Assistant",
    photoUrl: Tim,
    bio: "Tim George is a student at the University of South Carolina pursuing a career in medicine. Passionate about building systems that expand access to care, he is a co-founder of Gamecock EMS, a student-led emergency medical service dedicated to improving response times to on-campus emergencies while providing certified EMTs at USC with opportunities for hands on experience. Furthermore, he is currently developing a peer support mental health hotline aimed at improving student well-being by allowing students in need to connect with peers for accessible, relatable support. Tim also works as an EMT in Columbia, where he serves the community by responding to medical emergencies across the city. His academic work spans multiple disciplines, including cardiovascular research at the Cardiovascular Translational Research Center, immunology research at the Georgia Cancer Center, and public health research exploring how temporal framing in nicotine warning labels influences perception among smokers. Tim served as a curation assistant for TEDxCongaree Vista 2026, where he helped review over 200 speaker applications and played a key role in shaping a final cohort of 16 speakers. His work is driven by a belief in thoughtful storytelling and community impact.",

  },
];
