import { ScienceIcon } from '@/assets/iconts';

function Logo() {
  return (
    <div className="logo">
      <div className="logo--symbol">
        <ScienceIcon />
      </div>
      <div className="logo--text">
        <span>MDEV Character Catalog</span>
        <span>rickandmortyapi.com</span>
      </div>
    </div>
  );
}

export default Logo;
