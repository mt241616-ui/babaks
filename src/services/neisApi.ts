/**
 * Checks whether school meal exists for today via NEIS Open API.
 * Returns boolean if successfully retrieved, or null if API values are missing or call fails.
 */
export async function fetchTodayMealExists(): Promise<boolean | null> {
  const key = import.meta.env.VITE_NEIS_KEY || '';
  const officeCode = import.meta.env.VITE_NEIS_OFFICE_CODE;
  const schoolCode = import.meta.env.VITE_NEIS_SCHOOL_CODE;

  // If required environment variables are missing, do not attempt call and fallback to manual toggle
  if (!officeCode || !schoolCode) {
    console.log('NEIS environment variables are missing. Using manual meal toggle.');
    return null;
  }

  // Get current date in YYYYMMDD format
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const date = String(today.getDate()).padStart(2, '0');
  const yyyymmdd = `${year}${month}${date}`;

  let url = `https://open.neis.go.kr/hub/mealServiceDietInfo?Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_YMD=${yyyymmdd}`;
  if (key) {
    url += `&KEY=${key}`;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`NEIS API responded with status ${response.status}`);
    }
    const data = await response.json();

    // Check if meal service diet info is returned
    if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
      const rows = data.mealServiceDietInfo[1].row;
      // If there are rows, we have meal info
      return rows.length > 0;
    }
    
    // If the API says 'INFO-200' (no data for that date), it means no meal exists for today (e.g. weekend/vacation)
    if (data.RESULT && data.RESULT.CODE === 'INFO-200') {
      return false;
    }

    return false;
  } catch (error) {
    console.warn('NEIS API fetch failed, falling back to manual toggle:', error);
    return null;
  }
}
