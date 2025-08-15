import { useState,useEffect } from "react";
import { useParams } from "react-router"

export default  function Searchfood(){

const {id}=useParams();
const [food,setfood]=useState("");
 const [RestData, setRestData] = useState([]);

 useEffect(() => {
    async function fetchData() {
      try {
        const proxyserver = "https://cors-anywhere.herokuapp.com/";
        const swiggyapi = `
https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8466937&lng=80.94616599999999&restaurantId=${id}&catalog_qa=undefined&query=${food}&submitAction=ENTER`;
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

    return(
        <>
       
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl bg bg-gray-400 rounded-4xl" placeholder="Search here" onChange={(e)=>setfood(e.target.value)}></input>
        </div>
        </>
    )
}