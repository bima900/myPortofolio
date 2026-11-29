import order from '../realms/registry.js';

const base = new URL('../realms/', import.meta.url);
const ID_PATTERN = /^[a-z0-9-]+$/;

// Memuat manifest tiap realm. Realm yang rusak dilewati agar yang lain tetap jalan.
export async function loadRealms() {
  const results = await Promise.allSettled(order.map(async (id) => {
    if (!ID_PATTERN.test(id)) throw new Error(`id tidak valid: ${id}`);
    const folder = new URL(`${id}/`, base);
    const { default: manifest } = await import(new URL('manifest.js', folder).href);
    return {
      ...manifest,
      id,
      folder,
      icon: new URL(manifest.icon ?? 'island.svg', folder).href,
    };
  }));
  return results.flatMap((result, i) => {
    if (result.status === 'fulfilled') return [result.value];
    console.error(`Realm "${order[i]}" gagal dimuat:`, result.reason);
    return [];
  });
}
