export function getFieldErrors(error) {
  if (!error?.details) return {};
  return error.details.reduce(
    (acc, detail) => ({ ...acc, [detail.field]: detail.message }),
    {}
  );
}

export function getSpeakersError(error) {
  if (!error?.details) return null;
  // startsWith : vérifie qu'une chaîne commence par un texte donné
  const messages = error.details
    .filter((detail) => detail.field.startsWith("speakers"))
    .map((detail) => detail.message);
  return messages.length > 0 ? messages.join(" · ") : null;
}
