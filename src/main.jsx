import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux';
import { store } from './app/store';
import AppWithErrorBoundary from './components/AppWithErrorBoundary.jsx';

createRoot(document.getElementById('root')).render(
<Provider store={store}>
  <StrictMode>
    <AppWithErrorBoundary>
      <App />
    </AppWithErrorBoundary>
  </StrictMode>
</Provider>
,
)