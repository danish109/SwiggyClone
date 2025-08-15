export default function FoodCard({ foodData }) {
  return (
    <>
      <a href={foodData?.action.link}><img
        className="h-40 w-50 object-contain"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          foodData?.imageId
        }
      ></img></a>
    </>
  );
}
