import { ContentPage } from '@/components/content-page'

export default function StoriesPage() {
  return <ContentPage eyebrow="Stories from the field" title={<>Listen closely.<br /><em>A future is being built.</em></>} intro="Stories help people see the decisions, relationships, and small acts of courage behind meaningful progress." sections={[
    {
      id: 'field-notes',
      title: <>The people behind <em>progress.</em></>,
      copy: 'SHINE stories will carry dispatches from communities, partner reflections, and lessons from work in motion.',
      items: ['Field notes', 'Partner conversations', 'Project reflections'],
      ctaLabel: 'Read news and updates',
      ctaHref: '/news#updates',
    },
    {
      id: 'conversations',
      title: <>Read with <em>curiosity.</em></>,
      copy: 'The editorial approach is simple: listen carefully, share responsibly, and connect individual stories to the wider work of building opportunity.',
      items: ['Human-centred storytelling', 'Consent-led documentation', 'Learning that travels'],
      ctaLabel: 'Explore the work',
      ctaHref: '/our-work#portfolio',
    },
    {
      id: 'share-story',
      title: <>Share what is<br /><em>being built.</em></>,
      copy: 'If you know a leader, project, or place that should be part of the SHINE story, send it to the team and we will follow up with care.',
      items: ['Community nominations', 'Partner updates', 'Press and media requests'],
      ctaLabel: 'Share a story',
      ctaHref: '/contact#message',
    },
  ]} cta={<>Have a story<br /><em>worth sharing?</em></>} ctaHref="/contact#message" />
}
