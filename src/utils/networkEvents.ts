type Listener = () => void;

let listeners: Listener[] = [];

export const subscribeToNetworkRestore = (listener: Listener) => {
  listeners.push(listener);

  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

export const notifyNetworkRestored = () => {
  listeners.forEach((listener) => listener());
};
