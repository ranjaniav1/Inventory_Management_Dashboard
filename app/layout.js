import Topbar from "@/components/sidebar/TopBar";
import "./globals.css";
import Sidebar from "@/components/sidebar/Sidebar";
import { ThemeProvider } from "@/context/ThemeProvider";

export const metadata = {
  title: "Inventory Dashboard",
  description: "Inventory management system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>

          <Sidebar />
          <div className="flex flex-1 flex-col">
            <Topbar />
            <main className="flex-1  p-6">{children}</main>
          </div>     </ThemeProvider> </body>

    </html>
  );
}
