import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AIStudio from './components/AIStudio';

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <AIStudio />
  </StrictMode>,
);
