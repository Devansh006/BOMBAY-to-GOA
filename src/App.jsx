import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TripOverview from './components/TripOverview'
import TravelDetails from './components/TravelDetails'
import Stay from './components/Stay'
import Payment from './components/Payment'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'

export default function App() {
  return (
    <div className="min-h-screen bg-goa-dark font-poppins">
      <Navbar />
      <Hero />
      <SectionDivider />
      <TripOverview />
      <SectionDivider />
      <TravelDetails />
      <SectionDivider />
      <Stay />
      <SectionDivider />
      <Payment />
      <SectionDivider />
      <CallToAction />
      <Footer />
    </div>
  )
}
