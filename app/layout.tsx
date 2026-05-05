import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Async Standup Tracker — Automatic Progress Tracking for Remote Teams',
  description: 'Collect async standup updates via Slack or email. AI parses blockers, dependencies, and velocity trends so engineering managers stay in sync without meetings.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3e5af877-6e0d-4e1e-bb7e-569fbf1dd67b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
