import { lazy, Suspense } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Useinfiniteproduct from "../utils/Useinfiniteproduct";

const ProductTemplate = lazy(() => import("../components/ProductTemplate"));
const Products = () => {
  
  const {products,hasMore,fetchProducts} = Useinfiniteproduct();

  return (
    <InfiniteScroll
      dataLength={products.length}
      next={fetchProducts}
      hasMore={hasMore}
      loader={<p>Loading...</p>}
      endMessage={<p style={{ textAlign: "center" }}>All items loaded.</p>}
    >
      <div className="overflow-auto flex flex-wrap">
        {products.map((product) => (
          <Suspense
            key={product.id}
            fallback={
              <h1 className="text-center text-5xl text-yellow-500">
                LOADING...
              </h1>
            }
          >
            <ProductTemplate product={product} />
          </Suspense>
        ))}
      </div>
    </InfiniteScroll>
  );
};

export default Products;
