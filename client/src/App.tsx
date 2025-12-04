import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import NotFound from "@/pages/not-found";
import OverviewPage from "@/pages/overview";
import LiveMonitoringPage from "@/pages/live-monitoring";
import HistoricalAnalysisPage from "@/pages/historical-analysis";
import ModelLabPage from "@/pages/model-lab";
import DataManagerPage from "@/pages/data-manager";
import AlertsRulesPage from "@/pages/alerts-rules";
import CollaborationPage from "@/pages/collaboration";
import DocumentationPage from "@/pages/documentation";
import SettingsPage from "@/pages/settings";
import PatientsListPage from "@/pages/patients/patients-list";
import AddPatientPage from "@/pages/patients/add-patient";
import PatientProfilePage from "@/pages/patients/patient-profile";
import EEGVisualizationPage from "@/pages/patients/eeg-visualization";
import PredictionResultsPage from "@/pages/patients/prediction-results";

function Router() {
  return (
    <Switch>
      <Route path="/" component={OverviewPage} />
      <Route path="/patients" component={PatientsListPage} />
      <Route path="/patients/add" component={AddPatientPage} />
      <Route path="/patients/:id" component={PatientProfilePage} />
      <Route path="/patients/:id/eeg/:sessionId" component={EEGVisualizationPage} />
      <Route path="/patients/:id/eeg/:sessionId/results" component={PredictionResultsPage} />
      <Route path="/monitoring" component={LiveMonitoringPage} />
      <Route path="/historical" component={HistoricalAnalysisPage} />
      <Route path="/model-lab" component={ModelLabPage} />
      <Route path="/data" component={DataManagerPage} />
      <Route path="/alerts" component={AlertsRulesPage} />
      <Route path="/collaboration" component={CollaborationPage} />
      <Route path="/docs" component={DocumentationPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const sidebarStyle = {
    "--sidebar-width": "240px",
    "--sidebar-width-icon": "64px",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0">
              <Router />
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
