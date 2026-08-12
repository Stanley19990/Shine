import { ContentPage } from '@/components/content-page'

export default function OurWorkPage() {
  return <ContentPage eyebrow="Our work" title={<>Work that meets<br /><em>the moment.</em></>} intro="SHINE supports community-rooted work where people, ideas, and investment can combine into practical progress." sections={[
    {
      id: 'portfolio',
      title: <>Community-rooted <em>portfolio.</em></>,
      copy: 'Our portfolio brings together projects at different stages: early ideas, growing initiatives, and partnerships ready for deeper support.',
      items: ['Community-led programmes', 'Education and capability building', 'Local enterprise and opportunity'],
      ctaLabel: 'See partnership routes',
      ctaHref: '/partner#partnership-models',
    },
    {
      id: 'featured',
      title: <>Ideas with <em>staying power.</em></>,
      copy: 'The strongest work is rarely loud at the beginning. We look for projects with local trust, clear purpose, and the patience to learn as they grow.',
      items: ['Early-stage support', 'Practical operating help', 'Long-term capital alignment'],
      ctaLabel: 'Read field stories',
      ctaHref: '/stories#field-notes',
    },
    {
      id: 'accountability',
      title: <>Progress people<br /><em>can see.</em></>,
      copy: 'As SHINE grows, this page will hold the work, evidence, and lessons behind each partnership so supporters can understand what changed and why.',
      items: ['Project updates', 'Impact notes', 'Partner learning'],
      ctaLabel: 'Follow updates',
      ctaHref: '/news#updates',
    },
  ]} cta={<>Have work that<br /><em>belongs here?</em></>} ctaHref="/contact#message" />
}
