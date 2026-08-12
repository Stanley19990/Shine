import { ContentPage } from '@/components/content-page'

export default function AboutPage() {
  return <ContentPage eyebrow="About SHINE" title={<>Potential exists <em>everywhere.</em></>} intro="SHINE is a people-first platform connecting ideas, practical support, and patient investment so communities can build futures on their own terms." sections={[
    {
      id: 'purpose',
      title: <>Start with <em>people.</em></>,
      copy: 'We begin with trust. SHINE works alongside local leaders, builders, funders, and institutions to understand what is already working and what is needed next.',
      items: ['People-first decision making', 'Long-term partnership', 'Respect for local context'],
      ctaLabel: 'See how we work',
      ctaHref: '/what-we-do#approach',
    },
    {
      id: 'platform',
      title: <>Make possibility <em>practical.</em></>,
      copy: 'A good idea still needs access, structure, capital, and staying power. SHINE brings those ingredients together around work that can create lasting value.',
      items: ['Support for ideas ready to move', 'Capital connected to accountability', 'Shared learning across places'],
      ctaLabel: 'Explore our work',
      ctaHref: '/our-work#portfolio',
    },
    {
      id: 'values',
      title: <>Build with <em>care.</em></>,
      copy: 'We believe progress should be ambitious without becoming extractive. Every relationship should leave people with more agency, not less.',
      items: ['Transparency in goals and tradeoffs', 'Evidence that respects lived experience', 'Partnership models shaped around need'],
      ctaLabel: 'Start a conversation',
      ctaHref: '/contact#site-chat',
    },
  ]} cta={<>Ready to build<br /><em>with SHINE?</em></>} ctaHref="/contact#site-chat" />
}
