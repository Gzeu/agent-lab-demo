export function greet(name = "lume") {
  if (name === null) name = "lume";
  return `Salut, ${name}!`;
}
