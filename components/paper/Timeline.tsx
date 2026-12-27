import { Ruled } from "@/components/paper/Ruled";
import { timeline } from "@/lib/content";

const start = Math.floor(Math.min(...timeline.map(({ from }) => from)));
// The current job runs to the end of the latest year on the chart.
const end = Math.floor(Math.max(...timeline.map(({ from, to }) => to ?? from))) + 1;
const at = (year: number) => ((year - start) / (end - start)) * 100;
const years = Array.from(
  { length: Math.ceil((end - start) / 2) },
  (_, i) => start + i * 2
);
const row =
  "grid gap-x-7 gap-y-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]";

export function Timeline() {
  return (
    <div className="relative bg-paper px-3.5 pt-5 pb-4 sm:px-7">
      <Ruled />
      <div aria-hidden="true" className={`${row} font-pen text-sm sm:text-base`}>
        <div className="relative h-7 lg:col-start-2">
          {years.map((year) => (
            <span key={year} className="absolute" style={{ left: `${at(year)}%` }}>
              {year}
            </span>
          ))}
        </div>
      </div>
      <ul>
        {timeline.map(({ place, role, dates, from, to, text }) => (
          <li key={place} className={`${row} border-t border-rule py-3`}>
            <div>
              <h2 className="font-pen text-[19px]">{place}</h2>
              <p className="text-[15px]">{role}</p>
            </div>
            <div>
              <div aria-hidden="true" className="relative h-7">
                <span
                  className="hatched"
                  style={{
                    left: `${at(from)}%`,
                    width: `${at(to ?? end) - at(from)}%`,
                  }}
                />
              </div>
              <p className="text-[15px]">
                {dates}
                {text && `. ${text}`}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
