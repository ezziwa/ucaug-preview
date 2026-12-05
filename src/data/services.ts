import type { ImageMetadata } from 'astro';
import advocacy from '../assets/photos/advocacy.jpg';
import consultancy from '../assets/photos/visitors.jpg';
import training from '../assets/photos/training-audience.jpg';
import licensure from '../assets/photos/agm.jpg';
import accreditation from '../assets/photos/conference.jpg';
import supervision from '../assets/photos/conversation.jpg';
import publication from '../assets/photos/brochure-a.jpg';

export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  outcomes: string[];
  image: ImageMetadata;
  alt: string;
};

export const services: Service[] = [
  {
    slug: 'advocacy',
    number: '01',
    title: 'Advocacy',
    short: 'We speak with one voice for the counselling profession — to government, industry and the public.',
    description:
      'UCA represents counsellors in policy conversations, campaigns for a legal framework for counselling, and works to raise public understanding of what qualified counselling is. When the profession speaks together, decision-makers listen.',
    outcomes: [
      'A unified voice in national policy',
      'Campaigns for a counselling bill',
      'Public awareness that builds trust',
    ],
    image: advocacy,
    alt: "UCA members with the Prime Minister of Uganda, Robinah Nabbanja",
  },
  {
    slug: 'consultancy',
    number: '02',
    title: 'Consultancy',
    short: 'Professional counselling expertise for organisations, institutions and programmes.',
    description:
      'We advise schools, employers, NGOs and government on setting up counselling services that are ethical, effective and suited to the people they serve. Our members bring practical experience from clinical, community and educational settings.',
    outcomes: [
      'Needs assessment and service design',
      'Policy and safeguarding review',
      'Programme evaluation and improvement',
    ],
    image: consultancy,
    alt: 'Counsellors meeting with visitors at a UCA event',
  },
  {
    slug: 'training',
    number: '03',
    title: 'Training forums',
    short: 'Quarterly training fellowships and forums that keep members current in their practice.',
    description:
      'Our training calendar brings practitioners together for practical, evidence-informed learning — from new therapeutic approaches to ethics, supervision and the realities of practising in Uganda.',
    outcomes: [
      'Quarterly continuing professional development',
      'Practical, peer-led learning',
      'Certificates of attendance',
    ],
    image: training,
    alt: 'Participants at a UCA training session',
  },
  {
    slug: 'licensure',
    number: '04',
    title: 'Licensure',
    short: 'A national register of practising counsellors, held to a consistent set of practitioner standards.',
    description:
      'UCA maintains a register of members who meet our qualification and conduct requirements, giving the public a way to check who they are working with. The register is central to our work to professionalise counselling in Uganda.',
    outcomes: [
      'A national register of practitioners',
      'Clear qualification and conduct standards',
      'A route for the public to verify a counsellor',
    ],
    image: licensure,
    alt: 'UCA leaders at the Annual General Meeting',
  },
  {
    slug: 'accreditation',
    number: '05',
    title: 'Accreditation',
    short: 'We assess, review and approve counsellor education courses.',
    description:
      'Training institutions submit their programmes for review against UCA standards, so that graduates enter practice with the right foundation. Accreditation protects students, employers and the public.',
    outcomes: [
      'Course review and approval',
      'Quality assurance for training institutions',
      'A stronger pipeline of qualified practitioners',
    ],
    image: accreditation,
    alt: 'Delegates at a UCA conference',
  },
  {
    slug: 'supervision',
    number: '06',
    title: 'Supervision',
    short: 'Professional supervision that supports ethical, reflective practice.',
    description:
      'Supervision gives counsellors a confidential space to reflect on their work, manage complexity and keep their practice safe and effective. It is a cornerstone of accountable professional life.',
    outcomes: [
      'Reflective, regular supervision',
      'Ethical oversight and support',
      'A buffer against burnout and isolation',
    ],
    image: supervision,
    alt: 'Two counsellors in conversation',
  },
  {
    slug: 'publication',
    number: '07',
    title: 'Publication and research',
    short: 'The Counsellor magazine, the Counsellors’ Code of Ethics, and research on counselling in Uganda.',
    description:
      'We publish practical guidance and research that informs practice, and we keep the profession’s ethical framework current. Our publications are written for practitioners, students and the organisations that employ them.',
    outcomes: [
      'The Counsellor magazine',
      'The Counsellors’ Code of Ethics',
      'Research and practice guidance',
    ],
    image: publication,
    alt: 'UCA brochure and publications',
  },
];
