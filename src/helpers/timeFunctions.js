export const formatTimeFromSeconds = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const remainingSeconds = seconds % 3600;
  const minutes = Math.floor(remainingSeconds / 60);
  const remainingSecs = remainingSeconds % 60;

  // Funkce pro formátování čísel na dvoumístné řetězce (např. 1 => "01")
  const formatNumber = (number, defNull = true) => {
    return number < 10 ? defNull?"0"+ number:  number.toString() : number.toString();
  };

  const formattedTime = `${formatNumber(hours,false)}:${formatNumber(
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
