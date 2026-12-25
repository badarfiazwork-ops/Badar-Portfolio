import type { ReactNode } from "react";

type Props = { id: string; height: number; alt: string; sizes: string; priority?: boolean; children?: ReactNode };

/** A device frame around a real app screenshot from /public/screens. */
export function Phone({ id, height, alt, sizes, priority, children }: Props) {
  return (
    <div className="phone">
      <img
        src={`/screens/${id}-840.webp`}
        srcSet={`/screens/${id}-480.webp 480w, /screens/${id}-840.webp 840w`}
        sizes={sizes}
        width={840}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      {children}
    </div>
  );
}
