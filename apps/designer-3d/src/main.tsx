import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GarmentScene from './components/GarmentScene';

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <GarmentScene />
  </StrictMode>,
);
