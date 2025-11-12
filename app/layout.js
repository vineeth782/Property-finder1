// app/layout.js
import './globals.css'

export const metadata = {
  title: 'Property Finder',
  description: 'Find stays on an interactive map',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Property Finder',
    description: 'Find stays on an interactive map',
    images: ['/images/og-default.jpg']
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div style={{ minHeight: '100vh' }}>{children}</div>
      </body>
    </html>
  )
}
