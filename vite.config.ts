import {defineConfig} from 'vite';
export default defineConfig({base:'./',build:{rollupOptions:{input:{"main": "index.html", "case": "case.html", "project_m": "project-m.html", "animation": "animation.html", "story": "story.html", "cats": "cats.html", "dukes": "dukes.html", "other": "other.html"}}}});
