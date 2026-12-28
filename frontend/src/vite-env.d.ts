/// <reference types="vite/client" />

// from https://mohak.codes/t.js, loaded in index.html
interface Window {
  mohakTrack?: (action: string) => void;
}
