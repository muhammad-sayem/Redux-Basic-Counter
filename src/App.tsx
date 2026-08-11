import { Button } from "./components/ui/button";
import { decrement, increment, incrementByValue } from "./redux/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";

function App() {
  const value = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background text-foreground">
      <h1 className="text-3xl font-bold tracking-tight">Counter</h1>

      <div className="flex items-center gap-6 rounded-xl border border-border bg-card px-8 py-6 shadow-sm">
        <Button
          onClick={() => dispatch(decrement())}
          variant="outline"
          size="icon"
          className="h-12 w-12 text-2xl"
          aria-label="Decrement"
        >
          −
        </Button>

        <span className="min-w-16 text-center text-5xl font-semibold tabular-nums">
          {value}
        </span>

        <Button
          onClick={() => dispatch(incrementByValue(5))}
          variant="outline"
          size="icon"
          className="h-12 w-12 text-2xl"
          aria-label="Increment"
        >
          +
        </Button>
      </div>
    </div>
  )
}

export default App
