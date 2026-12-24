import { CartIcon } from '@/assets/icons';

function Logo() {
  return (
    <div className="logo">
      <div className="logo--symbol">
        <CartIcon />
      </div>
      <div className="logo--text">
        <h1>MDEV Mini-shop</h1>
        <span>FakeStore API</span>
      </div>
    </div>
  );
}

export default Logo;
