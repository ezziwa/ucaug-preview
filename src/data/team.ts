import type { ImageMetadata } from 'astro';
import evelyn from '../assets/photos/team/evelyn.jpg';
import lutaaya from '../assets/photos/team/lutaaya.jpg';
import racheal from '../assets/photos/team/racheal.jpg';
import nakalema from '../assets/photos/team/nakalema.jpg';
import winfred from '../assets/photos/team/winfred.jpg';
import emmanuel from '../assets/photos/team/emmanuel.jpg';
import elizabeth from '../assets/photos/team/elizabeth.jpg';

export const president = {
  name: 'Evelyn Connie Kharono',
  honorific: 'H.E. Mrs',
  role: 'President',
  term: '2026–2029',
  title: 'Marriage and Family Counsellor (EFT)',
  image: evelyn,
  alt: 'H.E. Mrs Evelyn Connie Kharono, President of the Uganda Counselling Association',
  quote:
    'This marks not just a change in leadership, but a renewed commitment to the values that have built our profession in Uganda: integrity, competence, and service to those who need us most.',
};

export type TeamMember = {
  name: string;
  role: string;
  title: string;
  image: ImageMetadata;
  alt: string;
};

export const team: TeamMember[] = [
  {
    name: 'Lutaaya Ashiraf',
    role: 'Vice President',
    title: 'Counselling Psychologist',
    image: lutaaya,
    alt: 'Mr. Lutaaya Ashiraf, Vice President of the Uganda Counselling Association',
  },
  {
    name: 'Racheal Nuwagaba, PhD',
    role: 'Treasurer',
    title: 'Lecturer and counselling psychologist',
    image: racheal,
    alt: 'Dr. Racheal Nuwagaba, Treasurer of the Uganda Counselling Association',
  },
  {
    name: 'Nakalema Faith, PhD',
    role: 'Board member, membership',
    title: 'Consultant, lecturer and psychologist',
    image: nakalema,
    alt: 'Dr. Nakalema Faith, board member in charge of membership',
  },
  {
    name: 'Winfred Biribonwa',
    role: 'Board member',
    title: 'Principal counselling psychologist: relationships, child and adolescent',
    image: winfred,
    alt: 'Winfred Biribonwa, board member of the Uganda Counselling Association',
  },
  {
    name: 'Emmanuel Freeman',
    role: 'Head of Public Relations',
    title: 'Youth and adolescent counsellor',
    image: emmanuel,
    alt: 'Emmanuel Freeman, Head of Public Relations at the Uganda Counselling Association',
  },
];

export const pastPresident = {
  name: 'Elizabeth Okello',
  role: 'Immediate Past President',
  title: 'Counselling Psychologist',
  image: elizabeth,
  alt: 'Elizabeth Okello, Immediate Past President of the Uganda Counselling Association',
};
