import React from "react";
import { FaStar, FaEye, FaRegBookmark, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    thumbnail_url,
    details,
    author,
    rating,
    total_view,
    tags,
    
  } = news;

  // Shorten the details text
  const shortDetails =
    details.length > 200 ? details.slice(0, 200) + "..." : details;

  // Format the date
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-xl border border-gray-200 overflow-hidden rounded-2xl hover:shadow-2xl duration-300">
      {/* Image */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-56 object-cover"
        />
      </figure>

      {/* Card Body */}
      <div className="card-body">
        <h2 className="card-title text-lg font-semibold">{title}</h2>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-1">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="badge badge-outline badge-accent text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Details */}
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          {shortDetails}
          {details.length > 200 && (
            <span className="text-blue-500 cursor-pointer font-medium ml-1">
              Read More
            </span>
          )}
        </p>

        {/* Rating and Views */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-orange-500">
             <div className="flex items-center gap-1 text-orange-500">
  {[...Array(rating.number)].map((_, i) => <FaStar key={i} />)}
</div>

          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <FaEye />
            <span className="text-sm">{total_view}</span>
          </div>
        </div>

        {/* Author Info */}
        <div className="divider my-3 "></div>
        <div className="flex items-center justify-between ">
          <div className="flex items-center gap-3 ">
            <img
              src={author.img}
              alt={author.name}
              className="w-10 h-10 rounded-full border"
            />
            <div>
              <h3 className="text-sm font-medium">{author.name}</h3>
              <p className="text-xs text-gray-500">{formattedDate}</p>
            </div>
          </div>

          {/* Trending / Today's Pick */}
          <div className="flex gap-2">
            <FaRegBookmark></FaRegBookmark>
            <FaShareAlt></FaShareAlt>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
