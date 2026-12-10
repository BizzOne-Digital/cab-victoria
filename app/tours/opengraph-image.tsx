import { ogImage, ogSize } from '@/lib/og'

export const alt = 'Private Victoria City Tours'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return ogImage('Private Victoria City Tours', '1 hour to full day · Your stops, your pace')
}
