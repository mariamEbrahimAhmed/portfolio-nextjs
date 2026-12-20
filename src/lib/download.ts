import "server-only";

/**
 * Serves a file stored elsewhere (Google Drive, a bucket…) from our own URL,
 * as a download with the name we choose. Use it in a route handler:
 *
 *   export const GET = () => fileDownload(downloads.cv);
 *
 * Browsers ignore `<a download="name">` for files on other sites, so passing the
 * file through our own route is the only way to control the saved file name.
 */
export async function fileDownload({ source, filename, type }: { source: string; filename: string; type?: string }) {
  const upstream = await fetch(source);
  if (!upstream.ok || !upstream.body) {
    return new Response("File not available", { status: 502 });
  }

  return new Response(upstream.body, {
    headers: {
      // Drive labels every file as a generic binary, so prefer the type we know
      "Content-Type": type ?? upstream.headers.get("content-type") ?? "application/octet-stream",
      // `filename` for old browsers, `filename*` for names with non-ASCII characters
      "Content-Disposition": `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
