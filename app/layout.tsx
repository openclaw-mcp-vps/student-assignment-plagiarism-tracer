import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PlagTrace — Trace Assignment Plagiarism to Original Sources',
  description: 'Goes beyond detection to show educators exactly where students copied content from, with visual similarity maps and source attribution.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="397a668b-3a10-426e-94c2-8eca655032fc"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
