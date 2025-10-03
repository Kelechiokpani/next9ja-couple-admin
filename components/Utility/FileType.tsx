
export const mimeToExtension: { [key: string]: string } = {
    "image/jpeg": "jpeg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "image/bmp": "bmp",
    "image/webp": "webp",
};


export function getFileExtension(mimeType: string): string | null {
    return mimeToExtension[mimeType] || null;
}


export const mimeTypeExtension: { [key: string]: string } = {
    // Image MIME types
    "image/jpeg": "jpeg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "image/bmp": "bmp",
    "image/webp": "webp",

    // Video MIME types
    "video/mp4": "mp4",
    "video/quicktime": "mov",
    "video/x-msvideo": "avi",
    "video/x-ms-wmv": "wmv",
    "video/mpeg": "mpeg",
    "video/webm": "webm",
    "video/ogg": "ogv",
};


export function fileTypeExtension(mimeType: string): string | null {
    return mimeTypeExtension[mimeType] || null;
}
