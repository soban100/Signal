const layers = [];

export const registerOverlay = (close) => {
  layers.push(close);
  return () => {
    const i = layers.indexOf(close);
    if (i !== -1) layers.splice(i, 1);
  };
};

export const hasOpenOverlay = () => layers.length > 0;

export const closeTopOverlay = () => {
  const close = layers[layers.length - 1];
  if (close) close();
};
