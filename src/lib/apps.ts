import catalog from "../../data/catalog.snapshot.json";
import overlay from "./apps.overlay.json";

export type AppStatus = "live" | "pilot" | "soon";
export interface AppRow { name: string; branche: string; status: AppStatus; }
export interface Registry { featured: AppRow[]; total: number; branchen: number; }

interface CatalogItem { id: string; name: string; }
interface CatalogFile { items: CatalogItem[]; item_count: number; }
interface OverlayEntry { branche: string; status: AppStatus; order: number; }

export function buildRegistry(): Registry {
  const items = catalog as CatalogFile;
  const byId = new Map(items.items.map((i) => [i.id, i]));
  const ov = overlay as Record<string, OverlayEntry>;

  const featured: AppRow[] = Object.entries(ov)
    .filter(([id]) => byId.has(id))
    .sort((a, b) => a[1].order - b[1].order)
    .map(([id, m]) => ({ name: byId.get(id)!.name, branche: m.branche, status: m.status }));

  const branchen = new Set(Object.values(ov).map((m) => m.branche)).size;
  return { featured, total: items.item_count, branchen };
}
