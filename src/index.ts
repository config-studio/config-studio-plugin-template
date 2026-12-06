import { getCS } from '@config-studio/plugin-sdk';
import { PluginContext } from './types';
import { mountPluginUI } from './ui/pluginUi';

export * from './core/pluginCore';

export function initializePlugin(context: PluginContext): void {
  const cs = getCS();
  if (!cs) {
    return;
  }

  mountPluginUI(cs, context);

  cs.onFileOpen?.((file) => {
    console.log(`[Plugin] File opened: ${file?.name}`);
  });

  cs.onFileSave?.((file) => {
    console.log(`[Plugin] File saved: ${file?.name}`);
  });
}

if (typeof window !== 'undefined') {
  initializePlugin({
    id: 'my-plugin',
    name: 'My Custom Plugin',
    version: '1.0.0',
  });
}
