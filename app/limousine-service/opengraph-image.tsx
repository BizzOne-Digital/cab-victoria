import { ogImage, ogSize } from '@/lib/og'

export const alt = 'Limousine Service in Victoria'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return ogImage('Limousine Service in Victoria', 'Weddings · Proms · Celebrations · VIP arrivals')
}
