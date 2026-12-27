import { PaperPlane } from "@/components/paper/PaperPlane";
import { Ruled } from "@/components/paper/Ruled";

const titleBlock = [
  { label: "Name", value: "Collins Paul", size: "md:flex-[1.3]" },
  { label: "Role", value: "Mobile and frontend engineer", size: "md:flex-[1.5]" },
  { label: "Location", value: "Abuja, Nigeria", size: "md:flex-1" },
];

export default function HelloPage() {
  return (
    <>
      <div className="mb-11 grid items-center gap-x-12 gap-y-7 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="title">I build apps for phones and the web</h1>
          <p className="mt-5 max-w-[31em] bg-paper text-[19px] leading-7">
            I’m Collins, a mobile and frontend engineer in Abuja, Nigeria. I
            lead mobile development at eCampusMart, a marketplace app for
            students.
          </p>
        </div>
        <PaperPlane />
      </div>
      <div className="relative bg-paper">
        <Ruled />
        <dl className="flex flex-col divide-y-[1.5px] divide-ink font-pen md:flex-row md:divide-x-[1.5px] md:divide-y-0">
          {titleBlock.map(({ label, value, size }) => (
            <div key={label} className={`px-5 py-3 ${size}`}>
              <dt className="text-[15px]">{label}</dt>
              <dd className="text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
