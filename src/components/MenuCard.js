import { useState } from "react";
import Restinfo from "./Restinfo";
export default function MenuCard({ menuItems, foodselected }) {
  const [isOpen, setisOpen] = useState(true);

  if ("categories" in menuItems) {
    return (
      <div className="w-full">
        <p className="text-3xl font-black mb-4">{menuItems.title}</p>
        <div>
          {menuItems.categories?.map((items) => (
            <MenuCard
              key={items?.title}
              menuItems={items}
              foodselected={foodselected}
            ></MenuCard>
          ))}
        </div>
      </div>
    );
  }
  if (!isOpen) {
    return (
      <div className="w-full">
        <div className="flex justify-between w-full">
          <p className="text-4xl font-bold">{menuItems.title}</p>
          <button
            className="text-6xl font-bold mr-20"
            onClick={() => setisOpen(!isOpen)}
          >
            {isOpen ? "˄" : "˅"}
          </button>
        </div>
        <div className="h-5 mt-2 mb-2 bg-gray-200"></div>
      </div>
    );
  }
  if (foodselected === "Veg") {
    return (
      <>
        <div className="w-full">
          <div className="flex justify-between w-full">
            <p className="text-4xl font-bold">{menuItems.title}</p>
            <button
              className="text-6xl mr-20 font-bold"
              onClick={() => setisOpen(!isOpen)}
            >
              {isOpen ? "^" : "˅"}
            </button>
          </div>
          <div>
            {menuItems.itemCards
              .filter((food) => "isVeg" in food?.card?.info)
              .map((items) => (
                <Restinfo
                  key={items?.card?.info?.id}
                  restdata={items?.card?.info}
                ></Restinfo>
              ))}
          </div>
          <div className="h-5 mt-2 mb-2 bg-gray-200"></div>
        </div>
      </>
    );
  }
  if (foodselected === "Non-Veg") {
    return (
      <>
        <div className="w-full">
          <div className="flex justify-between w-full">
            <p className="text-4xl font-bold">{menuItems.title}</p>
            <button
              className="text-6xl mr-20 font-bold"
              onClick={() => setisOpen(!isOpen)}
            >
              {isOpen ? "^" : "˅"}
            </button>
          </div>
          <div>
            {menuItems.itemCards
              .filter((food) => !("isVeg" in food?.card?.info))
              .map((items) => (
                <Restinfo
                  key={items?.card?.info?.id}
                  restdata={items?.card?.info}
                ></Restinfo>
              ))}
          </div>
          <div className="h-5 mt-2 mb-2 bg-gray-200"></div>
        </div>
      </>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between w-full">
        <p className="text-4xl font-bold">{menuItems.title}</p>
        <button
          className="text-6xl mr-20 font-bold"
          onClick={() => setisOpen(!isOpen)}
        >
          {isOpen ? "^" : "˅"}
        </button>
      </div>
      <div>
        {menuItems.itemCards.map((items) => (
          <Restinfo
            key={items?.card?.info?.id}
            restdata={items?.card?.info}
          ></Restinfo>
        ))}
      </div>
      <div className="h-5 mt-2 mb-2 bg-gray-200"></div>
    </div>
  );
}
