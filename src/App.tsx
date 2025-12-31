import "./App.css";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <div className="flex min-h-svh flex-col items-center justify-center">
        <Button
          className="bg-linear-to-r from-purple-600 to-pink-600 text-white
                   hover:from-pink-600 hover:to-purple-600
                   shadow-lg hover:shadow-xl
                   transition-all duration-300
                   rounded-xl px-8 py-4 text-lg"
        >
          Click me
        </Button>
      </div>
    </>
  );
}

export default App;
