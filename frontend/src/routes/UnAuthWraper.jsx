import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom";


const UnAuthWraper = (props) => {
  const { user } = useSelector((state) => state.user);
  return !user ? props.children : <Navigate to="/" />;
};

export default UnAuthWraper;