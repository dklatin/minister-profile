import "./globals.css";
import Header from "@/components/Header";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="bg-[#0B5ED7] text-white text-center py-4">
          © {new Date().getFullYear()} Government of Sindh
        </footer>
      </body>
    </html>
  );
}
export const metadata = {
  title: "Mukesh Kumar Chawla | Minister Excise Sindh",
  description:
    "Official profile of Mr. Mukesh Kumar Chawla, Minister for Excise, Taxation & Narcotics Control, Government of Sindh",
};
