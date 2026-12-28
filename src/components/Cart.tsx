import Badge from './Badge';
import Card from './Card';
import Image from './Image';
import Button from './Button';
import { CloseIcon } from '@/assets/icons';
import { formatCents, formatPrice, toCents } from '@/helper/price';

const SAMPLE_CARTS = [
  {
    id: 1,
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 100,
  },
  {
    id: 2,
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 100,
  },
];
function Cart() {
  const overallPrice = formatCents(
    SAMPLE_CARTS.reduce((acc, elem) => toCents(elem.price) + acc, 0),
  );
  return (
    <Card size="big" className="cart">
      <div className="cart__header">
        <h3>Your cart</h3>
        <Badge status="primary">{2} items</Badge>
      </div>
      <div className="cart__items">
        {SAMPLE_CARTS.map((item) => (
          <CartItem key={item.id} data={item} />
        ))}
      </div>
      <div className="cart__footer">
        <h3>Total</h3>
        <h4>{overallPrice}</h4>
      </div>
    </Card>
  );
}

const CartItem = ({ data }: { data: (typeof SAMPLE_CARTS)[number] }) => {
  return (
    <div className="cart__items__item">
      <div className="cart__items__item--upper">
        <Image alt={data.title} src={data.image} loading="lazy" />
        <div>
          <p>{data.title}</p>
          <span>{formatPrice(data.price)} each</span>
        </div>
        <Button type="secondary">
          <CloseIcon />
        </Button>
      </div>
      <div className="cart__items__item--bottom">
        <div className="cart__items__item--bottom__counter">
          <Button type="secondary">-</Button>
          <span>{0}</span>
          <Button type="secondary">+</Button>
        </div>
        <h4>{formatPrice(data.price)}</h4>
      </div>
    </div>
  );
};

export default Cart;
