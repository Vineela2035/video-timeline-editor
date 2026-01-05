import React from 'react';
import Track from './Track';
import Playhead from './Playhead';
import { COLORS } from '../styles/colors';

const Timeline = ({
  clips,
  currentTime,
  duration,
  zoomLevel,
  onTrim,
  onClipDrop,
  onCurrentTimeChange,
}) => {
  const timelineWidth = Math.max(800, duration * zoomLevel * 100);

  return (
    <div
      className="border-t-2"
      style={{
        borderColor: COLORS.border,
        backgroundColor: COLORS.panel,
      }}
    >
      {/* Time Scale */}
      <div
        className="flex items-center px-4 py-2 text-xs font-semibold"
        style={{ color: COLORS.text }}
      >
        Time Scale
        <div className="ml-4 flex gap-8" style={{ fontSize: '11px', fontWeight: 600 }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => (
            <span key={t}>{t}s</span>
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div
        className="overflow-x-auto relative"
        style={{
          maxHeight: '250px',
          backgroundColor: COLORS.bg,
        }}
      >
        {[0, 1, 2].map((trackNum) => (
          <Track
            key={trackNum}
            trackNum={trackNum}
            clips={clips}
            zoomLevel={zoomLevel}
            timelineWidth={timelineWidth}
            onTrim={onTrim}
            onDragStart={() => {}}
            onClipDrop={onClipDrop}
          />
        ))}

        <Playhead currentTime={currentTime} zoomLevel={zoomLevel} />
      </div>

      {/* Scrubber */}
      <div
        className="px-4 py-3 flex items-center gap-2"
        style={{ backgroundColor: COLORS.panel }}
      >
        <span
          className="text-xs font-semibold min-w-12"
          style={{ color: COLORS.text }}
        >
          {currentTime.toFixed(2)}s
        </span>
        <input
          type="range"
          min="0"
          max={duration}
          step="0.033"
          value={currentTime}
          onChange={(e) => onCurrentTimeChange(parseFloat(e.target.value))}
          className="flex-1 h-2 rounded-lg cursor-pointer"
          style={{
            accentColor: COLORS.playhead,
            background: `linear-gradient(to right, ${COLORS.accent} 0%, ${COLORS.accent} ${
              (currentTime / duration) * 100
            }%, ${COLORS.border} ${(currentTime / duration) * 100}%, ${COLORS.border} 100%)`,
          }}
        />
        <span
          className="text-xs font-semibold min-w-12 text-right"
          style={{ color: COLORS.text }}
        >
          {duration.toFixed(2)}s
        </span>
      </div>
    </div>
  );
};

export default Timeline;