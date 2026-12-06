import { PluginContext } from '../types';

/**
 * Pure domain helpers with zero DOM or window dependencies.
 */
export function buildToolbarButtonId(pluginId: string): string {
  return `${pluginId}-action`;
}

export function formatWelcomeMessage(context: PluginContext): string {
  return `${context.name} v${context.version} ready!`;
}
