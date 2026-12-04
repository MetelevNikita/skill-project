




import FooterMain from '../components/MainBlock/FooterMain/FooterMain'
import HeaderMain from '../components/MainBlock/HeaderMain/HeaderMain'


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section className="min-vh-100 d-flex flex-column">
      <HeaderMain />
      {children}
      <FooterMain />
    </section>
  )
}
