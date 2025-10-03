export function convertTimestampToDate(timestamp: number | string) {
  let date = new Date(timestamp);
  return date.toDateString();
}


export function convertToMoney(number: number) {
  return number.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


export function shortenText(text: string, num: number) {
  if (text?.length > num) {
    return text?.slice(0, num) + "...";
  } else {
    return text;
  }
}


export function removeUnchangedKeys<T extends Record<string, any>>(original: T, updated: T): Partial<T> {
  const cleanedUpdated: Partial<T> = {};
  for (const key in updated) {
    if (updated.hasOwnProperty(key) && updated[key] !== undefined) {
      console.log(`Comparing key: ${key}, original: ${original[key]}, updated: ${updated[key]}`);
      if (original[key] !== updated[key]) {
        cleanedUpdated[key] = updated[key];
      }

    }
  }
  return cleanedUpdated;

}









