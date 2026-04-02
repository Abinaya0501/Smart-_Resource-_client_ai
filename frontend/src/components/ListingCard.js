import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaUser, FaHeart } from 'react-icons/fa';

function ListingCard({ listing }) {
  const getCategoryColor = (category) => {
    const colors = {
      food: 'bg-orange-100 text-orange-700',
      vegetables: 'bg-green-100 text-green-700',
      clothes: 'bg-blue-100 text-blue-700',
      furniture: 'bg-purple-100 text-purple-700',
      books: 'bg-yellow-100 text-yellow-700',
      teaching: 'bg-red-100 text-red-700',
      learning: 'bg-indigo-100 text-indigo-700',
      volunteering: 'bg-pink-100 text-pink-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <Link to={`/listing/${listing._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
        {/* Image */}
        {listing.images?.[0] ? (
          <img src={listing.images[0]} alt={listing.title} className="w-full h-40 object-cover" />
        ) : (
          <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">No image</span>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(listing.category)}`}>
            {listing.category}
          </div>

          <h3 className="text-lg font-bold mt-2 truncate">{listing.title}</h3>

          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{listing.description}</p>

          {/* Price */}
          {listing.price > 0 && (
            <p className="text-lg font-bold text-green-600 mt-2">₹ {listing.price}</p>
          )}
          {listing.price === 0 && (
            <p className="text-lg font-bold text-green-600 mt-2">Free</p>
          )}

          {/* User Info */}
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
            <FaUser className="text-blue-500" />
            <span>{listing.userId?.name}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            <FaStar className="text-yellow-400" />
            <span className="text-sm font-semibold">{listing.rating || 5}</span>
            <span className="text-sm text-gray-500">({listing.views || 0} views)</span>
          </div>

          {/* NGO Message */}
          {listing.price > 0 && (
            <div className="mt-3 p-2 bg-green-50 rounded text-xs text-green-700 flex items-center gap-1">
              <FaHeart /> 10% goes to NGOs
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ListingCard;
