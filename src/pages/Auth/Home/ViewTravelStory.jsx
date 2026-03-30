import React, { useState } from 'react';
import { GrMapLocation } from 'react-icons/gr';
import { MdDeleteOutline, MdUpdate, MdClose } from "react-icons/md";
import moment from 'moment';
import axiosInstance from '../../../utils/axiosInstance';

const ViewTravelStory = ({ onClose, onDeleteClick, onEditClick, storyInfo }) => {
  const [likesCount, setLikesCount] = useState(storyInfo?.likesCount || 0);
  const [likedByMe, setLikedByMe] = useState(storyInfo?.likedByMe || false);

  if (!storyInfo) {
    return null;
  }

  const handleLike = async () => {
    try {
      const response = await axiosInstance.put(
        `/toggle-like/${storyInfo._id}`
      );

      if (response.data && !response.data.error) {
        setLikesCount(response.data.likesCount);
        setLikedByMe(response.data.likedByMe);
      }
    } catch (error) {
      console.log("Like error:", error);
    }
  };

  return (
    <div className='relative'>
      <div className='flex items-center justify-end'>
        <div className='flex items-center gap-3 bg-cyan-50/50 p-2 rounded-l-lg'>
          
          {/* ❤️ LIKE BUTTON ADDED */}
          <button
            onClick={handleLike}
            className='btn-small'
            style={{ color: likedByMe ? "red" : "gray" }}
          >
            ❤️ {likesCount}
          </button>

          <button className='btn-small' onClick={onEditClick}>
            <MdUpdate className='text-lg' /> UPDATE STORY
          </button>

          <button className='btn-small btn-delete' onClick={onDeleteClick}>
            <MdDeleteOutline className='text-lg' /> DELETE
          </button>

          <button onClick={onClose}>
            <MdClose className='text-xl text-slate-400' />
          </button>
        </div>
      </div>

      <div className='flex-1 flex flex-col gap-2 py-4'>
        <h1 className='text-2xl text-slate-950'>
          {storyInfo.title}
        </h1>

        <div className='flex items-center justify-between gap-3'>
          <span className='text-xs text-slate-950'>
            {storyInfo.title}
          </span>

          <div className='inline-flex items-center gap-2 text-[13px] text-cyan-600 bg-cyan-200/40 rounded px-2 py-1'>
            <GrMapLocation className='text-xs text-slate-500' />
            {storyInfo.visitedDate && moment(storyInfo.visitedDate).format("Do MM YYYY")}
          </div>

          <div className='inline-flex items-center gap-2 text-[13px] text-cyan-600 bg-cyan-200/40 rounded px-2 py-1'>
            <GrMapLocation className='text-sm' />
            {storyInfo.visitedLocation?.map((item, index) => (
              <span key={index}>
                {item}{index !== storyInfo.visitedLocation.length - 1 ? ', ' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>

      {storyInfo.imageUrl && (
        <img
          src={storyInfo.imageUrl}
          alt='Selected'
          className='w-full h-[300px] object-cover rounded-lg'
        />
      )}

      <div className='mt-4'>
        <p className='text-sm text-slate-950 leading-6 text-justify whitespace-pre-line'>
          {storyInfo.story}
        </p>
      </div>
    </div>
  );
};

export default ViewTravelStory;
