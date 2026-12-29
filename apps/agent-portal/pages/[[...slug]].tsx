import { portalRegistry } from '../portal-registry';

/** Catch-all dynamic route: every URL is resolved from the configuration (routes + layouts), not from files. */
export default (await portalRegistry)?.PortalRenderer;

// TODO: getServerSideProps — session, permissions, resolvePortalData (see code-life portals).
