export function formatDate(isoDate) {
  // toLocaleString : formate une date selon une langue ("fr-FR") et un style
  return new Date(isoDate).toLocaleString("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  });
}
