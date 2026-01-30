import { Sidebar } from '../components';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-100 w-screen h-screen antialiased text-slate-300 selection:bg-blue-600 selection:text-white">
      <div className="flex">
        <Sidebar />

        <div className="ml-64 w-full h-screen overflow-y-auto text-slate-900 p-4">{children}</div>
      </div>
    </div>
  );
}
