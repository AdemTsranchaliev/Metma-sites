import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isR2Configured, presignR2Put, publicObjectUrl } from "@/lib/r2";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function extFor(type: string, fileName: string) {
  const fromName = fileName.includes(".")
    ? fileName.slice(fileName.lastIndexOf(".")).toLowerCase()
    : "";
  if (fromName && /^\.[a-z0-9]{1,8}$/.test(fromName)) return fromName;
  switch (type) {
    case "image/jpeg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "image/gif":
      return ".gif";
    case "image/svg+xml":
      return ".svg";
    case "video/mp4":
      return ".mp4";
    case "video/webm":
      return ".webm";
    case "video/quicktime":
      return ".mov";
    default:
      return "";
  }
}

/** Short-lived upload URL. The file goes from the browser straight to R2. */
export async function POST(request: NextRequest) {
  if (!isR2Configured()) {
    return NextResponse.json(
      { configured: false, error: "R2 не е конфигуриран" },
      { status: 501 },
    );
  }

  try {
    const body = (await request.json()) as {
      site?: string;
      fileName?: string;
      contentType?: string;
      sizeBytes?: number;
    };

    const contentType = String(body.contentType ?? "");
    const sizeBytes = Number(body.sizeBytes ?? 0);
    const isImage = IMAGE_TYPES.has(contentType);
    const isVideo = VIDEO_TYPES.has(contentType);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            "Разрешени са изображения (jpeg, png, webp, gif, svg) и видео (mp4, webm, mov).",
        },
        { status: 400 },
      );
    }

    const max = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (!Number.isFinite(sizeBytes) || sizeBytes <= 0 || sizeBytes > max) {
      return NextResponse.json(
        {
          error: isVideo
            ? "Видеото е твърде голямо (макс. 200 MB)."
            : "Файлът е твърде голям (макс. 8 MB).",
        },
        { status: 400 },
      );
    }

    const site = String(body.site ?? "De").replace(/[^a-zA-Z0-9_-]/g, "") || "De";
    const ext = extFor(contentType, String(body.fileName ?? ""));
    const key = `sites/${site}/${Date.now()}-${randomUUID().slice(0, 8)}${ext}`;
    const uploadUrl = await presignR2Put(key, contentType);

    return NextResponse.json({
      configured: true,
      uploadUrl,
      publicUrl: publicObjectUrl(key),
      key,
      contentType,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Неуспешен подпис";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
