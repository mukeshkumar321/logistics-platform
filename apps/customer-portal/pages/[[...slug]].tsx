import { portalRegistry } from '../portal-registry';

/** Catch-all dynamic route: every URL is resolved from the configuration (routes + layouts), not from files. */
export default (await portalRegistry)?.PortalRenderer;

// Server-side render so the real URL reaches the renderer.
// TODO: session, permissions, resolvePortalData (see code-life portals).
export const getServerSideProps = async () => ({ props: {} });
