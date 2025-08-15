export default function GroceryCard({ foodData }) {
  return (
    <div className=" flex-none  ">
      <a href={foodData?.action.link}>
        <img
          className="h-40 w-50 object-contain"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            foodData?.imageId
          }
        ></img>
      </a>
      <h2 className="text-center font-bold">{foodData?.action?.text}</h2>
    </div>
  );
}
