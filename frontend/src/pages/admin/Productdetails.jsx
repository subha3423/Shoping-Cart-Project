import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  asyncdeleteproduct,
  asyncupdateproduct,
} from "../../store/action/productAction";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useSelector((state) => state.productReducer);
  const user = useSelector((state) => state.user?.user);
  const product = products?.find((item) => item.id == id);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      category: product?.category,
      description: product?.description,
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const UpdateProductHandler = (updatedProduct) => {
    dispatch(asyncupdateproduct(id, updatedProduct));
  };

  const deleteHandler = () => {
    dispatch(asyncdeleteproduct(id));
    navigate("/");
  };

  return product ? (
    <>
      <div className="w-full flex">
        <img className="w-1/2 h-1/2 object-cover" src={product.image} alt="" />
        <div className="px-3 w-1/2 h-1/2">
          <h1 className="font-thin text-5xl">{product.title}</h1>
          <h2 className="mb-5 text-2xl text-green-400">{product.price}</h2>
          <p className="mb-5">{product.description}</p>
          <button type="button">Add To Cart</button>
        </div>
      </div>
      <hr />
      {user && user?.isAdmin && (
        <form
          onSubmit={handleSubmit(UpdateProductHandler)}
          className="w-full flex flex-col justify-start items-start"
        >
          <input
            {...register("image")}
            className="mb-3 outline-0 border-b p-2 text-4xl"
            type="url"
            placeholder="enter image url"
          />
          <input
            {...register("title")}
            className="mb-3 outline-0 border-b p-2 text-4xl"
            type="text"
            placeholder="title"
          />

          <input
            {...register("price")}
            className="mb-3 outline-0 border-b p-2 text-4xl"
            type="number"
            placeholder="0.00"
          />
          <textarea
            {...register("description")}
            className="mb-3 outline-0 border-b p-2 text-4xl"
            placeholder="Enter Description Here"
          ></textarea>
          <input
            {...register("category")}
            className="mb-3 outline-0 border-b p-2 text-4xl"
            type="text"
            placeholder="category"
          />
          <button className="mt-5 px-4 py-2 bg-blue-400 rounded" type="submit">
            Update Product
          </button>
          <button
            type="button"
            onClick={deleteHandler}
            className="mt-5 px-4 py-2 bg-red-400 rounded"
          >
            Delete Product
          </button>
        </form>
      )}
    </>
  ) : (
    "Loading..."
  );
};

export default ProductDetails;
