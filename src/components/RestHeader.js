import { useSelector } from "react-redux";
import { Link } from "react-router";

export default function RestHeader() {
   const counter= useSelector(state=>state.cartslice.count);



  return (
    <div className="mx-auto  w-[80%] container py-4 px-8  text-3xl flex justify-between items-center">
      <div>
        <p className="text-orange-600 font-bold">Swiggy</p>
      </div>
      <div>
        <Link to="/Checkout">
        <p className="border border-3xl border-gray-600 w-40 h-15 text-center top-4 bg-white text-gray-600 rounded-3xl">Cart{`(${counter})`}</p>
        </Link>
      </div>
    </div>
  );
}
