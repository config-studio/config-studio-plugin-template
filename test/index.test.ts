import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createMockHost } from '@config-studio/plugin-sdk/testing';
import { buildToolbarButtonId, formatWelcomeMessage, initializePlugin } from '../src/index';

describe('Custom Plugin Test Suite', () => {
  it('computes pure core helpers without host runtime', () => {
    assert.equal(buildToolbarButtonId('demo'), 'demo-action');
    assert.equal(
      formatWelcomeMessage({ id: 'demo', name: 'Demo', version: '1.0.0' }),
      'Demo v1.0.0 ready!'
    );
  });

  it('registers toolbar button and triggers toast via @config-studio/plugin-sdk/testing', () => {
    const host = createMockHost();
    const cleanup = host.install();
    try {
      initializePlugin({
        id: 'mock-plugin',
        name: 'Mock Plugin',
        version: '1.0.0',
      });

      assert.equal(host.registeredButtons.length, 1);
      assert.equal(host.registeredButtons[0].id, 'mock-plugin-action');
      assert.equal(host.registeredButtons[0].pluginId, 'mock-plugin');

      host.registeredButtons[0].onClick();
      assert.equal(host.calls.some((c) => c.method === 'ui.toast'), true);
    } finally {
      cleanup();
    }
  });
});
