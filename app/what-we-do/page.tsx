import { ContentPage } from '@/components/content-page'

export default function WhatWeDoPage() {
  return <ContentPage eyebrow="What we do" title={<>From possibility<br /><em>to momentum.</em></>} intro="SHINE helps people and organisations move from good intent to grounded action through a connected model of support, investment, and learning." sections={[
    {
      id: 'focus-areas',
      title: <>Six ways to <em>move change.</em></>,
      copy: 'Our work is organised around the ingredients that help meaningful ideas take root and keep growing.',
      items: ['People', 'Ideas', 'Support', 'Investment', 'Development', 'Impact'],
      ctaLabel: 'View active work',
      ctaHref: '/our-work#portfolio',
    },
    {
      id: 'approach',
      title: <>The right mix, <em>at the right time.</em></>,
      copy: 'Every place has its own context. SHINE listens first, then brings the right combination of capital, expertise, relationships, and practical delivery support.',
      items: ['Identify what is already strong', 'Design support around the real need', 'Stay close through implementation'],
      ctaLabel: 'Read SHINE stories',
      ctaHref: '/stories#field-notes',
    },
    {
      id: 'impact',
      title: <>Accountability keeps<br /><em>the work honest.</em></>,
      copy: 'We track what changes, what is learned, and what still needs attention. Impact is not a number on its own; it is a story with evidence behind it.',
      items: ['Clear goals before action', 'Shared measures with partners', 'Public learning as the platform grows'],
      ctaLabel: 'Talk about impact',
      ctaHref: '/contact#message',
    },
  ]} cta={<>Bring an idea<br /><em>into motion.</em></>} ctaHref="/partner#partnership-models" />
}
