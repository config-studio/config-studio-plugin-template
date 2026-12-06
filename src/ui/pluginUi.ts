import type { ConfigStudioAPI } from '@config-studio/plugin-sdk';
import { PluginContext } from '../types';
import { buildToolbarButtonId, formatWelcomeMessage } from '../core/pluginCore';

export function mountPluginUI(cs: ConfigStudioAPI, context: PluginContext): void {
  cs.registerToolbarButton?.({
    id: buildToolbarButtonId(context.id),
    pluginId: context.id,
    label: context.name,
    title: `${context.name} Action`,
    icon: 'zap',
    onClick: () => {
      cs.ui?.toast?.(formatWelcomeMessage(context), 'info');
    },
  });
}
