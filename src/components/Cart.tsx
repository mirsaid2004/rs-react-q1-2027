import Badge from './Badge';
import Card from './Card';
import Image from './Image';
import Button from './Button';
import { CloseIcon } from '@/assets/icons';
import { formatPrice, toCents } from '@/helper/price';
import { useCartStore, type CartState } from '@/store/cart';
import { memo } from 'react';

function Cart() {
  const products = useCartStore((store) => store.products);

  if (!products?.length) return null;

  const { overallPrice, overallQuantity } = products.reduce(
    (acc, elem) => ({
      overallQuantity: elem.count + acc.overallQuantity,
      overallPrice: toCents(elem.overallPrice) + acc.overallPrice,
    }),
    { overallPrice: 0, overallQuantity: 0 },
  );

  return (
    <Card size="big" className="cart">
      <div className="cart__header">
        <h3>Your cart</h3>
        <Badge status="primary">{overallQuantity} items</Badge>
      </div>
      <div className="cart__items">
        {products.map((item) => (
          <CartItem key={item.id} data={item} />
        ))}
      </div>
      <div className="cart__footer">
        <h3>Total</h3>
        <h4>{formatPrice(overallPrice)}</h4>
      </div>
    </Card>
  );
}

const CartItem = memo(({ data }: { data: CartState['products'][number] }) => {
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const removeProduct = useCartStore((state) => state.removeProduct);

  return (
    <div className="cart__items__item">
      <div className="cart__items__item--upper">
        <Image alt={data.title} src={data.image} loading="lazy" />
        <div>
          <p>{data.title}</p>
          <span>{formatPrice(data.price)} each</span>
        </div>
        <Button
          type="secondary"
          aria-label={`Remove product ${data.title}`}
          onClick={() => removeProduct(data.id)}
        >
          <CloseIcon />
        </Button>
      </div>
      <div className="cart__items__item--bottom">
        <div className="cart__items__item--bottom__counter">
          <Button
            type="secondary"
            aria-label={`Decrement product: ${data.title}`}
            onClick={() => decrement(data.id)}
          >
            -
          </Button>
          <span>{data.count}</span>
          <Button
            type="secondary"
            aria-label={`Increment product: ${data.title}`}
            onClick={() => increment(data.id)}
          >
            +
          </Button>
        </div>
        <h4>{formatPrice(data.overallPrice)}</h4>
      </div>
    </div>
  );
});

CartItem.displayName = 'CartItem';

export default Cart;
