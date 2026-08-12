import { ContentPage } from '@/components/content-page'

export default function PartnerPage() {
  return <ContentPage eyebrow="Partner with SHINE" title={<>Good change<br /><em>needs good company.</em></>} intro="Bring an idea, resource, question, or commitment. SHINE is building the relationships that make meaningful progress possible." sections={[
    {
      id: 'partnership-models',
      title: <>Different strengths.<br /><em>Shared direction.</em></>,
      copy: 'Partnership can take many forms. SHINE works with people and organisations who want to move beyond good intentions into patient, practical action.',
      items: ['Fund community-rooted work', 'Share expertise and networks', 'Co-design a place-based initiative'],
      ctaLabel: 'Start in site chat',
      ctaHref: '/contact#site-chat',
    },
    {
      id: 'for-funders',
      title: <>Capital with<br /><em>context.</em></>,
      copy: 'For funders and investors, SHINE creates a way to connect resources to work that is grounded, accountable, and close to the people it serves.',
      items: ['Patient funding', 'Transparent learning', 'Portfolio-level insight'],
      ctaLabel: 'Discuss funding',
      ctaHref: '/contact#message',
    },
    {
      id: 'for-builders',
      title: <>Builders need<br /><em>real support.</em></>,
      copy: 'For founders, community leaders, and operators, SHINE is a practical partner for strengthening ideas, delivery, and relationships.',
      items: ['Project shaping', 'Operational support', 'Story and evidence building'],
      ctaLabel: 'Share your project',
      ctaHref: '/contact#message',
    },
  ]} cta={<>Let us find<br /><em>the shape together.</em></>} ctaHref="/contact#message" />
}
