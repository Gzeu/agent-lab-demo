export function greet(name = "lume") {
  if (name === null || name === undefined) name = "lume";
  return `Salut, ${name}!`;
}
