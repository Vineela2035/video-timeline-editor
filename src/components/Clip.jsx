import React from 'react';
import { COLORS } from '../styles/colors';

const Clip = ({
  clip,
  zoomLevel,
  onTrim,
  onDragStart,
  onDrop,
  onDragOver,
}) => {
  const handleTrimStart = (e, isLeft) => {
    e.stopPropagation();
    const startX = e.clientX;
    const originalTime = isLeft ? clip.startTime : clip.endTime;

    const handleMove = (me) => {
      const diff = (me.clientX - startX) / (zoomLevel * 100);
      if (isLeft) {
        const newStart = Math.max(0, Math.min(originalTime + diff, clip.endTime - 0.1));
        onTrim(clip.id, newStart, clip.endTime);
      } else {
        const newEnd = Math.max(clip.startTime + 0.1, originalTime + diff);
        onTrim(clip.id, clip.startTime, newEnd);
      }
    };

    const handleUp = () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleUp);
  };

  return (
    <div
      className="absolute top-1 h-14 rounded-md cursor-move group hover:opacity-80 transition"
      style={{
        left: `${clip.startTime * zoomLevel * 100}px`,
        width: `${clip.duration * zoomLevel * 100}px`,
        backgroundColor: COLORS.accent,
        minWidth: '40px',
      }}
      draggable
      onDragStart={onDragStart}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <div className="px-2 py-1 text-xs font-semibold text-white truncate">
        {clip.label}
      </div>

      {/* Left trim handle */}
      <div
        className="absolute left-0 top-0 w-1 h-full cursor-col-resize"
        style={{ backgroundColor: 'rgba(255,107,53,0.3)' }}
        onMouseDown={(e) => handleTrimStart(e, true)}
      />

      {/* Right trim handle */}
      <div
        className="absolute right-0 top-0 w-1 h-full cursor-col-resize"
        style={{ backgroundColor: 'rgba(255,107,53,0.3)' }}
        onMouseDown={(e) => handleTrimStart(e, false)}
      />
    </div>
  );
};

export default Clip;
