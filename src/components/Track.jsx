import React from 'react';
import Clip from './Clip';
import { COLORS } from '../styles/colors';

const Track = ({
  trackNum,
  clips,
  zoomLevel,
  timelineWidth,
  onTrim,
  onDragStart,
  onClipDrop,
}) => {
  return (
    <div
      className="flex items-center px-4 py-3 border-b relative h-20"
      style={{
        borderColor: COLORS.border,
        backgroundColor: COLORS.track,
      }}
    >
      <div className="w-16 font-semibold text-sm" style={{ color: COLORS.text }}>
        Track {trackNum + 1}
      </div>

      <div className="flex-1 relative overflow-hidden" style={{ width: timelineWidth }}>
        {clips
          .filter((clip) => clip.track === trackNum)
          .map((clip) => (
            <Clip
              key={clip.id}
              clip={clip}
              zoomLevel={zoomLevel}
              onTrim={onTrim}
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('clipId', clip.id);
                onDragStart(clip.id);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const draggedClipId = e.dataTransfer.getData('clipId');
                onClipDrop(draggedClipId, trackNum);
              }}
              onDragOver={(e) => e.preventDefault()}
            />
          ))}
      </div>
    </div>
  );
};

export default Track;
