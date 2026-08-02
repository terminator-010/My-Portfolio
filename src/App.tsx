import { CustomCursor } from "./components/CustomCursor";
import { DesktopShell } from "./components/DesktopShell";

function App() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-background text-white select-none">
      <CustomCursor />
      <DesktopShell />
    </main>
  );
}

export default App;

