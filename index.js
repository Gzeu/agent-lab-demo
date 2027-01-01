export function greet(name = "lume") {
  if (typeof name !== "string" || name.trim() === "") name = "lume";
  return `Salut, ${name}!`;
}
