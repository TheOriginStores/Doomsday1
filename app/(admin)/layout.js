import './admin/admin.css';

export const metadata = {
  title: 'the origin. — Admin Orders',
};

export default function AdminLayout({ children }) {
  return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
