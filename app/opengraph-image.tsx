import { ogImage, ogSize } from '@/lib/og'

export const alt = 'Private Driver & Airport Transfers'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return ogImage('Private Driver & Airport Transfers', 'Victoria, BC · 1 to 20 passengers · Jay drives personally')
}
