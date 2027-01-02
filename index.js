export function greet(name = "lume") {
  const sanitized = typeof name === "string" ? name.trim() : "lume";
  const finalName = sanitized === "" ? "lume" : sanitized;
  return `Salut, ${finalName}!`;
}
