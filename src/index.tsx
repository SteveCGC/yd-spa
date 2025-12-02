import React, { StrictMode } from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';

const App: React.FC = () => {
  return (
    <main style={{padding: '2rem', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <h1>Hello, React with SWC and Webpack!</h1>
      <p>Start building your single-page app by editing <code>src/index.tsx</code>.</p>
    </main>
  );
};

const container =
  document.getElementById('root') ??
  (() => {
    const el = document.createElement('div');
    el.id = 'root';
    document.body.appendChild(el);
    return el;
  })();

createRoot(container).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
);
