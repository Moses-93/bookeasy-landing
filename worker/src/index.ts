export interface Env {
  VERCEL_ORIGIN: string;
}

const VERCEL_EXACT: ReadonlySet<string> = new Set([
  '/',
  '/en',
  '/uk',
  '/terms',
  '/privacy-policy',
  '/robots.txt',
  '/favicon.svg',
  '/og-image.png',
  '/badges/app-store-uk.svg',
  '/badges/app-store-en.svg',
  '/bookeasy-logo-180.png',
  '/bookeasy-logo-192.png',
  '/bookeasy-logo-512.png',
  '/analytics.png',
  '/booking-details.png',
  '/client-summary.png',
  '/day-calendar.png',
  '/master-expenses.png',
  '/master-schedule.png',
  '/master-services.png',
  '/master-storefront.png',
  '/online-section.png',
]);

function isVercelRoute(pathname: string): boolean {
  if (VERCEL_EXACT.has(pathname)) return true;
  if (pathname.startsWith('/m/')) return true;
  if (pathname.startsWith('/b/')) return true;
  if (pathname.startsWith('/en/m/') || pathname.startsWith('/uk/m/')) return true;
  if (pathname.startsWith('/en/b/') || pathname.startsWith('/uk/b/')) return true;
  if (pathname.startsWith('/_next/')) return true;
  return false;
}

type CloudflareRequest = Request & {
  cf?: {
    country?: string;
  };
};

const worker = {
  async fetch(request: CloudflareRequest, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (!isVercelRoute(url.pathname)) {
      return fetch(request);
    }

    const vercelTarget = new URL(url.pathname + url.search, env.VERCEL_ORIGIN);

    const headers = new Headers(request.headers);
    headers.set('Host', new URL(env.VERCEL_ORIGIN).host);
    headers.set('X-Forwarded-Host', url.host);
    headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));

    const clientCountry = request.cf?.country ?? request.headers.get('cf-ipcountry');
    if (clientCountry) {
      headers.set('X-Client-Country', clientCountry);
    }

    const response = await fetch(vercelTarget.toString(), {
      method: request.method,
      headers,
      body: request.body,
      redirect: 'manual',
    });

    const responseHeaders = new Headers(response.headers);
    const location = responseHeaders.get('Location');
    if (location) {
      const redirectUrl = new URL(location, env.VERCEL_ORIGIN);
      redirectUrl.host = url.host;
      redirectUrl.protocol = url.protocol;
      responseHeaders.set('Location', redirectUrl.toString());
    }

    responseHeaders.delete('x-vercel-id');
    responseHeaders.delete('x-vercel-cache');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  },
};

export default worker;
