import { CloudSunIcon } from '@/helpers/icons';

function Logo() {
  return (
    <div className="logo">
      <div className="logo--symbol">
        <CloudSunIcon />
      </div>
      <div className="logo--text">
        <span>MDEV Weather</span>
        <span>Open-Meteo Forecast</span>
      </div>
    </div>
  );
}

export default Logo;
