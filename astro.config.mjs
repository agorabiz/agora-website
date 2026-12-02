// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 独自ドメインで公開するため site を指定しています
export default defineConfig({
  site: 'https://agorabiz.co.jp',
  integrations: [sitemap()],
});
