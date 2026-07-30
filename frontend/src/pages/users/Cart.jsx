import { useDispatch, useSelector } from "react-redux";
import { asyncupdateuser } from "../../store/action/userActions";

const Cart = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.user);

  const increaseQuantityHandler = (index) => {
    if (!currentUser) return;

    const copyUser = { ...currentUser, cart: [...(currentUser.cart || [])] };
    copyUser.cart[index] = {
      ...copyUser.cart[index],
      quantity: (copyUser.cart[index].quantity || 0) + 1,
    };

    dispatch(asyncupdateuser(copyUser.id, copyUser));
  };

  const decreaseQuantityHandler = (index) => {
    if (!currentUser) return;

    const copyUser = { ...currentUser, cart: [...(currentUser.cart || [])] };

    if ((copyUser.cart[index]?.quantity || 0) > 1) {
      copyUser.cart[index] = {
        ...copyUser.cart[index],
        quantity: copyUser.cart[index].quantity - 1,
      };
    } else {
      copyUser.cart.splice(index, 1);
    }

    dispatch(asyncupdateuser(copyUser.id, copyUser));
  };

  const cartItems = (currentUser?.cart || []).map((c, index) => (
    <li
      className="flex items-center justify-between mb-10 bg-gray-700 p-2 rounded"
      key={c.product?.Id || c.product?.id || index}
    >
      <img
        className="mr-10 w-[7vmax] h-[7vmax] object-cover"
        src={c.product?.image}
        alt=""
      />
      <span>{c.product?.title}</span>
      <span>{c.product?.price}</span>
      <p>
        <button onClick={() => decreaseQuantityHandler(index)} className="text-xl">
          -
        </button>
        <span className="mx-3 p-1 rounded bg-gray-700">{c.quantity}</span>
        <button onClick={() => increaseQuantityHandler(index)} className="text-lg">
          +
        </button>
      </p>
    </li>
  ));

  return <ul>{cartItems}</ul>;
};

export default Cart;
