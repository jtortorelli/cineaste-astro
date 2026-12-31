/** Heropatterns “flipped diamonds” — seamless 84×48 px tile. */
export const PATTERN_TILE_WIDTH_PX = 84;
export const PATTERN_TILE_HEIGHT_PX = 48;

const FLIPPED_DIAMONDS_PATH =
  "M0 0h12v6H0V0zm0 6h6v6H0V6zm6 6h6v6H6v-6zm12 0h6v6h-6v-6zm-6 6h6v6h-6v-6zm6 6h6v6h-6v-6zm0 6h12v6H18v-6z";

export function flippedDiamondsPatternImage(fillHex: string, opacity: number): string {
  const fill = fillHex.startsWith("#") ? fillHex.slice(1) : fillHex;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${PATTERN_TILE_WIDTH_PX}" height="${PATTERN_TILE_HEIGHT_PX}" viewBox="0 0 84 48">`,
    `<g fill-rule="evenodd">`,
    `<path fill="#${fill}" fill-opacity="${opacity}" d="${FLIPPED_DIAMONDS_PATH}"/>`,
    `<path fill="#${fill}" fill-opacity="${opacity}" transform="translate(42 24)" d="${FLIPPED_DIAMONDS_PATH}"/>`,
    `</g></svg>`,
  ].join("");
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}