const entry = `/${encodeURIComponent('三金奖公示-单文件版.html')}`;

export default {
  publicDir: false,
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.figma/**', '**/dist/**'] },
    watch: { ignored: ['**/.figma/**', '**/dist/**'] },
  },
  plugins: [{
    name: 'imported-html-entry',
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = request.url || '/';
        if (url === '/' || url.startsWith('/?')) {
          request.url = entry + url.slice(1);
        }
        next();
      });
    },
  }],
};
