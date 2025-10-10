import { Calendar, Home, Inbox, Search, Settings, LayoutDashboard, DollarSign, ArrowLeftRight, ChartColumn, Tags } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { usePage } from "@inertiajs/react"
import NavLink from "@/components/NavLink";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: '/dashboard',
    icon: LayoutDashboard,
    active: 'dashboard'
  },
  {
    title: "Transactions",
    url: route('transaction.index'),
    icon: ArrowLeftRight ,
    active: 'transaction.index'
  },
  {
    title: "Reports",
    url: route('report.index'),
    icon: ChartColumn,
    active: 'report.index'
  },
  {
    title: "Categories",
    url: route('category.index'),
    icon: Tags,
    active: 'category.index'
  },
  {
    title: "Settings",
    url: route('profile.edit'),
    icon: Settings,
    active: 'profile.edit'
  },

]

export function AppSidebar() {
    const { url } = usePage();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="font-bold text-2xl p-10">
            <DollarSign size={200} strokeWidth={3} className="text-green-500" />
            Finance Tracker
          </SidebarGroupLabel>
          <SidebarGroupContent >
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                        key={item.title}
                        href={item.url}
                        active={route().current(item.active) === true}
                    >

                      <item.icon />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  )
}
