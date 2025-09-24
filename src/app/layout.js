import { Inter } from 'next/font/google';
import ClientLayout from './ClientLayout'
import '@/styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Game Items Webstore',
  description: 'Purchase in-game items for your favorite games',
  openGraph: {
    images: [
      {
        url: '/images/logo.png', // Update with your actual thumbnail path
        width: 260,
        height: 260,
        alt: 'Game Items Webstore Thumbnail',
      },
    ],
  }
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <head>
      </head>
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}