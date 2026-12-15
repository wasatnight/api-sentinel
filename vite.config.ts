import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({mode})=>({
 plugins:[react()],base:mode==='pages'?'/api-sentinel/':'/',define:{__PAGES__:JSON.stringify(mode==='pages')},
 server:{port:5175,strictPort:true,proxy:{'/api':{target:'http://127.0.0.1:8002',changeOrigin:true}}},
 build:{outDir:mode==='pages'?'docs':'dist',emptyOutDir:mode!=='pages',rollupOptions:{output:{manualChunks:{charts:['recharts']}}}}
}));