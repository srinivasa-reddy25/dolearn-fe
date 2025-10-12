"use client"

import * as React from "react"
import {
  Home,
  FileText,
  Map,
  Briefcase,
  Users,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useAuth } from "@/lib/authProvider"
import { getUser } from "@/lib/api"

const navMain = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
    isActive: false,
  },
  {
    title: "Requirements",
    url: "/requirements",
    icon: FileText,
    isActive: false,
  },
  {
    title: "Roadmap",
    url: "/roadmap",
    icon: Map,
    isActive: false,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: Briefcase,
    isActive: false,
  },
  {
    title: "Skill Exchange",
    url: "/skill-exchange",
    icon: Users,
    isActive: false,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user: firebaseUser, loading: authLoading } = useAuth()
  const [userData, setUserData] = React.useState({
    name: "User",
    email: "user@example.com",
    avatar: "/avatars/user.jpg",
  })

  React.useEffect(() => {
    const fetchUserData = async () => {
      if (!authLoading && firebaseUser) {
        try {
          const response = await getUser()
          console.log("response", response.data)
          const userData = response.data
          if (userData) {
            setUserData({
              name: userData.data.name || "User",
              email: userData.data.email || "user@example.com",
              avatar: "/avatars/user.jpg",
            })
          }
        } catch (error) {
          console.error("Failed to fetch user data:", error)
          // Use Firebase user data as fallback
          if (firebaseUser.displayName || firebaseUser.email) {
            setUserData({
              name: firebaseUser.displayName || "User",
              email: firebaseUser.email || "user@example.com",
              avatar: "/avatars/user.jpg",
            })
          }
        }
      }
    }

    fetchUserData()
  }, [firebaseUser, authLoading])

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white font-orbitron font-bold text-sm">AI</span>
          </div>
          <div className="font-orbitron font-bold text-lg text-black group-data-[collapsible=icon]:hidden">
            Pathly AI
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
