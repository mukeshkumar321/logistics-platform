import { useRouter } from 'next/router';

/** Client-side navigation to a portal path (no full page reload). */
export const useNavigate = () => {
  const router = useRouter();
  const { prefix } = usePortalPath();
  return (path: string) => router.push(prefix + path);
};

/** Current page path without query string, hash or `PATH_BASED_PREFIX`, plus the prefix itself (for building links). */
export const usePortalPath = (): { path: string; prefix: string } => {
  const { asPath } = useRouter();
  // Inlined into the browser bundle by each app's next.config.js `env`.
  const prefix = process.env.PATH_BASED === 'true' ? (process.env.PATH_BASED_PREFIX ?? '') : '';
  const path = (asPath.split(/[?#]/)[0].replace(prefix, '') || '/').replace(/\/$/, '') || '/';
  return { path, prefix };
};
