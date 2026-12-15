import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { ProjectSite } from './ProjectSite';

import './theme.css';


const client = new QueryClient();
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><QueryClientProvider client={client}>{__PAGES__ ? <ProjectSite /> : <App />}</QueryClientProvider></React.StrictMode>);
