import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

import { AnalyticsProvider } from "@/components/tracking";

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <AnalyticsProvider
      translations={{
        title: "Cookie-Einwilligungseinstellungen",
        message:
          "Wir respektieren den Schutz Ihrer Daten. Wählen Sie aus, welche Cookies Sie zulassen möchten. Essenzielle Cookies sind immer aktiviert, da sie für die ordnungsgemäße Funktion der Website benötigt werden.",
        declineButtonText: "Abfall",
        buttonText: "Akzeptieren",
        manageButtonText: "Cookies verwalten",
        manageTitle: "Cookie Einstellungen",
        manageMessage:
          "Unten können Sie Ihre Cookie-Einstellungen verwalten. Essentielle Cookies sind immer aktiviert, da sie für die einwandfreie Funktion der Website erforderlich sind.",
        manageEssentialTitle: "Notwendige",
        manageEssentialSubtitle:
          "Für die einwandfreie Funktion der Webseite erforderlich",
        manageEssentialStatus: "Status: Immer aktiviert",
        manageEssentialStatusButtonText: "Immer aktiv",
        manageAnalyticsTitle: "Analyse",
        manageAnalyticsSubtitle:
          "Helfen Sie uns zu verstehen, wie Besucher mit unserer Website interagieren",
        manageSocialTitle: "Sozial",
        manageSocialSubtitle: "Aktivieren Sie Social Media-Funktionen und das Teilen",
        manageAdvertTitle: "Werbung",
        manageAdvertSubtitle: "Personalisieren Sie Werbung und messen Sie deren Leistung",
        manageCancelButtonText: "Abbrechen",
        manageSaveButtonText: "Einstellungen speichern",
      }}
    >
      {children}
      <Toaster />
    </AnalyticsProvider>
  );
}
