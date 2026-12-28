import type {
  ErrorResponse,
  ProductDetailSuccessResponse,
  ProductsResponse,
  ProductsSuccessResponse,
} from '@/types/api-types';
import useProducts from './useProducts';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import { NoCloudIcon } from '@/assets/icons';
import Skeleton from '@/components/Skeleton';
import Image from '@/components/Image';
import Button from '@/components/Button';
import { formatPrice } from '@/helper/price';
import { useCartStore } from '@/store/cart';

const isEmpty = (data: ProductsResponse | null) => {
  return !data;
};

const isError = (data: ProductsResponse) => {
  return 'error' in data;
};

function Products() {
  const { fetching, data } = useProducts();
  return (
    <div className="products">
      <ProductsHeader data={data} />
      {fetching ? (
        <LoadingProductsList />
      ) : isEmpty(data) ? (
        <EmptyProductsList />
      ) : isError(data) ? (
        <ErrorProductsList data={data} />
      ) : (
        <SuccessProductsList data={data} />
      )}
    </div>
  );
}

const ProductsHeader = ({ data }: { data: ProductsResponse | null }) => {
  const isSuccess = !!data && 'length' in data;
  return (
    <div className="products__header">
      <h3>Everyday essentials</h3>
      <span>{isSuccess ? `${data.length} items` : null}</span>
    </div>
  );
};

const EmptyProductsList = () => {
  return (
    <Card bgColor="primary" className="products__list--empty">
      <Badge status="secondary" className="products__list--empty__badge--icon">
        <NoCloudIcon />
      </Badge>

      <h3>Products page is empty</h3>
      <p>
        Plz click for an character, and it loads the products page. If something wrong with loading
        data, plz check your network
      </p>
    </Card>
  );
};

const LoadingProductsList = () => {
  return (
    <div className="products__list--loading">
      {Array.from({ length: 20 }).map((_, i) => (
        <Card key={i} bgColor="primary" className="products__list--success__card">
          <Skeleton
            style={{
              height: 60,
              width: 60,
            }}
          />
          <div className="products__list--success__card__details">
            <Skeleton style={{ width: 122, height: 22 }} />
            <div className="products__list--success__card__details__inline">
              <Skeleton style={{ width: 58, height: 20 }} />
              <Skeleton style={{ width: 54, height: 20 }} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

const ErrorProductsList = ({ data }: { data: ErrorResponse }) => {
  return (
    <Card size="big" className="products__list--error">
      <Badge status="error" className="products__list--error__badge--icon">
        <NoCloudIcon />
      </Badge>
      <Badge status="error" className="products__list--error__badge--name">
        {String(data.message)}
      </Badge>

      <h3>Could find products</h3>
      <p>MDEV Mini-shop returned an error response while fetching the products api.</p>
    </Card>
  );
};

const SuccessProductsList = ({ data }: { data: ProductsSuccessResponse }) => {
  return (
    <div className="products__list--success">
      {data.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
};

const Product = ({ product }: { product: ProductDetailSuccessResponse }) => {
  const alreadyAdded = useCartStore((state) =>
    state.products.some((elem) => elem.id === product.id),
  );
  const addProduct = useCartStore((store) => store.addProduct);
  const removeProduct = useCartStore((store) => store.removeProduct);

  const handleAction = () => {
    if (!alreadyAdded) {
      return addProduct({ ...product, overallPrice: product.price, count: 1 });
    }

    removeProduct(product.id);
  };

  return (
    <Card bgColor="primary" className="products__list--success__card">
      <Image alt={product.title} src={product.image} />
      <div className="products__list--success__card__details">
        <h3>{product.title}</h3>
        <div className="products__list--success__card__details__inline">
          <h4>{formatPrice(product.price)}</h4>
          <Badge status={'primary'}>{product.category}</Badge>
        </div>
        <Button
          type="primary"
          size="big"
          className={`products__list--success__card__details__action${alreadyAdded ? '--active' : ''}`}
          onClick={handleAction}
        >
          {alreadyAdded ? 'Remove from cart' : 'Add to cart'}
        </Button>
      </div>
    </Card>
  );
};

export default Products;
