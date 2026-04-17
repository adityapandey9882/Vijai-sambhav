export function isValidImage(src: string): boolean {
  return (
    src.startsWith("http") ||
    src.startsWith("/") ||
    src.startsWith("data:image/") ||
    src.startsWith("blob:")
  );
}
