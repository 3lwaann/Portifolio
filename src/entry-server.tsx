import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";

/** Build-time prerender (scripts/prerender.mjs): real HTML in dist/index.html. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
