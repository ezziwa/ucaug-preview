// One place for everything that changes: contact details, links, team.
export const site = {
  name: 'Uganda Counselling Association',
  short: 'UCA',
  tagline: 'Counsellors Listen',
  url: 'https://ucaug.org',
  // Change these two lines if the WordPress news site or the registration system move.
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
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=UHMG+Building+Martyrs+Crescent+Ntinda+Kampala',
  social: {
    // Add full URLs to show an icon link in the footer. Empty = hidden.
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
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: site.newsUrl, label: 'News', external: true },
  { href: '/contact/', label: 'Contact us' },
];

export const services = [
  { title: 'Advocacy', text: 'We speak with one voice for the counselling profession, to government, industry and the public.' },
  { title: 'Consultancy', text: 'Professional counselling expertise for organisations, institutions and programmes.' },
  { title: 'Training forums', text: 'Quarterly training fellowships and forums that keep members current in their practice.' },
  { title: 'Licensure', text: 'A national register of practising counsellors, held to a consistent set of practitioner standards.' },
  { title: 'Accreditation', text: 'We assess, review and approve counsellor education courses.' },
  { title: 'Supervision', text: 'Professional supervision that supports ethical, reflective practice.' },
  { title: 'Publication and research', text: 'The Counsellor magazine, the Counsellors’ Code of Ethics, and research on counselling in Uganda.' },
];

export const keyResultAreas = [
  'Membership growth and development',
  'Research and innovation',
  'Strategic alliances and partnerships',
  'Visibility, communication and public relations',
  'Governance and institutional sustainability',
  'Financial and operational sustainability',
];

export const benefits = [
  'A single, unified voice for the counselling industry',
  'A consistent Code of Ethics and set of practitioner standards for counsellors',
  'A national complaints tribunal',
  'Assessment, review and approval of counsellor education courses',
  'A national register of practising counsellors',
  'Lobbying on behalf of members to government and industry for the betterment of the profession',
  'Greater public awareness of the counselling profession and of reputable counsellors',
  'Employment opportunities for members wherever possible',
];

export const memberships = [
  { name: 'Doctorate in Psychology', fee: 200000, who: 'Members who have completed a recognised PhD in psychology.', docs: 'Academic transcripts and certificates, before the UCA identity card is issued.' },
  { name: 'Psychologist', fee: 150000, who: 'Members who have completed a recognised M.A./M.Sc. in psychology.', docs: 'Academic transcripts and certificates, before the UCA identity card is issued.' },
  { name: 'Counsellor', fee: 85000, who: 'Members with a degree or diploma in counselling from a recognised institution.', docs: 'Transcripts and certificates, before the UCA identity card is issued.' },
  { name: 'Para-counsellor', fee: 75000, who: 'Members trained to certificate level in counselling at a recognised institution.', docs: 'Certificates and transcripts.' },
  { name: 'Affiliate', fee: 70000, who: 'Members with a certificate, undergraduate or postgraduate qualification in a discipline related to counselling.', docs: 'Transcripts and certificates, before the UCA identity card is issued.' },
  { name: 'Student counsellor', fee: 50000, who: 'Counsellors in training, currently enrolled in a recognised diploma or degree programme in counselling.', docs: '' },
  { name: 'Student psychologist', fee: 100000, who: 'Psychologists in training, currently enrolled in a master’s programme in counselling or clinical psychology.', docs: '' },
  { name: 'Corporate', fee: 300000, who: 'Organisations and agencies that use counselling in their work.', docs: 'Proof of registration as a CBO, NGO, association, club or group, plus a partnership deed or memorandum of association.' },
  { name: 'Institutional', fee: 500000, who: 'Institutions that meet UCA standards in training counsellors at any academic level.', docs: '' },
];

export const president = {
  name: 'Evelyn Connie Kharono',
  honorific: 'H.E. Mrs',
  role: 'President',
  title: 'Marriage and Family Counsellor (EFT)',
};

// Roles below are taken from the previous website. Check them and edit here.
export const team = [
  { name: 'Racheal Nuwagaba, PhD', role: 'Treasurer', title: 'Lecturer and counselling psychologist' },
  { name: 'Nakalema Faith, PhD', role: 'Board member in charge of membership', title: 'Consultant, lecturer and psychologist' },
  { name: 'Winfred Biribonwa', role: 'Board member', title: 'Principal counselling psychologist: relationships, child and adolescent' },
  { name: 'Emmanuel Freeman', role: 'Head of public relations', title: 'Youth and adolescent counsellor' },
];
