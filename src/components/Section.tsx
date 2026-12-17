import { CSSProperties, ReactNode } from 'react';

type Props = {
  id: string;
  height?: number;
  label: string;
  children: ReactNode;
};

export default function Section({ id, height = 750, label, children }: Props) {
  return (
    <section id={id} className={`section section--${id}`} aria-label={label}>
      <div className="stage" style={{ '--height': `${height}px` } as CSSProperties}>
        {children}
      </div>
    </section>
  );
}
