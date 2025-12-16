import { XMLParser } from "fast-xml-parser";
import { Game } from "../types/Game";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
});

export async function searchGames(
  query: string,
  retries = 3
): Promise<Game[]> {
  if (!query) return [];

  const url = `https://api.boardgamegeek.com/xmlapi2/search?query=${encodeURIComponent(
    query
  )}&type=boardgame`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  let response;
  try {
    response = await fetch(url, {
      headers: { "User-Agent": "boardgame-app/1.0 (student project)" },
      signal: controller.signal,
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) return [];

  const xmlText = await response.text();
  const json = parser.parse(xmlText);
  const items = json.items?.item;

  if ((!items || items.length === 0) && retries > 0) {
    return new Promise((resolve) => {
      setTimeout(async () => {
        const result = await searchGames(query, retries - 1);
        resolve(result);
      }, 2000);
    });
  }

  if (!items) return [];

  const list = Array.isArray(items) ? items : [items];

  return list.map((item: any) => {
    const name = Array.isArray(item.name)
      ? item.name.find((n: any) => n.type === "primary")?.value
      : item.name?.value;

    return {
      id: item.id,
      name: name ?? "Unknown",
      year: item.yearpublished?.value,
    };
  });
}
