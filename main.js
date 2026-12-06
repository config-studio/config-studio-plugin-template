"use strict";
var ConfigStudioCustomPlugin = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    buildToolbarButtonId: () => buildToolbarButtonId,
    formatWelcomeMessage: () => formatWelcomeMessage,
    initializePlugin: () => initializePlugin
  });

  // node_modules/@config-studio/plugin-sdk/dist/index.mjs
  function getCS() {
    if (typeof window !== "undefined" && window.ConfigStudio) {
      return window.ConfigStudio;
    }
    return globalThis.ConfigStudio;
  }

  // src/core/pluginCore.ts
  function buildToolbarButtonId(pluginId) {
    return `${pluginId}-action`;
  }
  function formatWelcomeMessage(context) {
    return `${context.name} v${context.version} ready!`;
  }

  // src/ui/pluginUi.ts
  function mountPluginUI(cs, context) {
    cs.registerToolbarButton?.({
      id: buildToolbarButtonId(context.id),
      pluginId: context.id,
      label: context.name,
      title: `${context.name} Action`,
      icon: "zap",
      onClick: () => {
        cs.ui?.toast?.(formatWelcomeMessage(context), "info");
      }
    });
  }

  // src/index.ts
  function initializePlugin(context) {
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
  if (typeof window !== "undefined") {
    initializePlugin({
      id: "my-plugin",
      name: "My Custom Plugin",
      version: "1.0.0"
    });
  }
  return __toCommonJS(index_exports);
})();
