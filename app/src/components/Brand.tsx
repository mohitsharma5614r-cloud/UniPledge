import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="up-brand" aria-label="UniPledge home">
      <span className="up-brand-mark"><Compass size={23} strokeWidth={1.6} aria-hidden="true" /></span>
      <span>UniPledge<span className="up-brand-dot">.</span></span>
    </Link>
  );
}
