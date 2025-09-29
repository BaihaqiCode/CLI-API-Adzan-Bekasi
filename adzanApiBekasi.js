async function getDataAdzan() {
  try {
    const response = await fetch("https://api.aladhan.com/v1/timingsByAddress/today?address=Bekasi,Indonesia&method=20");
    const dataAdzan = await response.json();
    const scheduleAdzan = dataAdzan.data.timings;
    console.log(`shubuh: ${scheduleAdzan.Fajr}`);
    console.log(`Dzuhur: ${scheduleAdzan.Dhuhr}`);
    console.log(`Ashar: ${scheduleAdzan.Asr}`);
    console.log(`Maghrib: ${scheduleAdzan.Maghrib}`);
    console.log(`Isya: ${scheduleAdzan.Isha}`);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getDataAdzan();