import { lazy, Suspense } from "react"
import { Navigate, Route, Routes } from "react-router"
import TermsAndConditions from "./pages/terms-and-conditions"
import DeleteAccount from "./pages/delete-account"
import Homepage from "./pages/homepage"
// import Home from "./pages/home"
import AboutUs from "./pages/about-us"
import PrivacyPolicy from "./pages/privacy"
import VerificationLinkExpired from "./pages/verification-link-expired/verification-link-expired"
import SupportPage from "./pages/support"
import { PaymentCallbackPage, PaymentCancelledPage } from "./pages/payment/PaymentNotice"

const ChallengeRoutes = lazy(() => import("./pages/challenge/ChallengeRoutes"))

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/delete-tunse-account" element={<DeleteAccount />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/session-expired" element={<VerificationLinkExpired />} />
        <Route path="/verification-link-expired" element={<VerificationLinkExpired />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/payment/callback" element={<PaymentCallbackPage />} />
        <Route path="/payment/cancelled" element={<PaymentCancelledPage />} />
        <Route
          path="/challenge/*"
          element={
            <Suspense fallback={<div className="p-10 text-center">Loading Challenge…</div>}>
              <ChallengeRoutes />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to={"/"} />} />
      </Routes>
    </>
  )
}

export default App
