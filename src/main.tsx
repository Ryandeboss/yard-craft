import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PropertyStart from './property/PropertyStart';
import './styles.css';
import './property/property.css';
createRoot(document.getElementById('root')!).render(<StrictMode><PropertyStart /></StrictMode>);
