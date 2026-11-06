import './globals.css'; // Seu antigo App.css
import './index.css';   // Seu arquivo de variáveis e Dark Mode

export const metadata = {
  title: 'portfolio-mario',
  description: 'Currículo Mario Coldor',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Recriamos o container do Vite para o CSS continuar funcionando perfeitamente */}
        <div id="root">
          {children}
        </div>
      </body>
    </html>
  )
}