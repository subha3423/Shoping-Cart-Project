import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/action/userActions";
import { useDispatch, useSelector } from "react-redux";

const ProductTemplate = ({ product }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.user);
  const image = product.image || product.Image || "";
  const price = product.price ?? product.Price;
  const description =
    product.description || product.Description || "";
  const AddToCartHandler = (product) => {
    if (!currentUser?.cart) return;
    const copyUser = {
      ...currentUser,
      cart: [...(currentUser.cart || [])],
    };
    const existingIndex = copyUser.cart.findIndex(
      (c) => c?.product?.id == product.id,
    );

    if (existingIndex == -1) {
      copyUser.cart.push({ product, quantity: 1 });
    } else {
      copyUser.cart[existingIndex] = {
        product,
        quantity: copyUser.cart[existingIndex].quantity + 1,
      };
    }

    dispatch(asyncupdateuser(copyUser.id, copyUser));
  };

  return (
    <div className="w-[31%] h-[50%] mr-3 mb-3 border shadow" key={product.id}>
      <img className="w-ful h-[30vh] object-cover" src={image} alt="" />
      <h1>{product.title}</h1>
      <small>{description.slice(0, 100)}...</small>
      <div className="p-3 mt-3 flex justify-between items-center gap-3">
        <p>${price}</p>
        <button onClick={() => AddToCartHandler(product)}>Add to cart</button>
      </div>
      <Link className="block m-auto w-1/2" to={`/product/${product.id}`}>
        More Info
      </Link>
    </div>
  );
};

export default ProductTemplate;
