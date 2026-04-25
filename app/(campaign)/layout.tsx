export default function CampaignLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <main id="main-content">{children}</main>
}
