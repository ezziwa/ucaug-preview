export const faqCategories = [
  { id: 'membership', label: 'Membership' },
  { id: 'finding', label: 'Finding a counsellor' },
  { id: 'standards', label: 'Standards and ethics' },
  { id: 'events', label: 'Training and events' },
];

export type Faq = {
  category: string;
  q: string;
  a: string;
};

export const faqs: Faq[] = [
  {
    category: 'membership',
    q: 'Who can join the Uganda Counselling Association?',
    a: 'Counsellors, psychologists and psychotherapists; para-counsellors; students enrolled in recognised counselling or psychology programmes; professionals in related disciplines who apply as affiliates; and organisations that use counselling in their work.',
  },
  {
    category: 'membership',
    q: 'How much does membership cost?',
    a: 'Annual fees range from UGX 50,000 for student counsellors to UGX 500,000 for institutional members. The full table of nine categories is on the services page.',
  },
  {
    category: 'membership',
    q: 'Which category should I apply for?',
    a: 'It depends on your highest qualification and whether you are practising or studying. If you are unsure, send us your qualification and a short note about your work, and we will point you to the right category.',
  },
  {
    category: 'membership',
    q: 'What documents do I need?',
    a: 'Academic transcripts and certificates are the foundation of most applications. Corporate and institutional applicants also provide proof of registration and their constitution or memorandum of association. Requirements are listed with each category.',
  },
  {
    category: 'membership',
    q: 'How do I apply?',
    a: 'Apply through the membership portal at register.ucaug.org. Upload your documents, choose your category and pay the annual fee. There is no manual download form. The membership team will contact you if anything is missing.',
  },
  {
    category: 'membership',
    q: 'Is membership annual?',
    a: 'Yes. Fees are annual, and members renew each year to stay on the register and keep their member benefits. Your UCA identity card is issued once your documents have been verified.',
  },
  {
    category: 'membership',
    q: 'What do members gain?',
    a: 'A unified voice for the profession, the Counsellors’ Code of Ethics, a national register, access to training and supervision, advocacy with government and industry, public visibility, and a community of colleagues across Uganda.',
  },
  {
    category: 'finding',
    q: 'How do I find a counsellor?',
    a: 'Start with our find-a-counsellor page. Tell us the kind of support you are looking for and your location, and we will help you connect with a UCA member. You can also ask any counsellor directly whether they are a UCA member and in which category.',
  },
  {
    category: 'finding',
    q: 'How do I verify a counsellor’s credentials?',
    a: 'Ask for the counsellor’s full name and UCA membership number, then contact us. We can confirm whether the person appears on our membership records and in which category. We do not endorse individual practitioners or guarantee the outcome of counselling.',
  },
  {
    category: 'finding',
    q: 'Is counselling confidential?',
    a: 'Confidentiality is a core ethical requirement for UCA members. There are limited legal and safety exceptions — for example, where there is a risk of serious harm — and a counsellor should explain these to you clearly at the start of your work together.',
  },
  {
    category: 'finding',
    q: 'Do you provide emergency support?',
    a: 'No. UCA is a professional association, not an emergency service. If you or someone else is in immediate danger, call 999 or go to the nearest hospital emergency department. Our find-a-counsellor service is for non-emergency enquiries.',
  },
  {
    category: 'finding',
    q: 'Do you offer counselling directly?',
    a: 'UCA is a professional body and does not run a walk-in clinic. Our find-a-counsellor service helps you connect with a member who can help, and our verification service helps you check credentials before you begin.',
  },
  {
    category: 'finding',
    q: 'What if I have a complaint about a counsellor?',
    a: 'Contact us in writing with the counsellor’s name and a clear account of what happened. Complaints about members are considered under the Counsellors’ Code of Ethics and our complaints process, which can recommend remedial steps and sanctions where necessary.',
  },
  {
    category: 'standards',
    q: 'What is the Counsellors’ Code of Ethics?',
    a: 'The Counsellors’ Code of Ethics (second edition, November 2020) sets the standard of conduct every UCA member practises by. It covers confidentiality, competence, boundaries, supervision and complaints, and it is the reference point for our disciplinary process.',
  },
  {
    category: 'standards',
    q: 'Does UCA license counsellors?',
    a: 'UCA maintains a national register of practising counsellors and sets practitioner standards. Statutory licensing is a government function; UCA advocates for a counselling law that would regulate the profession and protect the public.',
  },
  {
    category: 'standards',
    q: 'What is accreditation?',
    a: 'Accreditation is our review of counsellor education courses against UCA standards. Institutions submit their programmes for assessment, and approval signals that a course prepares graduates for professional practice.',
  },
  {
    category: 'events',
    q: 'What training do you offer?',
    a: 'Quarterly training fellowships and forums, plus the annual Students’ Symposium and the National Counsellors’ Summit. Members are notified by email and on the news page, and certificates of attendance are provided.',
  },
  {
    category: 'events',
    q: 'When is the Annual General Meeting?',
    a: 'The AGM is usually held in July. Registered members attend free of charge; the date, venue and papers are announced in advance through the news page and member communications.',
  },
  {
    category: 'events',
    q: 'How do I hear about events?',
    a: 'Check the events page and the news site, or follow @counsellingug on X. Members also receive event notices by email and through the membership portal.',
  },
];
