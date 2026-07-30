import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import { lazy } from "react";
import UnAuthWraper from "./UnAuthWraper";
const Home = lazy(() => import("../pages/Home"))
const Products = lazy(() => import("../pages/Products"))
const Login = lazy(() => import("../pages/Login"))
const Register = lazy(() => import("./Register"))
const CreateProduct = lazy(() => import("../pages/admin/CreateProduct"))
const ProductDetails = lazy(() => import("../pages/admin/Productdetails"))
const UserProfile = lazy(() => import("../pages/users/UserProfile"))
const PageNotFound = lazy(() => import("../pages/PageNotFound"))
const AuthWraper = lazy(() => import("./AuthWraper"))
const Cart = lazy(() => import("../pages/users/Cart"))


const Mainroutes = () => {
  const user = useSelector((state) => state.user?.user);
  return (
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/login" element={<UnAuthWraper><Login /></UnAuthWraper>} />
      <Route path="/register" element={<UnAuthWraper><Register /></UnAuthWraper>} />
      <Route
        path="/admin/create-product"
        element={
          <AuthWraper>
            <CreateProduct />
          </AuthWraper>
        }
      />
      <Route
        path="/admin/user-profile"
        element={
          <AuthWraper>
            <UserProfile />
          </AuthWraper>
        }
      />
      <Route
        path="/product/:id"
        element={
          <AuthWraper>
            <ProductDetails />
          </AuthWraper>
        }
      />

      <Route
        path="cart"
        element={
          <AuthWraper>
            <Cart />
          </AuthWraper>
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Mainroutes;
