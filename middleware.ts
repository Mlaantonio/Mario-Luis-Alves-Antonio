// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Puxa o usuário e a senha do arquivo .env
  const USUARIO = process.env.ADMIN_USER;
  const SENHA = process.env.ADMIN_PASS; 

  if (req.nextUrl.pathname.startsWith('/cadastro')) {
    const basicAuth = req.headers.get('authorization');

    if (basicAuth) {
      const authValue = basicAuth.split(' ')[1];
      const [user, pwd] = atob(authValue).split(':');

      // Compara os dados digitados com os dados do .env
      if (user === USUARIO && pwd === SENHA) {
        return NextResponse.next();
      }
    }

    return new NextResponse('Acesso negado. Autenticação necessária.', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Área Administrativa Segura"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/cadastro/:path*'],
};