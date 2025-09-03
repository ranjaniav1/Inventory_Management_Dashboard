import Topbar from "@/components/sidebar/TopBar";
import "./globals.css";
import Sidebar from "@/components/sidebar/Sidebar";

export const metadata = {
  title: "Inventory Dashboard",
  description: "Inventory management system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Topbar />
          <main className="flex-1 bg-gray-50 p-6">{children}</main>
        </div>      </body>
    </html>
  );
}
