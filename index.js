export function greet(name = "lume") {
  const sanitizedName = typeof name === "string" ? name.trim() : "lume";
  const finalName = sanitizedName === "" ? "lume" : sanitizedName;
  return `Salut, ${finalName}!`;
}
