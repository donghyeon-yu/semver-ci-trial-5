export const foldCase = <Text>(text: Text, ignoreCase?: boolean) =>
  ignoreCase && typeof text === "string" ? text.toLowerCase() : text;
