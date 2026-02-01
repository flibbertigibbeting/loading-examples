export const metadata = {
  title: 'Loading Message Examples',
  description: 'Examples of @flibbertigibbeting/loading-message',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
        {children}
      </body>
    </html>
  )
}
