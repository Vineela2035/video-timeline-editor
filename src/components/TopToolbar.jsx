import React from 'react';
import { Play, Pause, Upload, Scissors, ZoomIn, ZoomOut, Download } from 'lucide-react';
import { COLORS } from '../styles/colors';

const TopToolbar = ({
  isPlaying,
  setIsPlaying,
  handleUpload,
  onSplit,
  onZoomIn,
  onZoomOut,
  clipsCount,
}) => {
  return (
    <div
      className="flex items-center gap-4 p-4"
      style={{
        backgroundColor: COLORS.panel,
        borderBottom: `2px solid ${COLORS.border}`,
      }}
    >
      <label className="flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer hover:opacity-80 transition"
        style={{ backgroundColor: COLORS.accent }}
      >
        <Upload size={18} color="white" />
        <span className="text-white font-medium">Upload</span>
        <input
          type="file"
          multiple
          accept="video/*,audio/*"
          onChange={handleUpload}
          className="hidden"
        />
      </label>

      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg transition"
        style={{ backgroundColor: isPlaying ? COLORS.accentLight : COLORS.border }}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <button
        onClick={onSplit}
        disabled={clipsCount === 0}
        className="flex items-center gap-2 px-4 py-2 rounded-lg disabled:opacity-50 transition"
        style={{ backgroundColor: COLORS.border }}
      >
        <Scissors size={18} />
        Split
      </button>

      <button
        onClick={onZoomIn}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition"
        style={{ backgroundColor: COLORS.border }}
      >
        <ZoomIn size={18} />
      </button>

      <button
        onClick={onZoomOut}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition"
        style={{ backgroundColor: COLORS.border }}
      >
        <ZoomOut size={18} />
      </button>

      <button
        className="flex items-center gap-2 px-4 py-2 rounded-lg ml-auto hover:opacity-80 transition"
        style={{ backgroundColor: COLORS.accent }}
      >
        <Download size={18} color="white" />
        <span className="text-white font-medium">Export</span>
      </button>
    </div>
  );
};

export default TopToolbar;