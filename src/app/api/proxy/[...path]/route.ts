const API_URL =
    process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const HOP_BY_HOP_HEADERS = new Set([
    'connection',
    'keep-alive',
    'proxy-authenticate',
    'proxy-authorization',
    'te',
    'trailer',
    'transfer-encoding',
    'upgrade',
    'host',
    'content-length',
]);

function buildTargetUrl(requestUrl: string, path: string[]) {
    const sourceUrl = new URL(requestUrl);
    const base = API_URL.replace(/\/+$/, '');
    const target = new URL(`${base}/${path.join('/')}`);
    target.search = sourceUrl.search;
    return target;
}

async function proxyRequest(request: Request, path: string[]) {
    const targetUrl = buildTargetUrl(request.url, path);
    const headers = new Headers(request.headers);
    HOP_BY_HOP_HEADERS.forEach((name) => headers.delete(name));

    const method = request.method.toUpperCase();
    const body =
        method === 'GET' || method === 'HEAD' ? undefined : await request.arrayBuffer();

    const response = await fetch(targetUrl.toString(), {
        method,
        headers,
        body,
        redirect: 'manual',
    });

    const responseHeaders = new Headers(response.headers);
    HOP_BY_HOP_HEADERS.forEach((name) => responseHeaders.delete(name));

    return new Response(response.body, {
        status: response.status,
        headers: responseHeaders,
    });
}

type RouteParams = { params: Promise<{ path?: string[] }> };

export async function GET(request: Request, { params }: RouteParams) {
    const { path } = await params;
    return proxyRequest(request, path ?? []);
}

export async function POST(request: Request, { params }: RouteParams) {
    const { path } = await params;
    return proxyRequest(request, path ?? []);
}

export async function PUT(request: Request, { params }: RouteParams) {
    const { path } = await params;
    return proxyRequest(request, path ?? []);
}

export async function PATCH(request: Request, { params }: RouteParams) {
    const { path } = await params;
    return proxyRequest(request, path ?? []);
}

export async function DELETE(request: Request, { params }: RouteParams) {
    const { path } = await params;
    return proxyRequest(request, path ?? []);
}
