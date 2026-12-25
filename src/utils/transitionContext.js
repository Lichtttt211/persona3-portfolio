import { createContext } from 'react';

export const TransitionLayerContext = createContext({
  role: 'idle',
  targetPath: null,
});
