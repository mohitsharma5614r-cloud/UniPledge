import { useState } from 'react';
import { Compass } from 'lucide-react';

export default function CampusImage({ src, lazy = false }: { src: string; lazy?: boolean }) {
  const [unavailable, setUnavailable] = useState(false);

  if (!src || unavailable) {
    return (
      <div className="up-campus-placeholder" aria-hidden="true">
        <Compass size={52} strokeWidth={0.85} />
      </div>
    );
  }

  return <img src={src} alt="" className="h-full w-full object-cover" loading={lazy ? 'lazy' : undefined} decoding="async" onError={() => setUnavailable(true)} />;
}
