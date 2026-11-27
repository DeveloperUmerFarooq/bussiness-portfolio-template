import { Typography } from '@mui/material';

interface Props {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  inverse?: boolean;
}

export function SectionHeading({ index, label, title, description, inverse = false }: Props) {
  return (
    <div className={`section-heading${inverse ? ' section-heading--inverse' : ''}`} data-scroll-item>
      <div>
        <p className="eyebrow">{index} / {label}</p>
        <Typography component="h2" className="section-heading__title">{title}</Typography>
      </div>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}
