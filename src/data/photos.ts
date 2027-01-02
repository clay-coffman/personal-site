import { readdirSync } from "node:fs";
import photosData from "./photos.json";

export interface Photo {
  id: string;
  url: string;
  caption: string | null;
  width: number;
  height: number;
  takenAt: string | null;
  year: number | null;
  latitude?: number;
  longitude?: number;
}

// Edited versions of RAW photos, named by photo id. They replace the synced
// preview on the site; photos.json stays as the Immich sync wrote it.
const edited = new Set(readdirSync("public/photos-edited"));

export const photos: Photo[] = (photosData as Photo[]).map((p) =>
  edited.has(`${p.id}.jpg`)
    ? { ...p, url: `${import.meta.env.SITE}/photos-edited/${p.id}.jpg` }
    : p,
);
