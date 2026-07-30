import { nanoid } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { asynccreateproduct } from "../../store/action/productAction";

const CreateProduct = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const CreateProductHandler = (product) => {
    product.id = nanoid();
    console.log(product)
   dispatch(asynccreateproduct(product));
   navigate("/products")
  };

  return (
    <form
      onSubmit={handleSubmit(CreateProductHandler)}
      className="flex flex-col w-1/2 justify-start items-start"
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
        type="number"
        placeholder="Enter Description Here"
      ></textarea>
      <input
        {...register("category")}
        className="mb-3 outline-0 border-b p-2 text-4xl"
        type="text"
        placeholder="category"
      />
      <button className="mt-5 px-4 py-2 bg-blue-900 rounded" type="submit">
        Create Product
      </button>
    </form>
  );
};

export default CreateProduct;
