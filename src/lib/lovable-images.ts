/**
 * Lovable-hosted images (property tour, partnership, Who's Who) are stored as
 * `.asset.json` stubs pointing at `/__l5e/...` — those URLs only work on Lovable's
 * preview host, not on localhost or most production hosts.
 *
 * Add the real files to `src/assets/` (export from Lovable or re-download the project),
 * then switch the imports below to:
 *   - dennis-property-tour.webp
 *   - dennis-shariar.webp
 *   - dennis-whoswho.png
 */
import dennisPortrait from "@/assets/dennis-portrait.jpg";

export const dennisTourImage = dennisPortrait;
export const dennisShariarImage = dennisPortrait;
export const dennisWhosWhoImage = dennisPortrait;
