import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname === '/Formulario') {
    const url = request.nextUrl.clone();
    url.pathname = '/formulario';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/Formulario'],
};
