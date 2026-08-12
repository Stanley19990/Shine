import { ContentPage } from '@/components/content-page'

export default function NewsPage() {
  return <ContentPage eyebrow="News & updates" title={<>Notes on<br /><em>what is possible.</em></>} intro="Updates from SHINE will bring together announcements, learning notes, and signals from the people and places moving the work forward." sections={[
    {
      id: 'updates',
      title: <>A space to<br /><em>stay close.</em></>,
      copy: 'This is where the SHINE team will share milestones, invitations, and progress notes as the platform develops.',
      items: ['Platform announcements', 'Partner milestones', 'Field notes'],
      ctaLabel: 'Explore stories',
      ctaHref: '/stories#field-notes',
    },
    {
      id: 'journal',
      title: <>No noise.<br /><em>Just signal.</em></>,
      copy: 'The journal is designed for thoughtful updates rather than constant posting. Each note should help supporters understand what is changing and what is being learned.',
      items: ['Short reflections', 'Evidence and learning', 'Calls for collaborators'],
      ctaLabel: 'Contact the team',
      ctaHref: '/contact#site-chat',
    },
    {
      id: 'subscribe',
      title: <>Follow the work<br /><em>as it grows.</em></>,
      copy: 'For now, the best way to stay close is to start a conversation or use the homepage signup. As SHINE grows, updates will become a fuller editorial home.',
      items: ['Occasional updates', 'No spam', 'Direct ways to respond'],
      ctaLabel: 'Go to homepage signup',
      ctaHref: '/#contact',
    },
  ]} cta={<>Want updates<br /><em>from SHINE?</em></>} ctaHref="/#contact" />
}
