import axios from "../../api/axiousconfig";
import { loaduser, removeuser } from "../features/userSlice";
import { asyncloadproduct } from "./productAction";

export const asynccurrentuser = () => async (dispatch, _getState) => {
  try {
    const storedUser = localStorage.getItem("User");
    const user =
      storedUser && storedUser !== "null" ? JSON.parse(storedUser) : null;
    if (user) dispatch(loaduser(user));
    else console.log("user not found");
  } catch (error) {
    console.log(error);
  }
};

export const asynclogoutuser = () => async (dispatch, _getState) => {
  try {
    localStorage.setItem("User", null);
    dispatch(removeuser());
    console.log("User Logged Out");
  } catch (error) {
    console.log(error);
  }
};

export const asyncloginuser = (user) => async (dispatch, _getState) => {
  try {
    const { data } = await axios.get(
      `/users?email=${encodeURIComponent(user.email)}&password=${encodeURIComponent(user.password)}`,
    );
    const accounts = data.filter((u) => u.username && u.email);
    if (!accounts.length) return;
    const account = accounts.find((u) => u.isAdmin) ?? accounts[0];
    localStorage.setItem("User", JSON.stringify(account));
    dispatch(loaduser(account));
  } catch (error) {
    console.log(error);
  }
};

export const asyncregisteruser = (user) => async (_dispatch, _getState) => {
  try {
    const res = await axios.post("/users", user);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
export const asyncupdateuser = (id, user) => async (dispatch, _getState) => {
  try {
    const { data } = await axios.patch(`/users/${id}`, user);
    localStorage.setItem("User", JSON.stringify(data));
    dispatch(loaduser(data));
  } catch (error) {
    console.log(error);
  }
};

export const asyncdeleteuser = (id) => async (dispatch, _getState) => {
  try {
    await axios.delete("/users/"+id);
    dispatch(asyncloadproduct());
  } catch (error) {
    console.log(error);
  }
};
