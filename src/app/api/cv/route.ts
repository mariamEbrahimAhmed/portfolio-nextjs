import { downloads } from "@/lib/site";
import { fileDownload } from "@/lib/download";

/** GET /api/cv: the CV as a download named after me (see `downloads.cv` in site.ts) */
export const GET = () => fileDownload(downloads.cv);
