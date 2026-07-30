import axios from "../api/axiousconfig";
import { loadlazyproduct } from "../store/features/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 12;

const Useinfiniteproduct = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.productReducer);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);

  const fetchProducts = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;
    try {
      const page = Math.floor(products.length / PAGE_SIZE) + 1;
      const { data: body } = await axios.get(
        `/products?_page=${page}&_per_page=${PAGE_SIZE}`,
      );
      const batch = Array.isArray(body) ? body : body.data;
      if (!batch?.length) {
        setHasMore(false);
        return;
      }
      dispatch(loadlazyproduct(batch));
      const more = Array.isArray(body) ? false : body.next != null;
      setHasMore(more);
    } catch (error) {
      console.log(error);
      setHasMore(false);
    } finally {
      loadingRef.current = false;
    }
  }, [dispatch, hasMore, products.length]);

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  return { products, hasMore, fetchProducts };
};

export default Useinfiniteproduct;
