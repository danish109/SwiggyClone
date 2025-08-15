export default function Footer() {
  return (
    <>
      <div className="w-[100%] pt-25 ">
        <img
          className="object-cover"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"
        ></img>

        <h1 className="font-bold text-3xl mt-10 w-[70%] mx-auto">
          Cities with food delivery
        </h1>
        <div className="w-[80%] mt-10 mx-auto flex flex-wrap gap-x-10 gap-y-10 mb-10 mr-20">
          <a href="https://www.swiggy.com/city/bangalore">
            <button className="h-30 w-80  text-center border px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Banglore
            </button>
          </a>
          <a href="https://www.swiggy.com/city/delhi">
            <button className="h-30 w-80 border text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Delhi
            </button>
          </a>
          <a href="https://www.swiggy.com/city/lucknow">
            <button className="h-30 w-80 border text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Lucknow
            </button>
          </a>
          <a href="https://www.swiggy.com/city/gurgaon">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Gurgaon
            </button>
          </a>
          <a href="https://www.swiggy.com/city/pune">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Pune
            </button>
          </a>
          <a href="https://www.swiggy.com/city/mumbai">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Mumbai
            </button>
          </a>
          <a href="https://www.swiggy.com/city/noida">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Noida
            </button>
          </a>
          <a href="https://www.swiggy.com/city/basti">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Basti
            </button>
          </a>
          <a href="https://www.swiggy.com/city/jaipur">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Jaipur
            </button>
          </a>
          <a href="https://www.swiggy.com/city/hyedrabad">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Hyederabad
            </button>
          </a>
          <a href="https://www.swiggy.com/gorakhpur">
            <button className="h-30 w-80 border  text-center px-2 py-1 rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Gorakhpur
            </button>
          </a>
          <a href="https://www.swiggy.com/city/patna">
            <button className="h-30 w-80 border  text-center px-2 py-1 cursor-pointer rounded-3xl font-black text-2xl object-contain overflow-hidden">
              Order food Online in Patna
            </button>
          </a>
        </div>
        <hr className="mb-6 mt-2"></hr>
        <div className="w-[80%] flex flex-wrap container mx-auto mr-10 gap-x-5 mt-8 mb-8">
          <h1 className="text-2xl text-gray-500 ">
            For better experience, download the Swiggy app now
          </h1>
          <a href="https://play.google.com/store/apps/details?id=in.swiggy.android&referrer=utm_source%3Dswiggy%26utm_medium%3Dheader&pli=1">
            <img
              className="h-15 w-40 "
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
            ></img>
          </a>
          <a href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920?referrer=utm_source%3Dswiggy%26utm_medium%3Dhomepage">
            <img
              className="h-15 w-40 "
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
            ></img>
          </a>
        </div>
      </div>
    </>
  );
}
