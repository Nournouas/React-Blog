export function getFormattedDate (rawDate) {
  return `${rawDate.getFullYear()}/${rawDate.getMonth() + 1}/${rawDate.getDate()}  ${rawDate.getHours()}:${(rawDate.getMinutes() < 10 ? "0" : "") + rawDate.getMinutes()}`
}