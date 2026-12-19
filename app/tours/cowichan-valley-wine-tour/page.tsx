import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/tours/cowichan-valley-wine-tour',
  'Cowichan Valley Wine Tour from Victoria | Book A Cab',
  'Wineries, cideries and craft distilleries in the Cowichan Valley with a private driver from Victoria. Relax and enjoy; Jay drives. Book your tour.',
)

export default function Page() {
  return (
    <ServicePage
      path="/tours/cowichan-valley-wine-tour"
      crumbs={[{ name: 'Tours', path: '/tours' }, { name: 'Cowichan Valley Wine Tour', path: '/tours/cowichan-valley-wine-tour' }]}
      schemaType="TouristTrip"
      schemaName="Cowichan Valley Wine, Cider & Spirits Tour from Victoria"
      serviceType="Wine, cider and craft spirits lovers"
      eyebrow="4 to 6 hours · 1 to 20 guests"
      h1="Cowichan Valley Wine, Cider & Spirits Tour"
      heroImg="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1600&q=80"
      heroAlt="Vineyard on a Cowichan Valley wine tour from Victoria"
      message="Hi Jay, I'm interested in the Cowichan Valley wine tour."
      intro={[
        'Spend 4 to 6 hours tasting wine, cider and craft spirits in the Cowichan Valley with a private driver from Victoria. Jay drives, so everyone in your group can relax and enjoy every tasting.',
        'The Cowichan Valley is a short, scenic drive north of Victoria and is home to award-winning estates and smaller hidden gems. Jay helps you plan a tasting route that suits your group, whether you prefer wineries, cideries, distilleries or a mix.',
        'The tour is private, so you set the pace: linger where you like, add a lunch stop or combine it with the Malahat SkyWalk on the way.',
      ]}
      sections={[
        {
          h2: 'What the Tour Includes',
          items: [
            { text: 'Private return transport from your hotel or home in Victoria' },
            { text: 'Wine, cider, distillery and craft spirits stops of your choice' },
            { text: 'A scenic drive through the Cowichan Valley' },
            { text: 'A flexible 4 to 6 hour itinerary' },
          ],
        },
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Date, pickup point, group size and the kinds of tastings you like.' },
            { title: 'Plan the route', text: 'Jay suggests a route and confirms the price directly.' },
            { title: 'Taste and relax', text: 'Jay drives you from stop to stop and back home.' },
          ],
        },
        {
          h2: 'Vehicles for This Tour',
          items: [{ text: 'From a town car for two to the 20-passenger bus for larger groups.', href: '/fleet' }],
        },
        {
          h2: 'Why Book a Private Wine Tour',
          items: [
            { text: 'No one in your group has to drive, so everyone can enjoy the tastings.' },
            { text: 'Door-to-door pickup and drop-off in Victoria.' },
            { text: 'Your own route and pace, not a fixed group schedule.' },
            { text: 'One driver for the whole day: Jay plans the route with you and waits at every stop.' },
            { text: 'Ideal for birthdays, couples, friends and corporate groups.' },
          ],
        },
        {
          h2: 'Planning Your Tour',
          intro: 'Tell Jay your date, group size and the kinds of drinks you enjoy most, whether that is wine, cider, craft spirits or a mix. Mention if you want a lunch stop or to add the Malahat SkyWalk. Jay will suggest a route and confirm the price before the day.',
        },
      ]}
      faqs={[
        { q: 'How long is the Cowichan Valley wine tour?', a: 'Most tours run 4 to 6 hours, depending on the number of stops you choose.' },
        { q: 'How many people can join?', a: 'From 1 to 20 guests, with vehicles from a town car to a 20-passenger bus.' },
        { q: 'Are tasting fees included?', a: 'Please ask Jay when you book so your quote is clear.' },
        { q: 'Can we combine the wine tour with the Malahat SkyWalk?', a: 'Yes. The Malahat SkyWalk is on the way and can be combined with this tour.' },
        { q: 'Can Jay recommend wineries?', a: 'Yes. Tell Jay what you enjoy and he will plan a tasting route for your group.' },
      ]}
      related={[
        { href: '/tours/malahat-skywalk', label: 'Malahat SkyWalk tour' },
        { href: '/tours/butchart-gardens', label: 'Butchart Gardens tour' },
        { href: '/tours', label: 'Private Victoria city tours' },
        { href: '/fleet', label: 'Our fleet' },
        { href: '/contact', label: 'Book a tour' },
      ]}
    />
  )
}
