// Convierte enlaces de YouTube, TikTok o Instagram en una URL para <iframe>.
export type Embed = { plataforma: "youtube" | "tiktok" | "instagram" | "video"; src: string; vertical: boolean };

export function resolverVideo(url: string): Embed {
  const u = url.trim();
  let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i);
  if (m) {
    const corto = /shorts\//i.test(u);
    return { plataforma: "youtube", src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&playsinline=1`, vertical: corto };
  }
  m = u.match(/tiktok\.com\/(?:@[\w.-]+\/video|embed(?:\/v2)?|v)\/(\d+)/i);
  if (m) return { plataforma: "tiktok", src: `https://www.tiktok.com/embed/v2/${m[1]}`, vertical: true };
  m = u.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/i);
  if (m) {
    const tipo = m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase();
    return { plataforma: "instagram", src: `https://www.instagram.com/${tipo}/${m[2]}/embed`, vertical: true };
  }
  return { plataforma: "video", src: u, vertical: false };
}

export function esEnlaceSoportado(url: string) {
  return resolverVideo(url).plataforma !== "video";
}
