export default function DineCard({ RestData }) {
  return (
    <div className="max-w-sm flex-none">
      <a target="_blank" href={RestData.cta.link}>
        <div className="relative w-80">
          <img
            className="w-80 h-48 object-cover rounded-2xl border"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              RestData?.info?.mediaFiles[0]?.url
            }
            alt="Restaurant"
          />

          {/* Gradient first */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent"></div>

          {/* Text on top of gradient */}
          <p className="absolute left-2 bottom-2 font-bold text-2xl text-white">
            {RestData?.info?.name}
          </p>
          <p className="absolute right-2 bottom-2 font-bold text-lg text-white">
            {RestData?.info?.rating?.value}
          </p>
        </div>
      </a>
    </div>
  );
}
