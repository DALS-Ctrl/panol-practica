export const metadata = { title: 'Pañol: retirar herramienta' };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 420, margin: '40px auto', padding: '0 16px' }}>
        {children}
      </body>
    </html>
  );
}
