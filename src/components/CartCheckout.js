// import { useSelector } from "react-redux";

// export default function CartCheckOut(){


//     const items= useSelector(state=>state.cartslice.items);


//     return(
//         <div>
//             {
//                 items.map(value=>  <div  key={value.id} className="text-3xl">{value.name}</div>)
//             }

//         </div>
//     )
// }
import { useSelector } from "react-redux";

export default function CartCheckOut() {
  const items = useSelector((state) => state.cartslice.items);

  return (
    <div className="flex min-h-screen p-6 bg-gray-50">
      {/* Left: Cart Items */}
      <div className="w-2/3 p-4">
        <h1 className="text-4xl font-bold mb-6">Your Cart</h1>
        {items.length === 0 ? (
          <p className="text-xl text-gray-500">Your cart is empty.</p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="bg-gray-300 text-orange-600 p-4 mb-4 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-orange-600 bg-gray-300">Description: {item.description || "N/A"}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium">Qty: {item.quantity || 1}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right: Swiggy Logo */}
      <div className="w-1/3   flex flex-col items-center justify-start p-6 b" >
        <img
          src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png"
          alt="Swiggy Logo"
          className="w-40 h-12 mb-10 bg-orange-600 rounded-4xl"
        />
        <p className="text-gray-600 text-center text-5xl font-bold">
          Fastest delivery in your area 🚀
        </p>
      </div>
    </div>
  );
}
