import { ogImage, ogSize } from '@/lib/og'

export const alt = 'Victoria Airport & Ferry Transfers'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return ogImage('Victoria Airport & Ferry Transfers', 'YYJ · Swartz Bay · Tsawwassen · Flight tracking')
}
