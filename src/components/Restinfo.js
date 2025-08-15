import { useSelector } from "react";
import { addItems, IncrementItems, DecrementItems } from "../Stored/CartSlicer";
import { useDispatch, useSelector } from "react-redux";

export default function Restinfo({ restdata }) {


  const dispatch = useDispatch();

const items = useSelector(state=>state.cartslice.items);


    const countdata=items.find(item=>item.id===restdata.id);

    const count=countdata? countdata.quantity:0;
  function handleadditems() {
   
    dispatch(addItems(restdata));
  }

  function handleIncrementitems() {
   
    dispatch(IncrementItems(restdata));
  }

  function handleDecrementsitems() {
   
    dispatch(DecrementItems(restdata));
  }

  return (
    <>
      <div className="flex w-full justify-between mb-2 pb-2">
        <div className="w-[70%] ">
          <p className="text-2xl font-semibold text-gray-700 mb-1">
            {restdata?.name}
          </p>
          <p className="text-xl">
            ₹
            {("defaultPrice" in restdata
              ? restdata.defaultPrice
              : restdata.price) / 100}
          </p>

          <span className="text-green-500">
            {restdata?.ratings?.aggregatedRating?.rating}
          </span>
          <span>
            {"(" + restdata?.ratings?.aggregatedRating?.ratingCountV2 + ")"}
          </span>
          <p>{restdata?.description}</p>
        </div>
        <div className="w-[20%] relative h-42">
          <img
            className="w-60 h-36 object-cover rounded-3xl"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              restdata.imageId
            }
          ></img>
          {count === 0 ? (
            <button
              className="absolute bottom-1 left-20 rounded-2xl text-2xl text-green-600 px-4 py-2 shadow-md border border-white bg-white "
              onClick={() => handleadditems()}
            >
              Add{" "}
            </button>
          ) : (
            <div className="flex absolute bottom-1 left-20 rounded-2xl gap-3 text-2xl text-green-600 px-4 py-2 shadow-md border border-white bg-white">
              <button onClick={() => handleDecrementsitems()}>-</button>
              <span>{count}</span>
              <button onClick={() => handleIncrementitems()}>+</button>
            </div>
          )}
        </div>
      </div>
      <hr className="mb-6 mt-2"></hr>
    </>
  );
}
