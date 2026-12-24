import Splash from '@/components/Splash'

// A template re-mounts on every navigation, so the intro animation plays on each page load.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Splash />
      {children}
    </>
  )
}
