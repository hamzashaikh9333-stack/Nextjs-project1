import AuthNav from '@/components/AuthNav'
import React from 'react'

const layout = ({ children }) => {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div>
          <AuthNav />
        </div>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  )
}

export default layout
