import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(endDate: string): TimeLeft | null {
  const difference = new Date(endDate).getTime() - Date.now();
  if (difference <= 0 || Number.isNaN(difference)) {
    return null;
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function CountDown({ finishDate }: { finishDate: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() =>
    calculateTimeLeft(finishDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(finishDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [finishDate]);

  if (!timeLeft) {
    return (
      <span className="text-sm font-semibold text-destructive">
        Time&apos;s Up
      </span>
    );
  }

  const units = [
    { label: "d", value: timeLeft.days },
    { label: "h", value: timeLeft.hours },
    { label: "m", value: timeLeft.minutes },
    { label: "s", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {units.map((unit) => (
        <span
          key={unit.label}
          className="rounded-md bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary"
        >
          {unit.value}
          {unit.label}
        </span>
      ))}
    </div>
  );
}
