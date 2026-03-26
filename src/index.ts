import { mount } from "ripple";
// @ts-expect-error Ripple file import
import { App } from "./App.ripple";

mount(App, {
  target: document.getElementById("root"),
});
