import { UserRound } from 'lucide-react';

interface AccountAvatarProps {
  src?: string;
  name?: string;
  className?: string;
}

export default function AccountAvatar({ src, name, className = '' }: AccountAvatarProps) {
  const initials = name?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--up-periwinkle)] text-[var(--up-blue)] ${className}`}>
      {initials ? <span className="font-display text-3xl">{initials}</span> : <UserRound size={20} />}
      {src && <img key={src} src={src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true; }} />}
    </span>
  );
}
