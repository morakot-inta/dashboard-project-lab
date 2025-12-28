import SidePanel from "@/components/side-panel";

type Props = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: Readonly<Props>) {
  return (
    <div className="grid grid-cols-[250px_1fr] min-h-screen">
      <div className="bg-muted">
      <SidePanel />
      </div>
      <div className="m-4">
        <h1 className="text-4xl font-bold mb-4">Welcome back, User!</h1>
        {children}
        </div>
    </div>
  );
}
