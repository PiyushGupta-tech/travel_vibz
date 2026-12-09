import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { AppProvider } from './store'
import Layout from './Layout'
import Home from './pages/Home'
import FlightResults from './pages/FlightResults'
import Checkout, { Confirmation } from './pages/Checkout'
import { HotelsHome, HotelResults, HotelDetails } from './pages/Hotels'
import { VisaPage, HolidaysPage, HolidayDetails, BusPage, BusResults, CruisePage, CabsPage, OffersPage, ExtraDeskPage } from './pages/Services'
import { LoginPage, AccountPage, BookingsPage, SupportPage } from './pages/Account'
import { AboutPage, FaqPage, ContactPage, LegalPage } from './pages/Company'

// Vite's BASE_URL is '/' locally and '/travel_vibz/' on GitHub Pages.
// The router basename must have no trailing slash.
const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter basename={ROUTER_BASENAME}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/flights" element={<FlightResults />} />
              <Route path="/hotels" element={<HotelsHome />} />
              <Route path="/hotels/results" element={<HotelResults />} />
              <Route path="/hotels/:id" element={<HotelDetails />} />
              <Route path="/visa" element={<VisaPage />} />
              <Route path="/holidays" element={<HolidaysPage />} />
              <Route path="/holidays/:id" element={<HolidayDetails />} />
              <Route path="/bus" element={<BusPage />} />
              <Route path="/bus/results" element={<BusResults />} />
              <Route path="/cruise" element={<CruisePage />} />
              <Route path="/cabs" element={<CabsPage />} />
              <Route path="/desk/:slug" element={<ExtraDeskPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/bookings" element={<BookingsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/book/confirmation/:id" element={<Confirmation />} />
              <Route path="/book/:step" element={<Checkout />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  )
}
