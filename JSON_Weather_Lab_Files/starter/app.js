// JSON Weather Lab
// Name: ____________________
//
// We'll build this page together, one part at a time. Each part starts with
// a short demo; then it's your turn. Don't change the ids in index.html.
//
// The data is a 4-day Open-Meteo forecast for the Great Falls area. It's in
// the <script id="weatherData"> element at the bottom of index.html (and in
// weatherData.json, which is the same text).
//
// Keep the Console open the whole time (F12).

// ===== Part 1: Load the JSON (Sections 4.1.1, 4.1.2)
// TODO 1a: Get the text of #weatherData and log its typeof.
// TODO 1b: Parse it into a const named data. Log typeof data, then data.
// TODO 1c (your turn): Show this in #location:
//   Location: 47.48983, -111.31442 (America/Denver)

// ===== Part 2: Read values from nested data (Sections 3.2.3, 5.1.1, 5.1.3)
// TODO 2 (your turn): Show today's weather in #today, like this:
//   Today (2026-11-23): high 32.2°F, low 3.3°F, wind 2.8 mp/h
// Every value and unit must come from data (units are in data.daily_units).

// ===== Part 3: Loop through the days (Sections 5.1.2, 5.2.1, 5.2.3)
// Weather codes used by Open-Meteo, with a description for each
const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Freezing fog",
  61: "Light rain",
  71: "Light snow",
};
// TODO 3 (your turn): Add one <li> to #forecast for each day, like this:
//   2026-11-23: Fog, low 3.3°F, high 32.2°F
// Look up each day's description in WEATHER_CODES. Codes that aren't
// in the list show "Unknown".

// ===== Part 4: Build and display new JSON (Sections 3.2.2, 4.2.1, 4.2.2)
// TODO 4a (your turn): Build an array named days with one object per day:
//   { date: "2026-11-23", conditions: "Fog", low: 3.3, high: 32.2, wind: 2.8 }
// TODO 4b: Show it with console.table(days).
// TODO 4c (your turn): Use filter() to count the days with wind of 10 or
//   more, and show "Windy days (10+ mph): 2" in #windy.
// TODO 4d (your turn): Show days in #output as JSON indented by 2 spaces.
let wxData = getWxData();
console.log(`Steve: ${wxData}`);

const wx = getWxData();

obj = JSON.parse(wx);

console.log(obj.latitude);
function getWxData() {
  return `
    "latitude": 47.48983,
    "longitude": -111.31442,
    "generationtime_ms": 1.484513282775879,
    "utc_offset_seconds": -25200,
    "timezone": "America/Denver",
    "timezone_abbreviation": "GMT-7",
    "elevation": 1015,
    "daily_units": {
        "time": "iso8601",
        "weather_code": "wmo code",
        "temperature_2m_min": "°F",
        "temperature_2m_max": "°F",
        "wind_speed_10m_max": "mp/h"
    },
    "daily": {
        "time": [
            "2026-11-23",
            "2026-11-24",
            "2026-11-25",
            "2026-11-26"
        ],
        "weather_code": [
            45,
            3,
            3,
            3
        ],
        "temperature_2m_min": [
            3.3,
            20.7,
            25.2,
            25.4
        ],
        "temperature_2m_max": [
            32.2,
            37.5,
            38.6,
            43.2
        ],
        "wind_speed_10m_max": [
            2.8,
            5,
            11.6,
            23.5
        ]
    }
}`;
}
