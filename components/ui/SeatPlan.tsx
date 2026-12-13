interface SeatPlanProps {
  /** Seats per passenger row, front to back. */
  layout: number[];
  className?: string;
}

const SEAT = 13;
const GAP = 3;
const ROW_PITCH = 23;
const CAB = 50;
const TOP = 10;

/** Lane positions across the cabin. Vans seat two, aisle, one. Coaches two, aisle, two. */
function lanesFor(count: number, coach: boolean) {
  if (coach && count === 4) return [0, 1, 3, 4];
  if (count >= 5) return [0, 1, 2, 3, 4];
  if (count >= 4) return [0, 1, 2, 3];
  if (count === 3) return [0, 1, 3];
  if (count === 2) return [0, 1];
  return [0];
}

/**
 * Top-down seating diagram, nose pointing left. Size it by height only, so
 * cabin lengths stay comparable between vehicles.
 */
export function SeatPlan({ layout, className }: SeatPlanProps) {
  const coach = Math.max(...layout) >= 5;
  const height = coach ? 100 : 84;
  const middle = height / 2;
  const total = layout.reduce((sum, seats) => sum + seats, 0);
  const bodyWidth = CAB + layout.length * ROW_PITCH + 8;
  const laneY = (lane: number) => TOP + lane * (SEAT + GAP);

  return (
    <svg
      viewBox={`0 0 ${bodyWidth + 1} ${height}`}
      className={className}
      role="img"
      aria-label={`Indicative seating plan: ${total} passenger seats in ${layout.length} rows`}
    >
      <path
        d={`M22 2H${bodyWidth - 8}a7 7 0 0 1 7 7v${height - 18}a7 7 0 0 1-7 7H22C9 ${height - 2} 2 ${middle + 24} 2 ${middle}S9 2 22 2z`}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.250"
      />
      <path
        d={`M19 12Q5 ${middle} 19 ${height - 12}`}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.250"
      />
      {/* Chauffeur, right-hand drive */}
      <rect
        x="30"
        y={laneY(0)}
        width={SEAT}
        height={SEAT}
        rx="3.500"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.250"
      />
      {layout.map((count, row) =>
        lanesFor(count, coach).map((lane) => (
          <rect
            key={`${row}-${lane}`}
            x={CAB + row * ROW_PITCH + 4}
            y={laneY(lane)}
            width={SEAT}
            height={SEAT}
            rx="3.500"
            className="fill-gold"
          />
        )),
      )}
    </svg>
  );
}
