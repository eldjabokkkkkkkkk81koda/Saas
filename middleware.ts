import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Proteger rota de dashboard exigindo token
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('auth_token');
    
    if (!token) {
      // Se não tem cookie rolando a sessão de login, devolve para a entrada
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Manda pro dashboard caso tente logar de novo tendo token
  if (request.nextUrl.pathname.startsWith('/login')) {
    const token = request.cookies.get('auth_token');
    if (token) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Configurado para checar dashboard e rota de login
  matcher: ['/dashboard/:path*', '/login'],
};
