import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { startAnalytics } from './analytics';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
startAnalytics();
