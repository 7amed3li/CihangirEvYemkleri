/**
 * Lightweight dish display helper for client components.
 * The server menu loader already merges every locale's name and
 * description into the item it sends, so the browser does not need
 * the full dish translation table to render a card or modal.
 */
export function getDishDisplay(
  item: {
    id: string;
    name?: any;
    description?: string;
    descriptions?: Record<string, string | undefined>;
  },
  locale: string
) {
  const loc = locale || "tr";

  // Main title is always Turkish.
  const turkishTitle =
    (typeof item.name === "object" ? item.name?.tr : null) ||
    (typeof item.name === "string" ? item.name : item.id);

  const localizedName =
    (typeof item.name === "object" ? item.name?.[loc] : null) || turkishTitle;

  const localizedDesc =
    item.descriptions?.[loc] ||
    item.description ||
    item.descriptions?.tr ||
    "";

  const formattedDesc =
    loc === "tr"
      ? localizedDesc
      : localizedDesc
      ? `${localizedName}: ${localizedDesc}`
      : localizedName;

  return { turkishTitle, localizedName, localizedDesc, formattedDesc };
}
