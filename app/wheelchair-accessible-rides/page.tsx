import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/wheelchair-accessible-rides',
  'Wheelchair Accessible Taxi Victoria BC | Book A Cab',
  'Pre-book a wheelchair accessible van with ramp in Victoria, BC for appointments, airport trips and outings. Friendly, patient driver. Call or text Jay.',
  true,
)

export default function Page() {
  return (
    <ServicePage
      path="/wheelchair-accessible-rides"
      crumbs={[{ name: 'Services', path: '/services' }, { name: 'Wheelchair Accessible Rides', path: '/wheelchair-accessible-rides' }]}
      schemaType="Service"
      schemaName="Wheelchair Accessible Rides in Victoria"
      serviceType="Wheelchair accessible transportation"
      eyebrow="Ramp van · Tie-downs · Pre-booked"
      h1="Wheelchair Accessible Rides in Victoria"
      heroImg="/services/wheelchair-van.jpg"
      heroAlt="Book A Cab wheelchair accessible van with rear ramp in Victoria BC"
      message="Hi Jay, I need a wheelchair accessible ride."
      intro={[
        'Pre-book a wheelchair accessible van in Victoria, BC with a rear ramp, secure tie-downs and a patient, trained driver. Jay helps you on and off the ramp and makes sure you are secure before every trip, whether it is a medical appointment, an airport run or a day out.',
        'Many people in Victoria find that an accessible taxi is not always available when they need one. With Book A Cab you book ahead and the same driver, Jay, comes to you. You can tell him exactly what you need once, and he will plan the ride around it.',
        'The wheelchair accessible van is available for every Book A Cab service: local rides, airport and ferry transfers, city tours and longer trips. It carries up to 4 passengers plus a wheelchair, so a family member or caregiver can ride along.',
      ]}
      sections={[
        {
          h2: 'How Booking Works',
          items: [
            { title: 'Send your details', text: 'Text, WhatsApp or email Jay with the date, time, pickup and drop-off address, number of passengers and the type of mobility device (manual chair, power chair or scooter). Please book at least 2 to 3 hours ahead.' },
            { title: 'Get confirmation', text: 'Jay confirms the booking and the price, and asks about anything he should prepare.' },
            { title: 'Jay arrives and helps', text: 'Jay parks for the ramp, helps you board, secures the chair with tie-downs and drives you door to door.' },
          ],
        },
        {
          h2: 'The Accessible Van',
          items: [
            { title: 'Rear ramp access', text: 'Easy roll-on, roll-off boarding.' },
            { title: 'Secure tie-downs', text: 'Tie-downs for all wheelchair types, plus extra headroom.' },
            { title: 'Room for companions', text: 'Up to 4 passengers plus a wheelchair.', href: '/fleet' },
          ],
        },
        {
          h2: 'Where We Go',
          items: [
            { text: 'Medical, dental and therapy appointments across Greater Victoria' },
            { text: 'Victoria International Airport (YYJ) and the BC Ferries terminal (Swartz Bay)' },
            { text: 'Family visits, shopping and social outings' },
            { text: 'Events, weddings and celebrations' },
            { text: 'Accessible private city tours of Victoria' },
          ],
        },
        {
          h2: 'Why Book with Book A Cab',
          items: [
            { text: 'Pre-booked, so the van is ready for you at the time you need it.' },
            { text: 'The same driver from booking to drop-off: Jay answers your call and drives you.' },
            { text: 'A trained, caring driver who takes time with every passenger.' },
            { text: 'Available for every service, including airport transfers and tours.' },
          ],
        },
        {
          h2: 'Tips for a Smooth Accessible Ride',
          items: [
            { text: 'Tell Jay the type and size of your wheelchair or scooter when you book, so he can plan boarding and secure it properly.' },
            { text: 'Share your exact pickup point, such as a building entrance or clinic door, so the van can park where the ramp has room.' },
            { text: 'For a return trip after an appointment, let Jay know roughly when you expect to finish and he will plan the pickup.' },
            { text: 'If a caregiver or family member is coming, include them in the passenger count.' },
          ],
        },
      ]}
      faqs={[
        { q: 'What types of wheelchairs can the van take?', a: 'The van has a rear ramp and tie-downs for all wheelchair types. Please tell Jay the type and size of your chair or scooter when you book so he can prepare.' },
        { q: 'Can a caregiver or family member ride with me?', a: 'Yes. The accessible van carries up to 4 passengers plus a wheelchair.' },
        { q: 'How far ahead should I book?', a: 'Please book at least 2 to 3 hours ahead. For regular appointments you can book your rides in advance with Jay.' },
        { q: 'Can I use the accessible van for an airport transfer or a tour?', a: 'Yes. The wheelchair accessible van is available for every Book A Cab service, including airport and ferry transfers and private city tours.' },
        { q: 'Will the driver help me board?', a: 'Yes. Jay is trained to assist with the ramp and secures your wheelchair with tie-downs before the ride starts.' },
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
