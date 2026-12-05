// Everything that changes lives here: contact details, links, navigation, numbers.
export const site = {
  name: 'Uganda Counselling Association',
  short: 'UCA',
  tagline: 'Counsellors Listen',
  url: 'https://ucaug.org',
  // The membership app and the WordPress news site are kept separate.
  newsUrl: 'https://news.ucaug.org',
  registerUrl: 'https://register.ucaug.org',
  email: 'counsellingassn@gmail.com',
  phones: [
    { label: '+256 751 263 433', href: 'tel:+256751263433' },
    { label: '+256 392 831 139', href: 'tel:+256392831139' },
  ],
  whatsapp: 'https://wa.me/256751263433',
  address: ["Martyrs' Crescent, Ntinda", 'Off Nakawa–Ntinda Road', 'UHMG Building, 2nd Floor, F-10'],
  poBox: 'P.O. Box 6782, Kampala, Uganda',
  hours: [
    ['Monday to Friday', '8:00 AM – 5:00 PM'],
    ['Saturday and Sunday', 'Closed'],
  ],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=UHMG+Building+Martyrs+Crescent+Ntinda+Kampala',
  social: {
    twitter: 'https://twitter.com/counsellingug',
    facebook: '',
    youtube: '',
  },
  payment: {
    bank: 'Standard Chartered Bank, Speke Road',
    account: '0102012882200',
    accountTitle: 'Uganda Counselling Association',
    momo: '+256 751 263 433',
  },
  founded: 2002,
  stats: [
    {
      value: 24,
      suffix: '',
      label: 'Years of professional leadership',
      note: 'Founded in March 2002',
    },
    {
      value: 4000,
      suffix: '+',
      label: 'Members across Uganda',
      note: 'Practitioners, students and affiliates',
    },
    {
      value: 400,
      suffix: '+',
      label: 'Registered counsellors',
      note: 'Held to UCA standards',
    },
    {
      value: 50,
      suffix: '+',
      label: 'Corporate and institutional members',
      note: 'Universities, NGOs, practices and government',
    },
  ],
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/events/', label: 'Events' },
  { href: site.newsUrl, label: 'News', external: true },
  { href: '/contact/', label: 'Contact' },
];

export const utilityNav = [
  { href: '/find-a-counsellor/', label: 'Find a counsellor' },
  { href: '/faq/', label: 'FAQ' },
  { href: site.newsUrl, label: 'News', external: true },
];

export const publicNav = [
  { href: '/find-a-counsellor/', label: 'Find a counsellor' },
  { href: '/find-a-counsellor/#verify', label: 'Verify a counsellor' },
  { href: '/faq/', label: 'Questions and answers' },
];

export const values = [
  {
    name: 'Professionalism',
    text: 'We hold ourselves and our members to clear standards of training, practice and conduct.',
    icon: 'award',
  },
  {
    name: 'Integrity',
    text: 'We act honestly, and we put the public interest before convenience.',
    icon: 'shield',
  },
  {
    name: 'Confidentiality',
    text: 'We protect the trust that makes counselling possible.',
    icon: 'lock',
  },
  {
    name: 'Respect for diversity',
    text: 'We honour the different identities, languages and experiences of the people we serve.',
    icon: 'globe',
  },
  {
    name: 'Accountability',
    text: 'We answer to our members, to the public and to the law.',
    icon: 'scale',
  },
  {
    name: 'Collaboration',
    text: 'We work with government, institutions and communities to widen access to care.',
    icon: 'users',
  },
];

export const focusAreas = [
  'Membership growth and development',
  'Research and innovation',
  'Strategic alliances and partnerships',
  'Visibility, communication and public relations',
  'Governance and institutional sustainability',
  'Financial and operational sustainability',
];

export const membershipBenefits = [
  'A single, unified voice for the counselling industry',
  'A consistent Code of Ethics and set of practitioner standards',
  'A national complaints tribunal',
  'Assessment, review and approval of counsellor education courses',
  'A national register of practising counsellors',
  'Lobbying on behalf of members to government and industry',
  'Greater public awareness of the profession and of reputable counsellors',
  'Employment opportunities for members wherever possible',
];

export type MembershipCategory = {
  name: string;
  fee: number;
  group: 'professional' | 'student' | 'organisation';
  who: string;
  docs: string;
};

export const memberships: MembershipCategory[] = [
  {
    name: 'Doctorate in Psychology',
    fee: 200000,
    group: 'professional',
    who: 'Members who have completed a recognised PhD in psychology.',
    docs: 'Academic transcripts and certificates, before the UCA identity card is issued.',
  },
  {
    name: 'Psychologist',
    fee: 150000,
    group: 'professional',
    who: 'Members who have completed a recognised M.A./M.Sc. in psychology.',
    docs: 'Academic transcripts and certificates, before the UCA identity card is issued.',
  },
  {
    name: 'Counsellor',
    fee: 85000,
    group: 'professional',
    who: 'Members with a degree or diploma in counselling from a recognised institution.',
    docs: 'Transcripts and certificates, before the UCA identity card is issued.',
  },
  {
    name: 'Para-counsellor',
    fee: 75000,
    group: 'professional',
    who: 'Members trained to certificate level in counselling at a recognised institution.',
    docs: 'Certificates and transcripts.',
  },
  {
    name: 'Affiliate',
    fee: 70000,
    group: 'professional',
    who: 'Members with a certificate, undergraduate or postgraduate qualification in a discipline related to counselling.',
    docs: 'Transcripts and certificates, before the UCA identity card is issued.',
  },
  {
    name: 'Student counsellor',
    fee: 50000,
    group: 'student',
    who: 'Counsellors in training, currently enrolled in a recognised diploma or degree programme in counselling.',
    docs: 'Evidence of current enrolment may be requested.',
  },
  {
    name: 'Student psychologist',
    fee: 100000,
    group: 'student',
    who: 'Psychologists in training, currently enrolled in a master’s programme in counselling or clinical psychology.',
    docs: 'Evidence of current enrolment may be requested.',
  },
  {
    name: 'Corporate',
    fee: 300000,
    group: 'organisation',
    who: 'Organisations and agencies that use counselling in their work.',
    docs: 'Proof of registration as a CBO, NGO, association, club or group, plus a partnership deed or memorandum of association.',
  },
  {
    name: 'Institutional',
    fee: 500000,
    group: 'organisation',
    who: 'Institutions that meet UCA standards in training counsellors at any academic level.',
    docs: 'Institutional registration and programme details may be requested.',
  },
];
