import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import App from '../src/App';

const container = document.getElementById('root');
if (!container) throw new Error('#root missing');

const root = createRoot(container);
root.render(createElement(App));
