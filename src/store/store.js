// Zustand-like state management store
export const createStore = () => {
  let state = {
    clips: [],
    currentTime: 0,
    duration: 0,
    isPlaying: false,
    zoomLevel: 1,
  };
  
  const listeners = [];
  
  return {
    getState: () => state,
    setState: (updates) => {
      state = { ...state, ...updates };
      listeners.forEach(cb => cb(state));
    },
    subscribe: (callback) => {
      listeners.push(callback);
      return () => {
        listeners.splice(listeners.indexOf(callback), 1);
      };
    },
  };
};

export const store = createStore();