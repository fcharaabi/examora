import * as React from 'react';

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToast = {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  variant?: 'default' | 'destructive';
};

type Toast = Omit<ToasterToast, 'id'>;

type State = {
  toasts: ToasterToast[];
};

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const state: State = {
  toasts: []
};

const listeners = new Set<(state: State) => void>();

function dispatch(action: ToastAction) {
  switch (action.type) {
    case 'ADD_TOAST':
      state.toasts = [action.toast, ...state.toasts].slice(0, TOAST_LIMIT);
      break;
    case 'UPDATE_TOAST':
      state.toasts = state.toasts.map((toast) =>
        toast.id === action.toast.id ? { ...toast, ...action.toast } : toast
      );
      break;
    case 'DISMISS_TOAST': {
      const { toastId } = action;

      if (toastId) {
        toastTimeouts.set(
          toastId,
          setTimeout(() => {
            dispatch({ type: 'REMOVE_TOAST', toastId });
          }, TOAST_REMOVE_DELAY)
        );
      } else {
        state.toasts.forEach((toast) => {
          toastTimeouts.set(
            toast.id,
            setTimeout(() => {
              dispatch({ type: 'REMOVE_TOAST', toastId: toast.id });
            }, TOAST_REMOVE_DELAY)
          );
        });
      }

      break;
    }
    case 'REMOVE_TOAST':
      state.toasts = state.toasts.filter((toast) => toast.id !== action.toastId);
      break;
  }
  listeners.forEach((listener) => listener(state));
}

type ToastAction =
  | { type: 'ADD_TOAST'; toast: ToasterToast }
  | { type: 'UPDATE_TOAST'; toast: Partial<ToasterToast> & { id: string } }
  | { type: 'DISMISS_TOAST'; toastId?: string }
  | { type: 'REMOVE_TOAST'; toastId?: string };

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

export function useToast() {
  const [state, setState] = React.useState<State>(stateManager);

  React.useEffect(() => {
    listeners.add(setState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: 'DISMISS_TOAST', toastId })
  };
}

function stateManager() {
  return state;
}

export function toast(props: Toast) {
  const id = genId();

  const update = (props: Partial<ToasterToast>) =>
    dispatch({ type: 'UPDATE_TOAST', toast: { ...props, id } });
  const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id });

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id
    }
  });

  return {
    id,
    dismiss,
    update
  };
}

export type { ToasterToast, Toast };
