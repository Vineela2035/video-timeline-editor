import React from 'react';
import { COLORS } from '../styles/colors';

const Playhead = ({ currentTime, zoomLevel }) => {
  return (
    <div
      className="absolute top-0 w-1 h-full pointer-events-none"
      style={{
        left: `${120 + currentTime * zoomLevel * 100}px`,
        backgroundColor: COLORS.playhead,
        zIndex: 10,
        boxShadow: `0 0 8px ${COLORS.playhead}`,
      }}
    />
  );
};

export default Playhead;