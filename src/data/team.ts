import ayomideImage from "@/assets/ayomide-agbaje.jpg";
import florenceImage from "@/assets/florence-kabeya.jpg";
import nadiaImage from "@/assets/nadia-gikundiro.jpg";

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  image: string;
  specialties: string[];
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "ayomide-agbaje",
    name: "Ayomide Agbaje",
    role: "Co-Founder & Chief Executive Officer",
    image: ayomideImage,
    specialties: ["Digital Health", "Machine Learning", "Health Research"],
    bio: "Ayomide leads HealthDrive. He began building it in December 2023, after a road accident in March 2020 left him waiting five hours at a hospital before anyone treated him. He wrote the published pilot study, presented it at the Primary Health Care Congress in Kenya, and pitched the Family Planning Navigator that won First Prize in Conakry.",
  },
  {
    slug: "florence-kabeya",
    name: "Florence Kabeya",
    role: "Co-Founder & Chief Technology Officer",
    image: florenceImage,
    specialties: ["Software Engineering", "Web Platform", "Data Protection"],
    bio: "Florence leads HealthDrive's web platform and serves as its Data Protection Officer. She studied Software Engineering at the African Leadership University in Kigali. She designs for low bandwidth and basic phones, and turns feedback from community health workers into product changes.",
  },
  {
    slug: "nadia-gikundiro",
    name: "Nadia Gikundiro",
    role: "Co-Founder & Chief Clinical Officer",
    image: nadiaImage,
    specialties: ["Clinical Protocols", "Physiotherapy", "Community Health"],
    bio: "Nadia leads HealthDrive's clinical protocols and the training for community health workers. She studies Physiotherapy at Amref International University in Kenya, where she also serves as International Students Representative.",
  },
];
