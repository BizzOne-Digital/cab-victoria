import { ogImage, ogSize } from '@/lib/og'

export const alt = 'Wheelchair Accessible Rides'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return ogImage('Wheelchair Accessible Rides', 'Ramp van with tie-downs · Victoria, BC')
}
