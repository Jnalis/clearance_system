import { defineConfig } from '@rsbuild/core';
import { pluginSass } from '@rsbuild/plugin-sass';

export default defineConfig({
    plugins: [pluginSass({
        sassLoaderOptions: { sassOptions: { quietDeps: true, style: 'expanded' } },
    })],
    source: {
        entry: { app: ['./resources/js/app.js', './resources/sass/app.scss'] },
    },
    // Blade loads these two files directly. Never clean Laravel's public directory.
    output: {
        distPath: { root: 'public', js: 'js', css: 'css' },
        cleanDistPath: false,
        filenameHash: false,
        sourceMap: { js: process.env.NODE_ENV === 'production' ? false : 'eval-source-map' },
    },
    splitChunks: false,
    server: { publicDir: false, host: '127.0.0.1' },
    dev: { writeToDisk: true },
    tools: {
        htmlPlugin: false,
        rspack(config) {
            if (process.env.npm_lifecycle_event === 'watch-poll') {
                config.watchOptions = { ...config.watchOptions, poll: 1000 };
            }
        },
    },
});
