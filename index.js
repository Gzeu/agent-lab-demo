export function greet(name = "lume") {
  if (typeof name !== "string") name = "lume";
  return `Salut, ${name}!`;
}
