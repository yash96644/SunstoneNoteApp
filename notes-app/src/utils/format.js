export const formatDateTime = (dateString) => {
  const date = new Date(dateString)
  const dateStr = date.toISOString().split('T')[0]
  const timeStr = date.toTimeString().split(' ')[0].substring(0, 5)
  return `${dateStr} ${timeStr}`
}
