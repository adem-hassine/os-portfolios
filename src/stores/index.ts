import { create } from "zustand";
import { createSystemSlice, type SystemSlice } from "./slices/system";
import { createUserSlice, type UserSlice } from "./slices/user";
import { createAppNavSlice, type AppNavSlice } from "./slices/app-nav";
import { createWindowUiSlice, type WindowUiSlice } from "./slices/window-ui";

export const useStore = create<SystemSlice & UserSlice & AppNavSlice & WindowUiSlice>((...a) => ({
  ...createSystemSlice(...a),
  ...createUserSlice(...a),
  ...createAppNavSlice(...a),
  ...createWindowUiSlice(...a),
}));
