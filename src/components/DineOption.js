import {  dineoutRestaurants } from "../utils/RestData";
import DineCard from "../utils/DineCard";



export default function DineOption() {
  return (
    <div className="w-[80%] mx-auto mt-20">
      <p  className="font-bold text-2xl">Discover best restaurants on Dineout</p>
      <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4 mb-20">
            {
                dineoutRestaurants.map((RestData)=><DineCard  key={RestData?.info?.id}  RestData={RestData}></DineCard>)
            }

      </div>
    </div>
  );
}
