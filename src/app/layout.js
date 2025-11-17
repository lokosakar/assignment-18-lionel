import 'antd/dist/reset.css';
import './globals.css';

export const metadata = {
  title: 'Assignment 18',
  description: 'Tabs & Collapse with Ant Design',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
