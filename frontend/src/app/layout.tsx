import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CompanyProvider } from "@/context/CompanyContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "DealFlow — Explainable B2B Matchmaking Engine",
  description:
    "High-utility B2B matchmaking platform with hard-constraint verification, semantic normalization, and two-sided capacity discovery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#F8FAFC] dark:bg-[#090D16] text-[#0F172A] dark:text-slate-100">
        <ThemeProvider>
          <AuthProvider>
            <CompanyProvider>
              <AppShell>{children}</AppShell>
            </CompanyProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
