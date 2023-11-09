export const formatTimeFromSeconds = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const remainingSeconds = seconds % 3600;
  const minutes = Math.floor(remainingSeconds / 60);
  const remainingSecs = remainingSeconds % 60;

  // Funkce pro formátování čísel na dvoumístné řetězce (např. 1 => "01")
  const formatNumber = (number, defNull = true) => {
    return number < 10 ? defNull ? "0" + number : number.toString() : number.toString();
  };

  const formattedTime = `${formatNumber(hours, false)}:${formatNumber(
    minutes
  )}:${formatNumber(remainingSecs)}`;
  return formattedTime;
};

export const formatDateToLocalSlovak = (dateTimeStr) => {
  const options = {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    // hour: "2-digit",
    // minute: "2-digit",
    // second: "2-digit",
  };
  const date = new Date(dateTimeStr);

  return date.toLocaleString("sk-SK", options);
};

export const calculateAveragePace = (time, distance) => {
  // Čas ve formátu "HH:mm:ss" na sekundy
  const timeArray = time.split(":");
  const hours = parseInt(timeArray[0]);
  const minutes = parseInt(timeArray[1]);
  const seconds = parseInt(timeArray[2]);
  const totalTimeInSeconds = hours * 3600 + minutes * 60 + seconds;

  // Průměrné tempo na kilometr (tempo) ve formátu "mm:ss" na kilometr
  const paceInSeconds = totalTimeInSeconds / distance;
  const paceMinutes = Math.floor(paceInSeconds / 60);
  const paceSeconds = Math.round(paceInSeconds % 60);

  // Funkce pro formátování čísel na dvoumístné řetězce (např. 1 => "01")
  const formatNumber = (number) => {
    return number < 10 ? "0" + number : number.toString();
  };

  const formattedPace = `${formatNumber(paceMinutes)}:${formatNumber(
    paceSeconds
  )}`;
  return formattedPace;
};

export const getLastWeekDates = () => {
  const currentDate = new Date();
  const currentDay = currentDate.getDay(); // Neděle = 0, Pondělí = 1, ..., Sobota = 6
  console.log(currentDay, 'currentDay');

  const daysToLastMonday = currentDay === 1 ? 0 : (currentDay === 0 ? 6 : currentDay - 1); // Kolik dní zpět od aktuálního dne je pondělí minulého týdne
  console.log(daysToLastMonday, 'daysToLastMonday');

  let lastMonday = new Date(currentDate);
  lastMonday.setDate(currentDate.getDate() - daysToLastMonday);
  lastMonday.setDate(lastMonday.getDate() - 7);

  let lastSunday = new Date(lastMonday);
  lastSunday.setDate(lastMonday.getDate() + 6);

  let currentMonday = new Date(currentDate);
  currentMonday.setDate(currentDate.getDate() - (currentDay === 0 ? 6 : currentDay - 1));


  lastMonday = lastMonday.toISOString()
  lastSunday = lastSunday.toISOString()
  currentMonday = currentMonday.toISOString()
  return { lastMonday, lastSunday, currentMonday };
}

export const getDaysBetweenDates = (startDate, endDate) => {
  let start = new Date(startDate)
  let end = new Date(endDate)

  let daysArray = [];
  let currentDate = new Date(start);

  while (currentDate <= end) {
    daysArray.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  daysArray =daysArray.map(e => e.toISOString())

  return daysArray;
}