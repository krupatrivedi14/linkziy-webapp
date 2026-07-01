import { Routes, Route } from "react-router-dom";
import { MarketingLayout } from "@/components/layout/marketing-layout";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { ProtectedRoute } from "@/components/layout/protected-route";

import { LandingPage } from "@/pages/marketing/landing";
import { PricingPage } from "@/pages/marketing/pricing";
import { AboutPage } from "@/pages/marketing/about";
import { ContactPage } from "@/pages/marketing/contact";
import { HelpCenterPage } from "@/pages/marketing/help-center";
import { DocumentationPage } from "@/pages/marketing/documentation";
import { NotFoundPage } from "@/pages/marketing/not-found";

import { LoginPage } from "@/pages/auth/login";
import { RegisterPage } from "@/pages/auth/register";
import { ForgotPasswordPage } from "@/pages/auth/forgot-password";
import { OnboardingPage } from "@/pages/onboarding";

import { DashboardPage } from "@/pages/app/dashboard";
import { AnalyticsPage } from "@/pages/app/analytics";
import { WorkspacePage } from "@/pages/app/workspace";
import { ProjectsPage } from "@/pages/app/projects";
import { TeamPage } from "@/pages/app/team";
import { ProfilePage } from "@/pages/app/profile";
import { SettingsPage } from "@/pages/app/settings";
import { BillingPage } from "@/pages/app/billing";
import { NotificationsPage } from "@/pages/app/notifications";
import { IntegrationsPage } from "@/pages/app/integrations";

function App() {
  return (
    <Routes>
      {/* Marketing site */}
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/help" element={<HelpCenterPage />} />
        <Route path="/docs" element={<DocumentationPage />} />
        <Route path="/docs/:slug" element={<DocumentationPage />} />
      </Route>

      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Onboarding (post sign-up, full-page wizard) */}
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        }
      />

      {/* App / dashboard (protected) */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="workspace" element={<WorkspacePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="integrations" element={<IntegrationsPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
