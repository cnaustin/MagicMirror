# Custom MagicMirror² Setup

Custom configuration, Greek blue & OLED black theme, and modules by **Christina Austin** (built on [MagicMirror²](https://magicmirror.builders) by Michael Teeuw).

## Included Modules & Customizations
* **MMM-Sparta:** Custom Spartathlon 2027 countdown (`2027-09-25T07:00:00`) with route map.
* **MMM-iHaveBeenThere:** Customized world travel map highlighting 37 visited countries/territories.
* **MMM-MktIndex:** Styled financial market HUD table.
* **Visited Countries Grid:** 2-column flag table (`helloworld` + `flagcdn.com`).
* **Clock & Weather:** Sparta, Greece (`Europe/Athens`) clock with Greek flag header + 12-day Open-Meteo forecast.

## Installation
1. Install [MagicMirror²](https://magicmirror.builders) and copy `config/` and `modules/` into `~/MagicMirror/`.
2. Install dependencies for the third-party modules:
   ```bash
   cd ~/MagicMirror/modules/MMM-iHaveBeenThere && npm install
   cd ~/MagicMirror/modules/MMM-MktIndex && npm install


cat << 'EOF' > ~/Desktop/my-magicmirror-github/README.md
# Custom MagicMirror² Setup

Custom configuration, Greek blue & OLED black theme, and modules by **Christina Austin** (built on [MagicMirror²](https://magicmirror.builders) by Michael Teeuw).

## Included Modules & Customizations
* **MMM-Sparta:** Custom Spartathlon 2027 countdown (`2027-09-25T07:00:00`) with route map.
* **MMM-iHaveBeenThere:** Customized world travel map highlighting 37 visited countries and territories.
* **MMM-MktIndex:** Styled financial market HUD table.
* **Visited Countries Grid:** 2-column flag table powered by [Flagpedia.net](https://flagpedia.net) (`flagcdn.com`).
* **Clock & Weather:** Sparta, Greece (`Europe/Athens`) clock with Greek flag header and 12-day Open-Meteo forecast.

## Installation
1. Install [MagicMirror²](https://magicmirror.builders) and copy `config/` and `modules/` into `~/MagicMirror/`.
2. Install dependencies for the third-party modules by running `npm install` inside `~/MagicMirror/modules/MMM-iHaveBeenThere` and `~/MagicMirror/modules/MMM-MktIndex`.
3. Optional: To enable the 12-day Open-Meteo forecast, change `maxEntriesLimit` from `7` to `15` in `~/MagicMirror/defaultmodules/weather/providers/openmeteo.js`.
