import { registerRootComponent } from 'expo';
import App from './App';

if (typeof window !== 'undefined' && window.document) {
  const style = window.document.createElement('style');
  style.textContent = `
    html, body, #root {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      overflow: hidden !important;
      background-color: #3e2723 !important; /* Cor marrom de fundo */
    }
  `;
  window.document.head.appendChild(style);
}

registerRootComponent(App);