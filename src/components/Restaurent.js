import { useEffect, useState } from "react";
import RestCard from "./RestaurentCard";
import Shimmer from "./Shimmer";

export default function Restaurent() {
  const [RestData, setRestData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const swiggyapi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.8373&lng=80.9165&is-seo-homepage-enabled=true";
      const response = await fetch(proxyserver + swiggyapi);
      const data = await response.json();
      setRestData(
        data.data?.cards[1].card?.card?.gridElements?.infoWithStyle?.restaurants
      );
    }

    fetchData();
  }, []);

    // console.log(RestData);

    //shimmer effect
    if(RestData.length==0)
return(
    // <h1 className="text-8xl text-black font-bold h-10-w-20 mt-20">Data is Loading . . . . . . . . </h1>  
    <Shimmer></Shimmer>
    )
  return (
    <div className="flex flex-wrap mx-auto w-[80%] mt-20 gap-5">
      {RestData.map((restInfo) => (
        <RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>
      ))}
    </div>
  );
}
