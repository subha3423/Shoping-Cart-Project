import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Mainroutes from "./routes/Mainroutes";
import Nav from "./components/Nav";
import { asynccurrentuser } from "./store/action/userActions";
const App = () => {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  useEffect(() => {
    !user && dispatch(asynccurrentuser());
  }, [user, dispatch]);

  
  //useEffect(() => {
  //Products.length ==0 && dispatch(asyncloadproduct())
  //}, [Products]);
  return (
    <div className=" px-[10%] text-white font-thin w-screen bg-gray-800">
      <Nav />
      <Mainroutes />
    </div>
  );
};

export default App;
