import '../styles/globals.css'
export const metadata = { title: 'Movello', description: 'Movello – default build' }
export default function RootLayout({children}){
  return (<html lang="en"><body>{children}</body></html>)
}
