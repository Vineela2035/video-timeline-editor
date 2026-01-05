# Video Timeline Editor

A browser-based video and audio editing application that allows users to manage multiple media files across multiple tracks, perform real-time editing operations, and preview changes instantly.

## Project Overview

This is a React-based timeline editor built with Vite that provides a professional-grade interface for video and audio editing. The application uses the HTML5 Canvas API for frame rendering, drag-and-drop functionality for clip management, and state management for seamless user interactions.

## Features Implemented

### Core Functionality
- Multi-track timeline with support for up to 3 simultaneous tracks
- Upload and import video/audio files from local storage
- Real-time Canvas preview of selected video frames
- Play and pause functionality with frame-by-frame animation
- Zoom in and zoom out on timeline for detailed editing
- Split clips at the current playhead position
- Trim clip boundaries by dragging left and right edges
- Drag and drop clips between tracks
- Interactive scrubber for timeline navigation

### UI Components
- Professional toolbar with all essential editing controls
- Canvas-based video preview area (640x360 resolution)
- Three-track timeline view with time scale indicators
- Visual playhead indicator showing current playback position
- Time display showing current position and total duration
- Range slider for scrubbing through timeline

## Technology Stack

### Frontend Framework
- React 18.2.0 - Component-based UI library
- Vite 5.0.8 - Build tool and development server
- Tailwind CSS 3.3.6 - Utility-first CSS framework

### Libraries and Tools
- Lucide React 0.263.1 - Icon library
- HTML5 Canvas API - Frame rendering
- FileReader API - File upload handling
- requestAnimationFrame - Smooth playback animation

### Development Tools
- PostCSS - CSS processing
- Autoprefixer - Vendor prefix handling

## Project Architecture

### Component Structure
The application follows a modular component architecture with clear separation of concerns:

```
TimelineEditor (Main Container)
├── TopToolbar (Upload, playback, zoom controls)
├── PreviewCanvas (Canvas element for frame rendering)
└── Timeline (Track management)
    ├── Track (Individual track container)
    │   └── Clip (Media clip element)
    └── Playhead (Current time indicator)
```

### State Management
State is managed using React hooks at the component level:
- clips: Array of all imported media clips
- currentTime: Current playback position in seconds
- isPlaying: Boolean flag for playback state
- zoomLevel: Timeline zoom multiplier (0.5 to 3)
- duration: Total timeline duration in seconds

### Data Flow

When a user uploads a file:
```
File Input → FileReader API → Video Element (metadata extraction)
→ Clip Object (stored in state) → Timeline Rendering
```

When user splits a clip:
```
Split Button Click → Check current playhead position
→ Create two new clip objects → Update state array
→ Timeline re-renders with split clips
```

When user scrubs timeline:
```
Scrubber Input → currentTime updated → Canvas re-renders
→ Video element seeks to new position → New frame displays
```

## Color Palette

The application uses a professional matte finish color scheme:

```
Background: #d4f1f9 (Light blue)
Panel: #f5fafb (Off-white)
Accent: #ff9800 (Orange)
Accent Light: #ffb84d (Light orange)
Text: #1a1a1a (Dark gray)
Border: #b3d9e8 (Border blue)
Playhead: #ff6b35 (Red-orange)
Track: #c8e6f5 (Track light blue)
```

## Installation and Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js)
- Git (for version control)

### Step 1: Clone the Repository
```bash
git clone https://github.com/YOUR-USERNAME/video-timeline-editor.git
cd video-timeline-editor
```

### Step 2: Install Dependencies
```bash
npm install
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: Start Development Server
```bash
npm run dev
```

The application will open automatically at http://localhost:5173

## Usage Guide

### Uploading Media
1. Click the "Upload" button in the toolbar
2. Select one or multiple video or audio files
3. Files appear in Track 1 by default
4. Wait for metadata to load before editing

### Playing Media
1. Click the "Play" button to start playback
2. Playback will loop when reaching the end
3. Click "Pause" to stop playback

### Navigating Timeline
1. Use the scrubber slider at the bottom to jump to any position
2. Or drag the red playhead indicator on the timeline
3. Current time is displayed in seconds with 2 decimal precision

### Zooming Timeline
1. Click "Zoom In" button to increase timeline scale
2. Click "Zoom Out" button to decrease timeline scale
3. Zoom level ranges from 0.5x to 3x
4. Useful for precise editing at different levels of detail

### Splitting Clips
1. Position the playhead at the desired split point
2. Click the "Split" button
3. The clip divides into two separate clips at that point
4. Both clips can be edited independently

### Trimming Clips
1. Hover over the left or right edge of a clip
2. Click and drag the edge to trim the clip
3. Left edge adjusts the start time
4. Right edge adjusts the end time
5. Release to apply trim

### Moving Clips Between Tracks
1. Click and drag a clip by its body (not the edges)
2. Drag upward or downward to another track
3. Release to place clip in new track
4. Useful for organizing multiple media files

## File Structure

```
video-timeline-editor/
├── src/
│   ├── components/
│   │   ├── TimelineEditor.jsx       Main container component
│   │   ├── TopToolbar.jsx           Toolbar with controls
│   │   ├── PreviewCanvas.jsx        Canvas rendering component
│   │   ├── Timeline.jsx             Timeline container
│   │   ├── Track.jsx                Single track component
│   │   ├── Clip.jsx                 Media clip component
│   │   └── Playhead.jsx             Playhead indicator
│   ├── store/
│   │   └── store.js                 State management logic
│   ├── styles/
│   │   ├── colors.js                Color palette definitions
│   │   └── index.css                Global styles and Tailwind
│   ├── App.jsx                      Root component
│   └── main.jsx                     Entry point
├── public/                          Static assets
├── package.json                     Project dependencies
├── vite.config.js                   Vite configuration
├── tailwind.config.js               Tailwind configuration
├── postcss.config.js                PostCSS configuration
└── index.html                       HTML template
```

## Build and Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the dist/ folder.

### Deploy to Vercel
1. Push code to GitHub repository
2. Go to https://vercel.com and sign in with GitHub
3. Click "New Project" and import your repository
4. Configure build settings:
   - Framework: Vite
   - Build Command: npm run build
   - Output Directory: dist
5. Click "Deploy"
6. Your app is live at the provided URL

### Deploy to Netlify
1. Push code to GitHub
2. Go to https://netlify.com and sign in with GitHub
3. Click "New site from Git"
4. Select your repository
5. Configure:
   - Build command: npm run build
   - Publish directory: dist
6. Click "Deploy site"

## Performance Considerations

### Canvas Rendering
- Canvas only re-renders when currentTime or clips state changes
- Video elements are created dynamically to avoid memory overhead
- Frame rendering is throttled to match playback speed

### Timeline Rendering
- Clips are filtered by track number before rendering
- Only visible clips in current view are rendered
- Drag and drop operations use standard HTML5 API for efficiency

### Memory Management
- FileReader API handles large files without loading entire file into memory
- Video elements are created on demand and garbage collected
- State updates use functional updates to avoid stale closures

## Known Limitations

- Maximum file size depends on browser memory (typically 500MB to 2GB)
- Only one video preview is shown at a time (shows first clip)
- No audio mixing or effects processing
- Browser must support HTML5 Video API
- Canvas rendering limited by hardware acceleration capabilities
- No native support for timeline markers or keyframes

## Future Enhancements

Potential features for future versions:
- Audio waveform visualization
- Multiple simultaneous video preview
- Transition effects between clips
- Text overlay and title support
- Export to common video formats
- Undo/redo functionality
- Keyboard shortcuts for faster editing
- Timeline markers and cue points
- Layer locking and visibility toggle
- Batch export operations

## Troubleshooting

### Videos not loading
- Check that browser supports the video format (MP4, WebM, Ogg)
- Verify file is not corrupted
- Check browser console for CORS errors
- Try a different video file

### Canvas shows blank
- Ensure video file is selected
- Verify currentTime is within clip duration
- Check that video element loads metadata successfully
- Clear browser cache and reload

### Performance issues with large files
- Try zooming out to reduce rendering load
- Close other browser tabs to free memory
- Use a smaller video file
- Try a different browser

### Trim handles not responding
- Click directly on the thin edge of the clip
- Ensure you are not clicking in the middle of clip
- Check console for JavaScript errors

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Minimum 4GB RAM for handling video files
- Stable internet connection for deployment
- Display resolution 1366x768 or higher recommended

## Development Notes

### Adding New Clips
When uploading files, metadata is extracted and stored in the clips array. Each clip contains:
- id: Unique identifier based on timestamp
- track: Track number (0-2)
- startTime: Start position in timeline
- duration: Length of clip
- endTime: End position (startTime + duration)
- src: Data URL of file
- label: Filename

### Extending Timeline Tracks
To add more tracks, modify the Timeline component:
- Change the array from [0, 1, 2] to [0, 1, 2, 3, 4]
- Update maxHeight in overflow-x-auto div
- No state changes required

### Custom Colors
Edit src/styles/colors.js to change the color scheme globally. All components reference the COLORS object.

## License

This project is created as an educational exercise for video editing concepts and frontend development practices.

## Author

Created as part of a practical project to understand:
- React component architecture
- State management patterns
- Canvas API implementation
- Drag and drop functionality
- File handling in browsers
- Professional UI design patterns

## Contact and Support

For issues or questions about this project, refer to the GitHub repository issues section or review the code comments for implementation details.
