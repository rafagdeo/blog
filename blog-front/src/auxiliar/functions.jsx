function concat(text) {
  const firstLetter = text.charAt(0);
  const firstLetterCap = firstLetter.toUpperCase();
  const restOfText = text.slice(1);

  return firstLetterCap + restOfText;
}
export default concat;