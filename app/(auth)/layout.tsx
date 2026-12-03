

import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import InfoBot from '../components/UI/InfoBot/InfoBot'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section>
      <Header />
      <InfoBot />
      {children}
      <Footer />
    </section>
  )
}
