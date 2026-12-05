import type { ImageMetadata } from 'astro';
import { site } from './site';
import evelyn from '../assets/photos/team/evelyn.jpg';
import plan from '../assets/photos/panel.jpg';
import summit from '../assets/photos/conference.jpg';
import run from '../assets/photos/march.jpg';

export type NewsItem = {
  title: string;
  date: string;
  dateISO: string;
  tag: string;
  summary: string;
  href: string;
  image: ImageMetadata;
  alt: string;
};

export const news: NewsItem[] = [
  {
    title: 'UCA welcomes its 8th President, 2026–2029',
    date: '2 August 2026',
    dateISO: '2026-08-02',
    tag: 'Leadership',
    summary:
      'H.E. Mrs Evelyn Connie Kharono takes office with a renewed commitment to integrity, competence and service.',
    href: `${site.newsUrl}/uganda-counselling-association-proudly-welcomes-its-8th-president-2026-2029/`,
    image: evelyn,
    alt: 'H.E. Mrs Evelyn Connie Kharono, President of UCA',
  },
  {
    title: 'Strategic Plan 2026–2030 launched',
    date: '1 August 2026',
    dateISO: '2026-08-01',
    tag: 'Strategy',
    summary:
      'The plan approved by the AGM sets out the priorities, milestones and partnerships for the next five years.',
    href: `${site.newsUrl}/uganda-counselling-association-strategic-plan-2026-2030-launched/`,
    image: plan,
    alt: 'A panel discussion at a UCA event',
  },
  {
    title: '2nd National Counsellors’ Summit: standards, practice, excellence',
    date: '24 June 2026',
    dateISO: '2026-06-24',
    tag: 'Events',
    summary:
      'Practitioners from across Uganda met at Kyambogo University to examine what works — and what must change.',
    href: `${site.newsUrl}/2nd-national-counsellors-summit-2026/`,
    image: summit,
    alt: 'Delegates at a UCA national conference',
  },
  {
    title: 'World Mental Health Day and the National Mental Health Run',
    date: '11 October 2026',
    dateISO: '2026-10-11',
    tag: 'Public health',
    summary:
      'UCA joined the Ministry of Health and partners to run for mental health and to amplify lived experience.',
    href: `${site.newsUrl}/world-mental-health-day-celebrations-and-national-mental-health-run-2026/`,
    image: run,
    alt: 'UCA members taking part in a public awareness march',
  },
];
