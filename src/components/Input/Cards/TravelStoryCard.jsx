import React from 'react';
import moment from 'moment';
import { FaHeart } from 'react-icons/fa6';
import { GrMapLocation } from 'react-icons/gr';

const TravelStoryCard = ({
  imgUrl,
  title,
  date,
  story,
  visitedLocation,
  isFavourite,
  onFavouriteClick,
  onClick,
}) => {
  return (
    <div className='border rounded-lg overflow-hidden bg-white hover:shadow-lg hover:shadow-slate-200 transition-all ease-in-out relative cursor-pointer'>
      
      {/* Image Section */}
      <img
        src={imgUrl}
        alt={title}
        className='w-full h-56 object-cover'
        onClick={onClick}
      />

      {/* Favourite Button */}
      <button
        className='w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur border border-slate-300 absolute top-4 right-4 rounded-full'
        onClick={(e) => {
          e.stopPropagation(); // Prevent triggering onClick of card
          onFavouriteClick();
        }}
      >
        <FaHeart className={`text-lg ${isFavourite ? 'text-red-500' : 'text-gray-400'}`} />
      </button>

      {/* Text Info Section */}
      <div className='p-4' onClick={onClick}>
        <h6 className='text-sm font-semibold text-slate-800'>{title}</h6>
        <span className='text-xs text-slate-500'>
          {date ? moment(date).format('Do MMM YYYY') : '-'}
        </span>

        <p className='text-xs text-slate-600 mt-2'>
          {story?.slice(0, 60)}{story?.length > 60 && '...'}
        </p>

        <div className='inline-flex items-center gap-2 text-[13px] text-cyan-700 bg-cyan-100 rounded mt-3 px-2 py-1'>
          <GrMapLocation className='text-sm' />
          <span>
            {visitedLocation && visitedLocation.length > 0
              ? visitedLocation.join(', ')
              : 'No location'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TravelStoryCard;
