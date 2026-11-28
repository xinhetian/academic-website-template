// Add verified contact destinations here. Null values deliberately remain plain text.
const academicLinks = {
  email: null, // "mailto:your-address@example.edu"
  linkedin: null,
  github: null,
  scholar: null,
  orcid: null
};
document.querySelectorAll('[data-contact]').forEach(link => {
  const destination = academicLinks[link.dataset.contact];
  if (destination) link.href = destination;
});
