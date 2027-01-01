export function copyrightYears(start: number, date = new Date()): string {
  const year = Number(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
  }).format(date));

  return year > start ? `${start}-${year}` : String(start);
}
