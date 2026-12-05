import type { ImageMetadata } from 'astro';
import { site } from './site';
import symposium from '../assets/photos/symposium-stage.jpg';
import summit from '../assets/photos/conference.jpg';
import agm from '../assets/photos/agm.jpg';
import launch from '../assets/photos/panel.jpg';
import run from '../assets/photos/march.jpg';
import training from '../assets/photos/training-audience.jpg';

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  dateShort: string;
  dateISO: string;
  location: string;
  summary: string;
  image: ImageMetadata;
  alt: string;
  tag: string;
  href?: string;
};

export const events: EventItem[] = [
  {
    slug: 'students-symposium-2026',
    title: '4th UCA Students’ Symposium',
    date: '9 April 2026',
    dateShort: '09 Apr',
    dateISO: '2026-04-09',
    location: 'University of Kisubi',
    summary:
      'A national gathering of counselling and psychology students, with presenters, practitioners and a shared look at the future of the profession.',
    image: symposium,
    alt: 'A speaker addressing a UCA students’ symposium',
    tag: 'Symposium',
    href: `${site.newsUrl}/4th-uca-students-symposium/`,
  },
  {
    slug: 'national-summit-2026',
    title: '2nd National Counsellors’ Summit',
    date: '24–26 June 2026',
    dateShort: '24–26 Jun',
    dateISO: '2026-06-24',
    location: 'Kyambogo University',
    summary:
      'Three days on the theme “Shaping the Future of Counselling in Uganda: Standards, Practice and Excellence”, with evidence-based practice at the centre.',
    image: summit,
    alt: 'Delegates at a UCA national conference',
    tag: 'Summit',
    href: `${site.newsUrl}/2nd-national-counsellors-summit-2026/`,
  },
  {
    slug: 'agm-2026',
    title: 'Annual General Meeting',
    date: '31 July 2026',
    dateShort: '31 Jul',
    dateISO: '2026-07-31',
    location: 'Kyambogo University, CTF 105',
    summary:
      'Members met to review the year, debate resolutions and elect the board that will lead the association into 2029.',
    image: agm,
    alt: 'UCA members at an Annual General Meeting',
    tag: 'AGM',
    href: `${site.newsUrl}/uca-agm-and-new-board-members-voting/`,
  },
  {
    slug: 'strategic-plan-2026',
    title: 'Strategic Plan 2026–2030 launched',
    date: '1 August 2026',
    dateShort: '01 Aug',
    dateISO: '2026-08-01',
    location: 'Kampala',
    summary:
      'The outgoing and incoming presidents unveiled the plan approved by the AGM — a five-year framework for strengthening counselling across Uganda.',
    image: launch,
    alt: 'A panel discussion at a UCA event',
    tag: 'Milestone',
    href: `${site.newsUrl}/uganda-counselling-association-strategic-plan-2026-2030-launched/`,
  },
  {
    slug: 'world-mental-health-day-2026',
    title: 'World Mental Health Day and National Mental Health Run',
    date: '11 October 2026',
    dateShort: '11 Oct',
    dateISO: '2026-10-11',
    location: 'Makerere University Business School',
    summary:
      'UCA joined the Ministry of Health and partners for the national run and World Mental Health Day celebrations under the theme “Lived Experiences Heard: Real Voices, Real Change”.',
    image: run,
    alt: 'UCA members taking part in a public awareness march',
    tag: 'Public event',
    href: `${site.newsUrl}/world-mental-health-day-celebrations-and-national-mental-health-run-2026/`,
  },
  {
    slug: 'training-fellowships',
    title: 'Quarterly training fellowships',
    date: 'Throughout the year',
    dateShort: 'Quarterly',
    dateISO: '2026-02-01',
    location: 'Kampala and regional hubs',
    summary:
      'Members meet every quarter for practical continuing professional development, peer learning and supervision-focused sessions.',
    image: training,
    alt: 'Participants at a UCA training fellowship',
    tag: 'Training',
  },
];

export const upcoming = [
  {
    title: 'Annual General Meeting 2027',
    detail: 'Date and venue to be announced. Registered members attend free of charge.',
    icon: 'calendar',
  },
  {
    title: 'Quarterly training fellowships',
    detail: 'The 2027 training calendar will be shared with members by email and on the news page.',
    icon: 'book',
  },
  {
    title: 'Students’ Symposium 2027',
    detail: 'Details of the next symposium will be announced on the news page.',
    icon: 'graduation',
  },
];

export const annualRhythm = [
  { month: 'Quarterly', label: 'Training fellowship', note: 'Continuing professional development' },
  { month: 'April', label: 'Students’ Symposium', note: 'Students, presenters and practitioners' },
  { month: 'June', label: 'National Counsellors’ Summit', note: 'The profession’s national convening' },
  { month: 'July', label: 'Annual General Meeting', note: 'Resolutions, reports and elections' },
  { month: 'October', label: 'World Mental Health Day', note: 'Public awareness and the national run' },
  { month: 'Ongoing', label: 'Member forums', note: 'Peer learning across the year' },
];
