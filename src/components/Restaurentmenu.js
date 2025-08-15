import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import MenuCard from "./MenuCard";
import { Link } from "react-router";

export default function RestaurentMenu() {
  let { id } = useParams();
  const [selected, setselected] = useState(null);
  console.log(id);

  const [RestData, setRestData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const proxyserver = "https://cors-anywhere.herokuapp.com/";
        const swiggyapi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8466937&lng=80.94616599999999&restaurantId=${id}`;
        const response = await fetch(proxyserver + swiggyapi);
        const data = await response.json();
        // Find the card with groupedCard
        const groupedCardData = data?.data?.cards.find(
          (card) => card?.groupedCard?.cardGroupMap?.REGULAR?.cards
        );

        const tempdata =
          groupedCardData?.groupedCard?.cardGroupMap?.REGULAR?.cards;
        if (!tempdata) {
          console.error("Could not find REGULAR menu cards");
          return;
        }
        const filterdata = tempdata.filter(
          (items) => "title" in items?.card?.card
        );
        setRestData(filterdata);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);
  console.log(RestData);

  return (
    <>



    <div className="w-[80%] mt-20  mb-20 mx-auto">
      <Link to={`/city/lucknow/${id}/search`}>
      <p className="w-full text-center py-4 rounded-2xl bg-gray-600">Search for Dishes</p>

      </Link>

      </div>
      <div className="w-[80%] mt-20  mb-20 mx-auto">
        <button
          className={`text-2xl border   rounded-3xl py-2 px-8 mr-4 ${
            selected === "Veg" ? "bg-green-500" : "bg-gray-300"
          }`}
          onClick={() => setselected(selected === "Veg" ? null : "Veg")}
        >
          Veg
        </button>
        <button
          className={`text-2xl border  rounded-3xl  py-2 px-4 mr-2 ${
            selected === "Non-Veg" ? "bg-red-500" : "bg-gray-300"
          }`}
          onClick={() => setselected(selected === "Non-Veg" ? null : "Non-Veg")}
        >
          Non-Veg
        </button>
      </div>
      <div className="w-[80%] mx-auto mt-20">
        {RestData.map((menuItems) => (
          <MenuCard
            key={menuItems?.card?.card?.title}
            menuItems={menuItems?.card?.card}
            foodselected={selected}
          ></MenuCard>
        ))}
      </div>
    </>
  );
}
//https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8466937&lng=80.94616599999999&restaurantId=
