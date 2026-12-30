import { type NextRequest, NextResponse } from 'next/server';

export function middleware(_req: NextRequest) {
  // TODO: PATH_BASED rewrites and CSP nonce handling.
  return NextResponse.next();
}
