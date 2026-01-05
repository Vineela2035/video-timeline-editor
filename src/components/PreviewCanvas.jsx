import React, { useEffect } from 'react';
import { COLORS } from '../styles/colors';

const PreviewCanvas = React.forwardRef(({ currentTime, clips }, ref) => {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = COLORS.panel;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (clips.length > 0) {
      const clip = clips[0];
      const video = document.createElement('video');
      video.src = clip.src;
      video.currentTime = Math.max(0, currentTime - clip.startTime);
      
      const drawFrame = () => {
        try {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } catch (e) {
          // Frame not ready yet
        }
      };
      
      video.oncanplay = drawFrame;
      setTimeout(drawFrame, 100);
    }
  }, [currentTime, clips, ref]);

  return (
    <div className="flex-1 flex items-center justify-center p-4" style={{ backgroundColor: COLORS.bg }}>
      <canvas
        ref={ref}
        width={640}
        height={360}
        className="rounded-xl shadow-lg"
        style={{
          backgroundColor: COLORS.panel,
          border: `3px solid ${COLORS.border}`,
        }}
      />
    </div>
  );
});

PreviewCanvas.displayName = 'PreviewCanvas';

export default PreviewCanvas;