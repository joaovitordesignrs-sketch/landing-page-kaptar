import svgPaths from "./svg-sntujd7m3j";

function Group() {
  return (
    <div className="absolute inset-[0_1.43%_1.42%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55.2 64.08">
        <g id="Group">
          <path d={svgPaths.p587d300} fill="var(--fill-0, #9CCA48)" id="Vector" />
          <path d={svgPaths.p1ba6f100} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2639e600} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

export default function Layer() {
  return (
    <div className="relative size-full" data-name="Layer_1">
      <Group />
    </div>
  );
}