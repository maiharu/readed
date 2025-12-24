import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'DeepRead beta',
    description: 'deepread beta',
    version_name: '1.0 beta',
    permissions: [
      'sidePanel',
      'contextMenus',
    ],
    side_panel: {
      default_path: 'sidepanel.html'
    }
  }
});
