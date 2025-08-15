import { Link } from "react-router";

export default function RestCard({ restInfo }) {
  return (
    <Link to={"/city/lucknow/" + restInfo.info.id}>
      <div className="max-w-[280px] transform transition duration-200 hover:scale-95">
        <img
          className="w-70 h-45 object-cover rounded-2xl "
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            restInfo.info.cloudinaryImageId
          }
        ></img>
        <div className="w-[95%] mx-auto mt-4">
          <div className="font-bold text-xl">{restInfo.info.name}</div>
          <div className="flex gap-5 items-center">
            <span className="text-l ">{restInfo.info.avgRating}</span>
            <span className="text-l  font-semibold">
              {" "}
              {restInfo.info.sla.slaString}
            </span>
          </div>
          <div className="text-gray-600 text-xl mt-1 h-7 overflow-hidden">
            {restInfo.info.cuisines.join(" ")}
          </div>
        </div>
      </div>
    </Link>
  );
}
