import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/airport-ferry-transfers',
  'Victoria Airport Transfer & Ferry Pickup | Book A Cab',
  'Pre-booked private rides between Victoria Airport (YYJ), BC Ferries terminal (Swartz Bay) and your hotel or home. Luggage help, 1 to 20 passengers. Book with Jay.',
  true,
)

export default function Page() {
  return (
    <ServicePage
      path="/airport-ferry-transfers"
      crumbs={[{ name: 'Services', path: '/services' }, { name: 'Airport & Ferry Transfers', path: '/airport-ferry-transfers' }]}
      schemaType="Service"
      schemaName="Victoria Airport & Ferry Transfers"
      serviceType="Airport and ferry transfer"
      eyebrow="YYJ Airport · Swartz Bay · Tsawwassen"
      h1="Victoria Airport & Ferry Transfers"
      heroImg="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80"
      heroAlt="Private airport transfer car at Victoria International Airport (YYJ)"
      message="Hi Jay, I need an airport / ferry transfer."
      intro={[
        'Pre-booked private rides between Victoria International Airport (YYJ), the BC Ferries terminal (Swartz Bay) and your hotel, home or cruise. Jay tracks your flight, meets you with a name board and helps with your bags, so your trip in Victoria starts calm and on time.',
        'Book A Cab is not a dispatch company. When you book an airport or ferry transfer, you talk to Jay and Jay drives you. There is no app to download and no waiting in a taxi line after a long flight. Send your details once and your ride is ready when you land or when your ferry docks.',
        'We cover early morning departures and late-night arrivals, solo travellers and large groups. With vehicles for 1 to 20 passengers, families with car seats and luggage, sports teams and wedding guests can all travel together in one vehicle.',
      ]}
      sections={[
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Text, WhatsApp or email Jay with the date, time, flight number or ferry sailing, pickup address, number of passengers and number of bags. Please send it at least 2 to 3 hours ahead.' },
            { title: 'Get confirmation', text: 'Jay confirms your booking and price directly, usually within minutes.' },
            { title: 'Jay meets you', text: 'For arrivals, Jay tracks your flight in real time and waits with a name board. For departures, Jay picks you up at your door with time to spare.' },
          ],
        },
        {
          h2: 'Vehicles for Airport Transfers',
          intro: 'Choose the vehicle that fits your group and your luggage.',
          items: [
            { title: 'Town Car or Electric Car', text: 'For 1 to 4 passengers and business travellers.' },
            { title: 'Red Passenger Van', text: 'Up to 6 passengers, with room for about 8 bags. Good for families.' },
            { title: 'High Roof Transit Van', text: 'Up to 14 passengers with extra luggage space for groups and equipment.' },
            { title: '20-Passenger Bus', text: 'For tour groups, teams and wedding parties.' },
            { title: 'Wheelchair Accessible Van', text: 'Rear ramp and tie-downs for airport trips with a wheelchair.', href: '/fleet' },
          ],
        },
        {
          h2: 'Pickup Points We Cover',
          items: [
            { text: 'Victoria International Airport (YYJ) arrivals and departures' },
            { text: 'BC Ferries terminal (Swartz Bay)' },
            { text: 'BC Ferries terminal (Tsawwassen)' },
            { text: 'Downtown Victoria hotels and the Inner Harbour' },
            { text: 'Homes across Greater Victoria' },
          ],
        },
        {
          h2: 'Why Book Your Airport Ride with Book A Cab',
          items: [
            { text: 'The same driver from booking to drop-off: you deal with Jay, not a call centre.' },
            { text: 'Pre-booked rides, so there is no waiting for a taxi or a ride-share at YYJ.' },
            { text: 'Real-time flight tracking and meet and greet with a name board.' },
            { text: 'Help with luggage, and vehicles for 1 to 20 passengers.' },
            { text: 'Wheelchair accessible van available for airport and ferry trips.' },
          ],
        },
      ]}
      faqs={[
        { q: 'What if my flight is late?', a: 'Jay tracks your flight in real time and adjusts your pickup time to your actual landing time. Just send your flight number when you book.' },
        { q: 'How far ahead should I book an airport transfer?', a: 'Please text at least 2 to 3 hours ahead with your pickup location, date, time, number of passengers and bags. For early morning flights and busy travel dates, booking earlier is best.' },
        { q: 'Do you pick up from the Swartz Bay and Tsawwassen ferry terminals?', a: 'Yes. Jay picks up and drops off at the BC Ferries terminal (Swartz Bay) and the Tsawwassen terminal. Send your sailing time when you book.' },
        { q: 'Can you take a large group with a lot of luggage?', a: 'Yes. The high roof transit van seats up to 14 with extra luggage space, and the bus seats up to 20. Tell Jay how many people and bags you have so he can send the right vehicle.' },
        { q: 'Is a wheelchair accessible vehicle available for airport trips?', a: 'Yes. The wheelchair accessible van has a rear ramp and tie-downs and can be booked for airport and ferry transfers.' },
        { q: 'How much does an airport transfer cost?', a: 'The price depends on your pickup point, destination, time and vehicle. Contact Jay by call, text, WhatsApp or email for a quick quote.' },
      ]}
      related={[
        { href: '/wheelchair-accessible-rides', label: 'Wheelchair accessible rides' },
        { href: '/tours', label: 'Private Victoria city tours' },
        { href: '/fleet', label: 'Our fleet' },
        { href: '/services', label: 'All transportation services' },
        { href: '/contact', label: 'Book a ride' },
      ]}
    />
  )
}
