import axios from "../../api/axiousconfig";
import { loadproduct } from "../features/productSlice";

export const asyncloadproduct = () => async (dispatch, _getState) => {
  try {
    const { data } = await axios.get("/products");
    console.log("asyncloadproduct fetched data:", data);
    dispatch(loadproduct(data));
  } catch (error) {
    console.log(error);
  }
};
export const asynccreateproduct = (product) => async (dispatch, _getState) => {
  try {
    await axios.post("/products", product);
    dispatch(asyncloadproduct());
  } catch (error) {
    console.log(error);
  }
};

export const asyncupdateproduct = (id,product) => async (dispatch, _getState) => {
  try {
    await axios.patch("/products/"+id, product);
    dispatch(asyncloadproduct());
  } catch (error) {
    console.log(error);
  }
};

export const asyncdeleteproduct = (id) => async (dispatch, _getState) => {
  try {
    await axios.delete("/products/"+id);
    dispatch(asyncloadproduct());
  } catch (error) {
    console.log(error);
  }
};
