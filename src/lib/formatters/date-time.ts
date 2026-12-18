

const STUDIO_TIMEZONE = "Africa/Cairo";

export const formatStudioDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: STUDIO_TIMEZONE,
});

export const formatStudioTime = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: STUDIO_TIMEZONE,
});


/* export const formatStudioDateTime = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: STUDIO_TIMEZONE,
}); */
