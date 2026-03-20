import { onAuthStateChanged } from "firebase/auth";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import { store } from "./app/store";
import { clearUser, setUser } from "./features/auth/authSlice";
import { auth } from "./services/firebase";
import { registerServiceWorker } from "./services/notifications";
import "./styles.css";

if (auth) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      store.dispatch(setUser({ uid: user.uid, email: user.email }));
    } else {
      store.dispatch(clearUser());
    }
  });
} else {
  store.dispatch(clearUser());
}

registerServiceWorker().catch(() => {
  // No-op fallback when service worker registration fails.
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
