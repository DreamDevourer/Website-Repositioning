import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './styles/template_main.min.css';
import './styles/template_style-rev-360.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './styles/fonts.css';
import './styles/navigation.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/orbital.css';
import './styles/products.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
