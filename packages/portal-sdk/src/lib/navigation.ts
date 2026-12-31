import { useRouter } from 'next/router';

export const useNavigate = () => {
  const router = useRouter();
  const { prefix } = usePortalPath();
  return (path: string) => router.push(prefix + path);
};

export const usePortalPath = (): { path: string; prefix: string } => {
  const { asPath } = useRouter();
  const prefix =
    process.env.PATH_BASED === 'true'
      ? (process.env.PATH_BASED_PREFIX ?? '')
      : '';
  const path =
    (asPath.split(/[?#]/)[0].replace(prefix, '') || '/').replace(/\/$/, '') ||
    '/';
  return { path, prefix };
};
