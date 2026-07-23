import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] }, letterSpacing: { editorial: "-.055em" }, colors: { bone: "#f4f3ef", ink: "#101010", mist: "#dbdad6" } } }, plugins: [] } satisfies Config;
