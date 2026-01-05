import React, { useState, useRef, useEffect } from 'react';
import TopToolbar from './TopToolbar';
import PreviewCanvas from './PreviewCanvas';
import Timeline from './Timeline';
import { COLORS } from '../styles/colors';

const TimelineEditor = () => {
  const [clips, setClips] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [duration, setDuration] = useState(0);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Handle file upload
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const video = document.createElement('video');
        video.src = event.target.result;
        video.onloadedmetadata = () => {
          const newClip = {
            id: Date.now() + idx,
            track: 0,
            startTime: 0,
            duration: video.duration,
            endTime: video.duration,
            src: event.target.result,
            label: file.name.slice(0, 15),
          };
          setClips((prev) => [...prev, newClip]);
          setDuration((prev) => Math.max(prev, video.duration));
        };
      };
      reader.readAsDataURL(file);
    });
  };

  // Playback loop
  useEffect(() => {
    if (isPlaying && duration > 0) {
      const tick = () => {
        setCurrentTime((prev) => {
          const next = prev + 0.033;
          return next >= duration ? 0 : next;
        });
        animationRef.current = requestAnimationFrame(tick);
      };
      animationRef.current = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, duration]);

  // Split clip
  const splitClip = (clipId) => {
    setClips((prevClips) =>
      prevClips.flatMap((clip) => {
        if (
          clip.id === clipId &&
          currentTime > clip.startTime &&
          currentTime < clip.endTime
        ) {
          const splitPoint = currentTime - clip.startTime;
          return [
            {
              ...clip,
              duration: splitPoint,
              endTime: clip.startTime + splitPoint,
            },
            {
              ...clip,
              id: Date.now(),
              startTime: currentTime,
              duration: clip.endTime - currentTime,
            },
          ];
        }
        return [clip];
      })
    );
  };

  // Trim clip
  const trimClip = (clipId, newStart, newEnd) => {
    setClips((prevClips) =>
      prevClips.map((clip) =>
        clip.id === clipId
          ? {
              ...clip,
              startTime: newStart,
              endTime: newEnd,
              duration: newEnd - newStart,
            }
          : clip
      )
    );
  };

  // Drop clip to track
  const handleClipDrop = (draggedClipId, trackNum) => {
    setClips((prevClips) =>
      prevClips.map((c) =>
        c.id === parseInt(draggedClipId) ? { ...c, track: trackNum } : c
      )
    );
  };

  return (
    <div
      className="w-full h-screen flex flex-col"
      style={{ backgroundColor: COLORS.bg }}
    >
      <TopToolbar
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        handleUpload={handleUpload}
        onSplit={() => splitClip(clips[0]?.id)}
        onZoomIn={() => setZoomLevel(Math.min(3, zoomLevel + 0.5))}
        onZoomOut={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.5))}
        clipsCount={clips.length}
      />

      <PreviewCanvas ref={canvasRef} currentTime={currentTime} clips={clips} />

      <Timeline
        clips={clips}
        currentTime={currentTime}
        duration={duration}
        zoomLevel={zoomLevel}
        onTrim={trimClip}
        onClipDrop={handleClipDrop}
        onCurrentTimeChange={setCurrentTime}
      />
    </div>
  );
};

export default TimelineEditor;