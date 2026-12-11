import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/tours/malahat-skywalk',
  'Malahat SkyWalk Tour from Victoria | Book A Cab',
  'Private ride from Victoria to the Malahat SkyWalk and nearby sights, with a flexible schedule and pickup from your hotel or home. Book with Jay.',
)

export default function Page() {
  return (
    <ServicePage
      path="/tours/malahat-skywalk"
      crumbs={[{ name: 'Tours', path: '/tours' }, { name: 'Malahat SkyWalk', path: '/tours/malahat-skywalk' }]}
      schemaType="TouristTrip"
      schemaName="Malahat SkyWalk & Castle Tour from Victoria"
      serviceType="Sightseeing visitors and families"
      eyebrow="4 to 5 hours · Private tour"
      h1="Malahat SkyWalk & Castle Tour"
      heroImg="/services/malahat-tour.jpg"
      heroAlt="Malahat SkyWalk spiral tower near Victoria BC"
      message="Hi Jay, I'm interested in the Malahat SkyWalk & Castle tour."
      intro={[
        'Walk above the treetops at the Malahat SkyWalk and visit a castle on a private 4 to 5 hour tour from Victoria. Jay picks you up from your hotel or home, drives the scenic Malahat route and works the day around your pace.',
        'The SkyWalk’s spiral tower gives panoramic views over the Saanich Inlet and the surrounding mountains, and the treetop walk takes you through an ancient Douglas fir canopy. The castle visit is included in the tour plan.',
        'This tour is popular, so book ahead for the best times. It can also be combined with the Cowichan Valley wine tour or a Victoria city tour.',
      ]}
      sections={[
        {
          h2: 'Tour Highlights',
          items: [
            { text: 'Spiral tower with panoramic views' },
            { text: 'Treetop walk through an ancient Douglas fir canopy' },
            { text: 'Castle visit' },
            { text: 'Scenic drive along the Malahat' },
          ],
        },
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Date, pickup point and number of guests.' },
            { title: 'Get confirmation', text: 'Jay confirms the plan and price directly.' },
            { title: 'Enjoy the views', text: 'Jay drives, waits and brings you back to Victoria.' },
          ],
        },
        {
          h2: 'Vehicles for This Tour',
          items: [{ text: 'Cars, vans and the 20-passenger bus for groups. The wheelchair accessible van is also available.', href: '/fleet' }],
        },
        {
          h2: 'Why Book a Private Malahat Tour',
          items: [
            { text: 'Door-to-door pickup from your hotel or home in Victoria.' },
            { text: 'No parking to find and no fixed schedule: stay as long as you like.' },
            { text: 'One driver for the whole trip: Jay plans the day with you and waits while you explore.' },
            { text: 'Easy to combine with the Cowichan Valley wine tour or a Victoria city tour.' },
            { text: 'Vehicles for 1 to 20 guests, including the wheelchair accessible van.' },
          ],
        },
        {
          h2: 'Planning Your Tour',
          intro: 'When you book, share your date, pickup point, group size and how long you would like at the SkyWalk. If you want to make a full day of it, ask Jay about adding wine, cider and spirits tastings in the Cowichan Valley. Jay will confirm the plan and price before the day.',
        },
      ]}
      faqs={[
        { q: 'How long is the Malahat SkyWalk tour?', a: 'About 4 to 5 hours, including travel from Victoria, the SkyWalk and the castle visit.' },
        { q: 'Are SkyWalk tickets included?', a: 'Please ask Jay about admission when you book so your quote is clear.' },
        { q: 'Can we combine it with a wine tour?', a: 'Yes. The Malahat SkyWalk can be combined with the Cowichan Valley wine tour or a Victoria city tour.' },
        { q: 'Is the tour suitable for families and older guests?', a: 'Yes. The tour is private, so you set the pace and take breaks when you need them. The wheelchair accessible van is also available; mention any mobility needs when you book.' },
        { q: 'Can you pick us up from our hotel?', a: 'Yes. Jay picks up from your hotel or home in Victoria and brings you back at the end of the tour.' },
        { q: 'When should we book?', a: 'As early as possible. This is a popular experience and the best times fill up.' },
      ]}
      related={[
        { href: '/tours/cowichan-valley-wine-tour', label: 'Cowichan Valley wine tour' },
        { href: '/tours/butchart-gardens', label: 'Butchart Gardens tour' },
        { href: '/tours', label: 'Private Victoria city tours' },
        { href: '/fleet', label: 'Our fleet' },
        { href: '/contact', label: 'Book a tour' },
      ]}
    />
  )
}
