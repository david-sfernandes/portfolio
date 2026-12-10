/** "TeraDoc — Safety Documents System" -> { title, subtitle } */
export function splitProjectName(name: string) {
  const [title, ...rest] = name.split(" — ");
  return { title, subtitle: rest.join(" — ") };
}
