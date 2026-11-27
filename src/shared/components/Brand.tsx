import { Link } from '@mui/material';

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? 'brand brand--footer' : 'brand'} href="#top" underline="none" color="inherit" aria-label="Northstar home">
      <span className="brand__mark" aria-hidden="true">✳</span> northstar<sup>®</sup>
    </Link>
  );
}
