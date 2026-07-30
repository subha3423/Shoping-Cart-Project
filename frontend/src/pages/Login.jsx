import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { asyncloginuser } from "../store/action/userActions";
import { useDispatch } from "react-redux";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginHandler = async (credentials) => {
    await dispatch(asyncloginuser(credentials));
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit(loginHandler)}
      className="flex flex-col w-1/2 justify-start items-start"
    >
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
      <button className="mt-5 px-4 py-2 bg-blue-900 rounded" type="submit">
        Login As User
      </button>
      <p className="mt-5">
        Dont have An Account?
        <Link className="text-blue-400" to="/register">
          Register
        </Link>
      </p>
    </form>
  );
};

export default Login;
