export type LogoProps = {
  /** Image URL (SVG or PNG), e.g. `/favicon.svg` from the app's `public` folder or a client-provided URL. */
  src: string;
  /** Accessible name, usually the product or tenant name. */
  alt: string;
  /** Height in px; width follows the image. */
  height?: number;
};
