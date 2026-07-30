import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loaduser } from "../../store/features/userSlice";
import { useNavigate } from "react-router-dom";
import {
  asyncdeleteuser,
  asynclogoutuser,
  asyncupdateuser,
} from "../../store/action/userActions";

const UserProfile = () => {
  const { user: users } = useSelector((state) => state.user);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      username: users?.username || "",
      email: users?.email || "",
      password: users?.password || "",
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const UpdateUserHandler = (user) => {
    dispatch(asyncupdateuser(users.id, user));
  };
  const DeleteHandler = () => {
    dispatch(asyncdeleteuser(users.id));
    navigate("/login");
  };
  const LogoutUserHandler = () => {
    dispatch(asynclogoutuser());
    navigate("/login");
  };
  return users ? (
    <div className="p-4">
      <h1 className="font-thin text-5xl text-gray-600">{users.username}</h1>
      <h1 className="font-thin text-xl  text-gray-600">{users.email}</h1>
      <hr className="my-10" />
      <form
        onSubmit={handleSubmit(UpdateUserHandler)}
        className="w-full flex flex-col justify-start items-start"
      >
        <input
          {...register("username")}
          className="mb-3 outline-0 border-b p-2 text-2xl"
          type="text"
          placeholder="Username"
        />
        <input
          {...register("email")}
          className="mb-3 outline-0 border-b p-2 text-2xl"
          type="email"
          placeholder="Email"
        />
        <input
          {...register("password")}
          className="mb-3 outline-0 border-b p-2 text-2xl"
          type="password"
          placeholder="Password"
        />
        <button className="mt-5 px-4 py-2 bg-blue-400 rounded"></button>
        <button
          type="button"
          onClick={LogoutUserHandler}
          className="mt-5 px-4 py-2 bg-blue-400 rounded"
          type="submit"
        >
          Logout User
        </button>
        <button
          type="button"
          onClick={DeleteHandler}
          className="mt-5 px-4 py-2 bg-blue-400 rounded"
          type="submit"
        >
          Update Profile
        </button>
      </form>
    </div>
  ) : (
    "Loading...."
  );
};

export default UserProfile;
