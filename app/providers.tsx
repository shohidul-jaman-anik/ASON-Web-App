"use client";
import { ColorModeScript } from "@chakra-ui/react";
import { NextUIProvider } from "@nextui-org/react";
import { Toaster, resolveValue } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "@/hooks/store";
import ModalLander from "@/components/Modal/lander";
import { SessionProvider } from "next-auth/react";
import ModelsGroup from "@/components/model";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ColorModeScript
        initialColorMode="system"
        key="chakra-ui-no-flash"
        storageKey="chakra-ui-color-mode"
      />
      <Provider store={store}>
        <NextUIProvider>
        <ThemeProvider enableSystem={true} attribute="class">
        <Toaster
  position="top-center"
  reverseOrder={false}
/>
          <ModalLander />
          <ModelsGroup />
          {children}
          </ThemeProvider>
        </NextUIProvider>
      </Provider>

      {/* <Toaster
        containerStyle={{
          top: 40,
          left: 20,
          right: 20,
        }}
        position="top-center"
        gutter={10}
        toastOptions={{
          duration: 3000,
        }}
      >
        {(t) => (
          <div
            style={{
              opacity: t.visible ? 1 : 0,
              transform: t.visible ? "translatey(0)" : "translatey(0.75rem)",
              transition: "all .2s",
            }}
          >
            {resolveValue(t.message, t)}
          </div>
        )}
      </Toaster> */}
    </SessionProvider>
  );
}
