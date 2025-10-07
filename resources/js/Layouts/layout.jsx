

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

export default function Layout({ children }) {
    return (
        <SidebarProvider
        style={{
            "--sidebar-width": "20rem",
            "--sidebar-width-mobile": "18rem",
        }}
        >
        <div className="flex min-h-screen w-screen">
            <AppSidebar/>
            <main className="flex-1 bg-gray-50">
                {children}
            </main>
        </div>
        </SidebarProvider>
    )
}
