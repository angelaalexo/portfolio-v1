// Stand-ins for the few Framer editor helpers the component imports.
export const addPropertyControls = () => {};
export const ControlType = new Proxy({}, { get: (_, key) => key });
export const useIsStaticRenderer = () => false;
export const useReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
