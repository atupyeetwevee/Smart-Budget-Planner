// import { SearchForm } from "@/components/search-form";
// import { VersionSwitcher } from "@/components/version-switcher";
import LogoutPage from "@/authpages/LogoutPage";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useLogOut } from "@/hooks/useAuth";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

// This is sample data.
const data = {
  navMain: [
    {
      title: "SMART BUDGET PLANNER",
      url: "#",
      items: [
        {
          title: "Overview",
          url: "/",
          icon: "mdi:home",
        },
        {
          title: "Income & Expenses Management",
          url: "/income&expenses",
          icon: "mdi:wallet",
        },
        {
          title: "Savings & Goals Management",
          url: "/savings",
          icon: "mdi:piggy-bank",
        },
        {
          title: "Budget Management",
          url: "/budget",
          icon: "mdi:coins",
        },
        {
          title: "Financial Report",
          url: "/report",
          icon: "mdi:folder",
        },
        {
          title: "Settings",
          url: "/settings",
          icon: "mdi:settings",
        },
        // {
        //   title: "LogOut",
        //   url: "/login",
        //   icon: "streamline:logout-1-solid",
        // },
      ],
    },
  ],
};

function AppSidebar({ ...props }) {
  const navigate = useNavigate();
  const { mutate: logout, isPending } = useLogOut();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>{/* <TeamSwitcher items={data.items} /> */}</SidebarHeader>
      <SidebarContent>
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title} className="">
            <div className="flex justify-between">
              <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-lg tracking-tighter">
                {item.title}
              </SidebarGroupLabel>
              <SidebarTrigger className="" />
            </div>

            <SidebarGroupContent>
              <SidebarMenu className="py-8">
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={item.isActive}>
                      <a
                        href={item.url}
                        className="flex gap-2 items-center w-full"
                      >
                        <Icon icon={item.icon} /> {item.title}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              disabled={isPending}
              tooltip="Logout"
            >
              <Icon icon="streamline:logout-1-solid" width="22" />
              <span>{isPending ? "Logging out..." : "Logout"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

export default AppSidebar;
