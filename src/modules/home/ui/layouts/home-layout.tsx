import { SidebarProvider } from "@/components/ui/sidebar";
import { HomeNavbar } from "../components/HomeNavbar";

interface LayoutProps {
  children: React.ReactNode;
}

export const HomeLayout = ({ children }: LayoutProps) => {
  return (
    <SidebarProvider>
      <div className="w-full">
        <HomeNavbar />
        <div className="">{children}</div>
      </div>
    </SidebarProvider>
  );
};
