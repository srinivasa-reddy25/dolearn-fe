import { SidebarTrigger } from "@/components/ui/sidebar"

interface PageHeaderProps {
  title: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 bg-background border-b border-border">
      <div className="flex items-center gap-4 px-4">
        <SidebarTrigger className="-ml-1" />
        <div className="font-orbitron font-bold text-xl text-black">
          {title}
        </div>
      </div>
    </header>
  )
}
