import { lazy, Suspense } from "react"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"
import { ThemeProvider } from "./components/ThemeProvider/theme-provider"

const IdentityProvider = lazy(async () => {
  const { InternetIdentityProvider } = await import("ic-use-internet-identity")
  return { default: InternetIdentityProvider }
})

function Recovery({ missing = false }) {
  return (
    <main className="grid min-h-screen place-content-center gap-4 bg-slate-950 px-6 text-center text-white">
      <h1 className="text-2xl">{missing ? "Page not found" : "This page could not load"}</h1>
      {!missing && <button onClick={() => window.location.reload()}>Try again</button>}
      <a href="/" className="underline">Return to Healers Healthcare</a>
    </main>
  )
}

function page(path, load) {
  const Page = lazy(load)
  return { path, element: <Page />, errorElement: <Recovery /> }
}

const router = createBrowserRouter([
  page("/", () => import("./pages/LandingPage/LandingPage")),
  {
    element: <IdentityProvider><Outlet /></IdentityProvider>,
    errorElement: <Recovery />,
    children: [
      page("/login", () => import("./pages/Login-Signup/Login-Signup")),
      page("/internetidentity", () => import("./pages/Login-Signup/InternetIdentity")),
    ],
  },
  page("/metamask", () => import("./pages/Login-Signup/Metamask")),
  page("/dashboard", () => import("./pages/DashboardPage/Dashboard")),
  page("/user-dashboard", () => import("./pages/DashboardPage/GeneralUserDashboard")),
  page("/doctor-dashboard", () => import("./pages/DoctorDashboard/DoctorDashboard")),
  page("/doctor-appointments", () => import("./pages/DoctorPages/AppointmentsPage/DoctorAppointments")),
  page("/health-records", () => import("./pages/EhrPage/EhrPage")),
  page("/inventory", () => import("./pages/Inventory/InventoryPage")),
  page("/appointments", () => import("./pages/Appointments/Appointments")),
  page("/patient/:id", () => import("./components/PatientRecord1")),
  page("/patient/:id/medical-history", () => import("./components/MedicalHistory")),
  page("/patient/:id/test-report", () => import("./components/TestReport")),
  page("/doctor/:id", () => import("./components/DoctorInfo")),
  page("/medications", () => import("./pages/Medications/medications")),
  page("/telemedicine", () => import("./pages/Telemedicine/telly-medicine")),
  page("/med-docs", () => import("./pages/MedDocs/med-docs")),
  page("/marketplace", () => import("./pages/Marketplace/marketplace")),
  page("/emergency", () => import("./pages/Emergency/emergency")),
  { path: "*", element: <Recovery missing /> },
])

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Suspense fallback={<p className="p-8 text-foreground bg-background" role="status">Loading Healers…</p>}>
        <RouterProvider router={router} />
      </Suspense>
    </ThemeProvider>
  )
}
