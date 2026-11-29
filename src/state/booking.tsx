import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  COMPLEMENT_DISCOUNT,
  SESSION_OPTIONS,
  SKIN_DIAGNOSIS,
  complementById,
  productById,
  ritualById,
} from "../data/catalog";

export type CartItem =
  | { key: string; type: "ritual"; ritualId: string; sessionId: string; notes: string }
  | { key: string; type: "protocol"; ritualId: string; complementId: string }
  | { key: string; type: "product"; productId: string; qty: number }
  | { key: string; type: "diagnosis" };

export type Details = {
  unitId: string;
  date: string;
  time: string;
  professionalId: string;
  name: string;
  phone: string;
  email: string;
  firstVisit: boolean;
  notes: string;
};

export type Toast = { id: number; title: string; body?: string; actions?: boolean };

type State = {
  items: CartItem[];
  drinkId: string | null;
  details: Details;
  wizardOpen: boolean;
  wizardStep: number;
  toast: Toast | null;
  presetMainRitual: string | null;
};

type Action =
  | { type: "add"; item: CartItem }
  | { type: "remove"; key: string }
  | { type: "qty"; key: string; delta: number }
  | { type: "clear" }
  | { type: "drink"; id: string | null }
  | { type: "details"; patch: Partial<Details> }
  | { type: "wizard"; open: boolean; step?: number }
  | { type: "step"; step: number }
  | { type: "toast"; toast: Toast | null }
  | { type: "presetMain"; id: string | null };

const initialDetails: Details = {
  unitId: "",
  date: "",
  time: "",
  professionalId: "qualquer",
  name: "",
  phone: "",
  email: "",
  firstVisit: true,
  notes: "",
};

const initialState: State = {
  items: [],
  drinkId: null,
  details: initialDetails,
  wizardOpen: false,
  wizardStep: 0,
  toast: null,
  presetMainRitual: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      if (action.item.type === "product") {
        const productId = action.item.productId;
        const existing = state.items.find((i) => i.type === "product" && i.productId === productId);
        if (existing && existing.type === "product") {
          return {
            ...state,
            items: state.items.map((i) =>
              i.key === existing.key && i.type === "product" ? { ...i, qty: i.qty + 1 } : i,
            ),
          };
        }
      }
      if (action.item.type === "diagnosis" && state.items.some((i) => i.type === "diagnosis")) {
        return state;
      }
      return { ...state, items: [...state.items, action.item] };
    }
    case "remove":
      return { ...state, items: state.items.filter((i) => i.key !== action.key) };
    case "qty":
      return {
        ...state,
        items: state.items
          .map((i) => (i.key === action.key && i.type === "product" ? { ...i, qty: i.qty + action.delta } : i))
          .filter((i) => !(i.type === "product" && i.qty <= 0)),
      };
    case "clear":
      return { ...state, items: [], drinkId: null };
    case "drink":
      return { ...state, drinkId: action.id };
    case "details":
      return { ...state, details: { ...state.details, ...action.patch } };
    case "wizard":
      return { ...state, wizardOpen: action.open, wizardStep: action.step ?? state.wizardStep };
    case "step":
      return { ...state, wizardStep: action.step };
    case "toast":
      return { ...state, toast: action.toast };
    case "presetMain":
      return { ...state, presetMainRitual: action.id };
    default:
      return state;
  }
}

export const protocolPrice = (ritualId: string, complementId: string) => {
  const r = ritualById(ritualId);
  const c = complementById(complementId);
  if (!r || !c) return 0;
  return r.price + c.price * (1 - COMPLEMENT_DISCOUNT);
};

export const protocolDuration = (ritualId: string, complementId: string) => {
  const r = ritualById(ritualId);
  const c = complementById(complementId);
  return (r?.duration ?? 0) + (c?.duration ?? 0);
};

export type Line = {
  key: string;
  title: string;
  subtitle: string;
  price: number;
  duration: number;
  qty?: number;
  item: CartItem;
};

export const describeItem = (item: CartItem): Line => {
  switch (item.type) {
    case "ritual": {
      const r = ritualById(item.ritualId);
      const s = SESSION_OPTIONS.find((o) => o.id === item.sessionId) ?? SESSION_OPTIONS[0];
      return {
        key: item.key,
        title: r?.name ?? "Ritual",
        subtitle: `${s.label}${item.notes ? ` · “${item.notes}”` : ""}`,
        price: Math.round((r?.price ?? 0) * s.multiplier),
        duration: r?.duration ?? 0,
        item,
      };
    }
    case "protocol": {
      const r = ritualById(item.ritualId);
      const c = complementById(item.complementId);
      return {
        key: item.key,
        title: `Protocolo: ${r?.name ?? ""}`,
        subtitle: `+ ${c?.name ?? ""} (−20% no complementar)`,
        price: protocolPrice(item.ritualId, item.complementId),
        duration: protocolDuration(item.ritualId, item.complementId),
        item,
      };
    }
    case "product": {
      const p = productById(item.productId);
      return {
        key: item.key,
        title: p?.name ?? "Produto",
        subtitle: `Home care · ${p?.size ?? ""}`,
        price: (p?.price ?? 0) * item.qty,
        duration: 0,
        qty: item.qty,
        item,
      };
    }
    case "diagnosis":
      return {
        key: item.key,
        title: SKIN_DIAGNOSIS.name,
        subtitle: "Cortesia na primeira visita",
        price: 0,
        duration: SKIN_DIAGNOSIS.duration,
        item,
      };
  }
};

let keySeed = 0;
export const newKey = () => `k${Date.now().toString(36)}${(keySeed += 1)}`;

type Ctx = {
  state: State;
  lines: Line[];
  total: number;
  totalDuration: number;
  count: number;
  hasTreatment: boolean;
  treatmentIds: string[];
  add: (item: CartItem, toast?: Omit<Toast, "id">) => void;
  remove: (key: string) => void;
  qty: (key: string, delta: number) => void;
  clear: () => void;
  setDrink: (id: string | null) => void;
  patchDetails: (patch: Partial<Details>) => void;
  openWizard: (step?: number) => void;
  closeWizard: () => void;
  setStep: (step: number) => void;
  showToast: (toast: Omit<Toast, "id">) => void;
  hideToast: () => void;
  presetMain: (id: string | null) => void;
};

const BookingContext = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const showToast = useCallback((toast: Omit<Toast, "id">) => {
    dispatch({ type: "toast", toast: { ...toast, id: Date.now() } });
  }, []);

  const value = useMemo<Ctx>(() => {
    const lines = state.items.map(describeItem);
    const treatmentIds = state.items
      .filter((i): i is Extract<CartItem, { ritualId: string }> => i.type === "ritual" || i.type === "protocol")
      .map((i) => i.ritualId);
    return {
      state,
      lines,
      total: lines.reduce((sum, l) => sum + l.price, 0),
      totalDuration: lines.reduce((sum, l) => sum + l.duration, 0),
      count:
        state.items.reduce((sum, i) => sum + (i.type === "product" ? i.qty : 1), 0) + (state.drinkId ? 1 : 0),
      hasTreatment: treatmentIds.length > 0,
      treatmentIds,
      add: (item, toast) => {
        dispatch({ type: "add", item });
        if (toast) showToast(toast);
      },
      remove: (key) => dispatch({ type: "remove", key }),
      qty: (key, delta) => dispatch({ type: "qty", key, delta }),
      clear: () => dispatch({ type: "clear" }),
      setDrink: (id) => dispatch({ type: "drink", id }),
      patchDetails: (patch) => dispatch({ type: "details", patch }),
      openWizard: (step = 0) => dispatch({ type: "wizard", open: true, step }),
      closeWizard: () => dispatch({ type: "wizard", open: false }),
      setStep: (step) => dispatch({ type: "step", step }),
      showToast,
      hideToast: () => dispatch({ type: "toast", toast: null }),
      presetMain: (id) => dispatch({ type: "presetMain", id }),
    };
  }, [state, showToast]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
