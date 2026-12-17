type Props = {
  src: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
};

export default function Art({ src, x, y, w, h, className = '' }: Props) {
  return (
    <img
      className={`art ${className}`}
      src={src}
      alt=""
      style={{ left: x, top: y, width: w, height: h }}
    />
  );
}
