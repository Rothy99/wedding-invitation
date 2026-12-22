/// <reference types="vite/client" />

declare module 'virtual:full-image-album' {
  export interface FullImageAlbumEntry {
    filename: string;
    url: string;
  }

  export const fullImageAlbum: FullImageAlbumEntry[];
  export default fullImageAlbum;
}
