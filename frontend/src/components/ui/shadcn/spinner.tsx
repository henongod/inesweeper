import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const cellSteps = [0, 1, 3, 2]
const stepDurationMs = 90

function Spinner({ className, ...props }: React.ComponentProps<"span">) {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveStep((step) => (step + 1) % cellSteps.length),
      stepDurationMs,
    )
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn("grid size-4 shrink-0 grid-cols-2 grid-rows-2 gap-px border border-border bg-border", className)}
      {...props}
    >
      {cellSteps.map((step) => (
        <span
          key={step}
          aria-hidden="true"
          className="grid place-items-center bg-background font-minesweeper text-[6px] leading-none text-foreground"
        >
          {step === activeStep ? "`" : ""}
        </span>
      ))}
    </span>
  )
}

export { Spinner }
