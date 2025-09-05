import Topbar from "@/components/sidebar/TopBar";
import "./globals.css";
import { ClientWrapper } from "@/context/ClientWrapper";
import Sidebar from "@/components/sidebar/Sidebar";

export const metadata = {
  title: "Inventory Dashboard",
  description: "Inventory management system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <ClientWrapper>
          <Sidebar />
          <div className="flex flex-1 flex-col  ">
            <Topbar />
            <main className="container mx-auto px-6 py-6">{children}</main>
          </div>
        </ClientWrapper>

      </body>
    </html>
  );
}
