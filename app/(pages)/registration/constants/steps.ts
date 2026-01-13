export type StepMeta = {
  id: number;
  title: string;
};

export const TOTAL_STEPS = 7;

export const STEPS: StepMeta[] = [
  { id: 1, title: "Instructions" },
  { id: 2, title: "Personal Information" },
  { id: 3, title: "Academic Information" },
  { id: 4, title: "Track Selection" },
  { id: 5, title: "Centre Selection" },
  { id: 6, title: "Extra Information (Optional)" },
  { id: 7, title: "Consent" },
];

export function stepImageName(
  step: number,
  state: "black" | "white" | "success"
) {
  if (state === "success") return `success-box.png`;
  return `step-${step}-${state}.png`;
}
