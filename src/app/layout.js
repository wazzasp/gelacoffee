import './globals.css'; 

export const metadata = {
  title: 'GELACOFFEE - POS System',
  description: 'Gelato Berbahan Dasar Kopi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children} 
      </body>
    </html>
  );
}