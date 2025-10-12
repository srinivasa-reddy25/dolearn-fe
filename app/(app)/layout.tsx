import { LayoutWrapper } from "@/components/layout-wrapper";

export default function SimpleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <LayoutWrapper>
        {children}
      </LayoutWrapper>
    </div>
  );
}
