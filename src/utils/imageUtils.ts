/**
 * Fixes image URLs that are missing the protocol
 * @param url - The image URL to fix
 * @returns Fixed URL with https:// protocol
 */
export const fixImageUrl = (url: string): string => {
    if (!url) return "https://via.placeholder.com/300";

    // If URL already has a protocol, return as is
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    // If URL starts with //, add https:
    if (url.startsWith("//")) {
        return `https:${url}`;
    }

    // Otherwise, add https://
    return `https://${url}`;
};

/**
 * Fixes an array of image URLs
 * @param urls - Array of image URLs to fix
 * @returns Array of fixed URLs
 */
export const fixImageUrls = (urls: string[]): string[] => {
    if (!urls || !Array.isArray(urls)) return [];
    return urls.map(fixImageUrl);
};
