export function addCalendarMonths(date: Date, months: number) {
  const result = new Date(date)
  const dayOfMonth = result.getDate()

  result.setDate(1)
  result.setMonth(result.getMonth() + months)
  const lastDayOfTargetMonth = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()
  result.setDate(Math.min(dayOfMonth, lastDayOfTargetMonth))

  return result
}
