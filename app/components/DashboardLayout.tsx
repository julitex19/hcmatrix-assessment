
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
   <main className="h-dvh flex flex-col relative ">
    <Navbar />
     <div className="flex bg-gray-50 h-dvh flex-1 min-h-0">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        {/* Main content */}
        <main className="flex-1 p-6 min-h-0 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
   </main>
  );
}