/// <reference types="vite/client" />

declare module '@babel/standalone' {
  export * from '@babel/core';
}

declare module 'virtual:base-controls-exports' {
  const exports: [entry: string, name: string, kind: 'value' | 'type' | 'both'][];
  export default exports;
}

//`node` resolution cannot reach its typings
declare module '@fluentui/react-icons';
