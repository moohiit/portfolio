// Icon markup for the arcade's memory cards, which are built as an HTML
// string. Kept out of Icon.jsx so these logos load only with the arcade.
import { faAws, faCss3Alt, faJsSquare, faNodeJs } from "@fortawesome/free-brands-svg-icons";
import { BRANDS, brandPath, glyphKey } from "./Icon.jsx";

const ARCADE_BRANDS = { ...BRANDS, "fa-aws": faAws, "fa-css3-alt": faCss3Alt, "fa-js-square": faJsSquare, "fa-node-js": faNodeJs };

// Lucide "database" (ISC licence).
const DATABASE_SVG =
  '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>';

export function iconMarkup(name, color) {
  const key = glyphKey(name);
  const brand = ARCADE_BRANDS[key];
  let inner = "";
  if (brand) {
    const { w, h, d } = brandPath(brand);
    inner = `<svg viewBox="0 0 ${w} ${h}" width="1em" height="1em" fill="currentColor"><path d="${d}"/></svg>`;
  } else if (key === "fa-database") {
    inner = DATABASE_SVG;
  }
  return `<i class="ico" style="color:${color}" aria-hidden="true">${inner}</i>`;
}
