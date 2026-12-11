import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/limousine-service',
  'Limo Service Victoria BC | Stretch Limousine | Book A Cab',
  'Stretch limousine in Victoria, BC for weddings, proms, birthdays, nights out and airport arrivals. Professional driver and a memorable ride.',
  true,
)

export default function Page() {
  return (
    <ServicePage
      path="/limousine-service"
      crumbs={[{ name: 'Services', path: '/services' }, { name: 'Limousine Service', path: '/limousine-service' }]}
      schemaType="Service"
      schemaName="Limousine Service in Victoria, BC"
      serviceType="Limousine service"
      eyebrow="Weddings · Proms · Celebrations"
      h1="Limousine Service in Victoria, BC"
      heroImg="/vehicles/limo-8pax.webp"
      heroAlt="Stretch limousine for weddings in Victoria BC"
      message="Hi Jay, I'm interested in the stretch limousine."
      intro={[
        'Book a stretch limousine in Victoria, BC for weddings, proms, anniversaries, birthdays, nights out and VIP airport arrivals. Premium interior, a privacy screen, a drinks console and a professional driver who makes sure you arrive on time and in style.',
        'With Book A Cab, the person you book with is the person who drives. Jay plans your timing and route with you, so the limo is where you need it for the ceremony, the photos and the party, without any back-and-forth with a dispatcher.',
        'Limousine dates fill up quickly in prom season and during summer weddings, so we recommend booking as early as you can.',
      ]}
      sections={[
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Text, WhatsApp or email Jay with the date, start time, pickup and drop-off points, stops (ceremony, photos, venue) and number of guests.' },
            { title: 'Get confirmation', text: 'Jay confirms availability, timing and price directly.' },
            { title: 'Enjoy the ride', text: 'Jay arrives early, and you enjoy the day while he handles the driving.' },
          ],
        },
        {
          h2: 'The Stretch Limousine',
          items: [
            { title: 'Premium interior', text: 'Privacy screen and drinks console for a special occasion.' },
            { title: 'Need more seats?', text: 'Pair the limo with the 14-seat transit van or the 20-passenger bus for the rest of your guests.', href: '/fleet' },
          ],
        },
        {
          h2: 'Popular Limo Occasions in Victoria',
          items: [
            { text: 'Weddings: bride and groom, bridal party and guest shuttles' },
            { text: 'Proms and graduations' },
            { text: 'Birthdays, anniversaries and nights out downtown' },
            { text: 'Corporate and VIP transfers' },
            { text: 'Airport arrivals from Victoria International Airport (YYJ)' },
          ],
        },
        {
          h2: 'Why Book with Book A Cab',
          items: [
            { text: 'One driver from booking to drop-off: you speak to Jay directly.' },
            { text: 'Timing planned around your day, including photo stops.' },
            { text: 'A full fleet for guests, from sedans to a 20-passenger bus.' },
          ],
        },
        {
          h2: 'Planning Your Wedding or Prom Limo',
          intro: 'A little planning makes the day run smoothly. When you contact Jay, it helps to share:',
          items: [
            { text: 'The full timeline of the day: pickup, ceremony, photo locations, reception and final drop-off.' },
            { text: 'The number of guests riding in the limo, and whether other guests need a van or the 20-passenger bus.' },
            { text: 'Any special requests for the occasion, so Jay can prepare before the day.' },
            { text: 'A contact person for the day, so timing changes can be handled quickly.' },
          ],
        },
        {
          h2: 'Also Available in the Fleet',
          items: [
            { text: 'Town car for executive and VIP transfers.' },
            { text: 'High roof transit van for up to 14 guests and the 20-passenger bus for larger wedding parties.', href: '/fleet' },
          ],
        },
      ]}
      faqs={[
        { q: 'How far ahead should I book a limo?', a: 'As early as you can, especially for prom season and summer weddings. Contact Jay with your date to check availability.' },
        { q: 'How many people fit in the limousine?', a: 'Please check the current seating on our fleet page or ask Jay when you book. For larger groups, the limo can be paired with a van or the 20-passenger bus.' },
        { q: 'Can the limo pick us up from the airport?', a: 'Yes. The limousine can be booked for VIP arrivals at Victoria International Airport (YYJ).' },
        { q: 'Can we make stops for photos?', a: 'Yes. Tell Jay your stops when you book and he will plan the route and timing.' },
        { q: 'Can I book the limo for a night out downtown?', a: 'Yes. The limousine is available for birthdays, anniversaries and nights out in Victoria. Share your pickup time, stops and drop-off with Jay and he will plan the evening around them.' },
        { q: 'How much does a limo cost in Victoria?', a: 'The price depends on the date, hours and route. Contact Jay for a quote.' },
      ]}
      related={[
        { href: '/airport-ferry-transfers', label: 'Victoria airport transfer' },
        { href: '/tours', label: 'Private Victoria city tours' },
        { href: '/fleet', label: 'Our fleet' },
        { href: '/services', label: 'All transportation services' },
        { href: '/contact', label: 'Book a ride' },
      ]}
    />
  )
}
