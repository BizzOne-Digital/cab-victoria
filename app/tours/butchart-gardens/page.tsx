import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/tours/butchart-gardens',
  'Private Butchart Gardens Tour from Victoria | Book A Cab',
  'Visit Butchart Gardens with a private driver from Victoria: hotel or cruise pickup, your own schedule and a comfortable ride. Book with Jay.',
)

export default function Page() {
  return (
    <ServicePage
      path="/tours/butchart-gardens"
      crumbs={[{ name: 'Tours', path: '/tours' }, { name: 'Butchart Gardens', path: '/tours/butchart-gardens' }]}
      schemaType="TouristTrip"
      schemaName="Private Butchart Gardens Tour from Victoria"
      serviceType="Garden lovers, families and visitors to Victoria"
      eyebrow="Victoria Garden Tour · About 4 hours"
      h1="Private Butchart Gardens Tour"
      heroImg="/tours/garden-tour-4hr.jpg"
      heroAlt="Butchart Gardens near Victoria BC on a private tour"
      message="Hi Jay, I'm interested in the Butchart Gardens tour."
      intro={[
        'See the world-famous Butchart Gardens with your own private driver from Victoria. Jay picks you up from your hotel, home or cruise, drives you to the gardens on your schedule and brings you back, with city highlights on the way.',
        'Our Victoria Garden Tour runs about 4 hours and combines Butchart Gardens with a selection of the city’s best-known stops. Because the tour is private, you choose how long to spend in the gardens and where to stop for photos.',
        'Cars, vans and a 20-passenger bus mean the tour works for couples, families and larger groups.',
      ]}
      sections={[
        {
          h2: 'Stops on the Garden Tour',
          intro: 'Every tour is fully customizable. The usual route includes:',
          items: [
            { text: 'Butchart Gardens' },
            { text: 'Dallas Road waterfront and Mile 0' },
            { text: 'Terry Fox statue' },
            { text: 'Chinatown and Johnson Street Bridge' },
            { text: 'The Empress Hotel and the Parliament Buildings' },
            { text: 'Fisherman’s Wharf' },
          ],
        },
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Date, pickup point, number of guests and how much time you want at the gardens.' },
            { title: 'Get confirmation', text: 'Jay confirms the plan and price directly.' },
            { title: 'Enjoy the day', text: 'Jay drives, waits and brings you back.' },
          ],
        },
        {
          h2: 'Vehicles for This Tour',
          items: [
            { text: 'Town car or electric car for couples, vans for families, and the 20-passenger bus for groups. The wheelchair accessible van is also available.', href: '/fleet' },
          ],
        },
        {
          h2: 'Why Visit Butchart Gardens with a Private Driver',
          items: [
            { text: 'No bus timetable: you arrive and leave when it suits you.' },
            { text: 'Door-to-door pickup from your hotel, home or cruise, so there is no parking to find.' },
            { text: 'Add city highlights on the way back, or keep it to the gardens only.' },
            { text: 'One driver for the whole trip: Jay plans the day with you and waits while you explore.' },
            { text: 'Works for every group size, from couples to groups of up to 20.' },
          ],
        },
        {
          h2: 'Planning Your Visit',
          intro: 'When you book, tell Jay how long you would like to spend in the gardens, whether you want to add city stops, and if anyone in your group needs the wheelchair accessible van. Jay will build the day around your plans and confirm the price before you go.',
        },
      ]}
      faqs={[
        { q: 'How long is the Butchart Gardens tour?', a: 'The Victoria Garden Tour is about 4 hours, including Butchart Gardens and city highlights. You can ask Jay for a shorter or longer plan.' },
        { q: 'Is Butchart Gardens admission included?', a: 'Please ask Jay about garden admission when you book so your plan and quote are clear.' },
        { q: 'Can you pick us up from a cruise ship or hotel?', a: 'Yes. Jay picks up from your hotel, home or cruise. Send your pickup point and time when you book.' },
        { q: 'Can we visit only Butchart Gardens?', a: 'Yes. Every tour is customizable. Tell Jay which stops you want.' },
        { q: 'Is the tour wheelchair accessible?', a: 'Yes. The wheelchair accessible van with a rear ramp can be booked for tours.' },
      ]}
      related={[
        { href: '/tours', label: 'Private Victoria city tours' },
        { href: '/tours/malahat-skywalk', label: 'Malahat SkyWalk tour' },
        { href: '/tours/cowichan-valley-wine-tour', label: 'Cowichan Valley wine tour' },
        { href: '/fleet', label: 'Our fleet' },
        { href: '/contact', label: 'Book a tour' },
      ]}
    />
  )
}
