import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link } from "react-router-dom";
import { asyncregisteruser } from "../store/action/userActions";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const RegisterHandler = (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    user.cart = [],
    dispatch( asyncregisteruser(user));
    navigate("/login");
  };

  return (
    <form
      onSubmit={handleSubmit(RegisterHandler)}
      className="flex flex-col w-1/2 justify-start items-start"
    >
      <input
        {...register("username")}
        className="mb-3 outline-0 border-b p-2 text-4xl"
        type="text"
        placeholder="subha ghosh"
      />
      <input
        {...register("email")}
        className="mb-3 outline-0 border-b p-2 text-4xl"
        type="email"
        placeholder="sg7525704@gmail.com"
      />
      <input
        {...register("password")}
        className="mb-3 outline-0 border-b p-2 text-4xl"
        type="password"
        placeholder="*******"
      />
      <button className="mt-5 px-4 py-2 bg-blue-900 rounded" type="submit">Register As User</button>
      <p className="mt-5">
        Already have An Account <Link className="text-blue-400" to="/login">Login</Link>
      </p>
    </form>
  );
};

export default Register;
