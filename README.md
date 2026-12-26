# Custom MagicMirror² Smart Dashboard

![MagicMirror Dashboard Preview](preview.png)

A personalized Raspberry Pi smart mirror dashboard designed with a high-contrast **Greek Blue (`#5fa5ff` / `#00A3E0`)** and pure **OLED Black (`#000000`)** theme.

## Screen Layout & Features

### Top Left — Spartathlon 2027 Race Countdown (`MMM-Sparta`)
* Custom module built specifically for the **246 km Athens-to-Sparta** ultramarathon (`2027-09-25T07:00:00`).
* Displays the Spartathlon course silhouette map on the left alongside a live `Days / Hours / Minutes / Seconds` countdown badge on the right.

### Bottom Left — Visited Countries Flag Grid (`helloworld`)
* Compact 2-column table displaying **37 visited countries and territories** with crisp PNG flag icons served via [Flagpedia.net](https://flagpedia.net) (`flagcdn.com`).
* Positioned cleanly beneath the world map layer and above the bottom news ticker.

### Center — Interactive Travel & Flight Map (`MMM-iHaveBeenThere`)
* Highlights all **37 visited destinations** in pale blue with animated flight arcs originating from **Phoenix, AZ** (including legs to Barrow, Hyder, and Kona).
* Layered on `z-index: 50` so flight paths and the amber aircraft icon remain visible across the center canvas.

### Top Right — Sparta Clock, 12-Day Weather & Market Index
* **Sparta Local Clock (`clock`):** Live 24-hour time and date for `Europe/Athens` (`Σπαρτη`) with a Greek flag header icon.
* **Sparta Weather & 12-Day Forecast (`weather`):** Current conditions and an extended 12-day Open-Meteo forecast for Sparta, Greece (`37.0745, 22.4303`).
* **Financial Market HUD (`MMM-MktIndex`):** Compact market table tracking **DOW 30, Nasdaq, S&P 500, 10yr Bond, Crude Oil, and EUR/USD** with color-coded directional indicators.

### Bottom Bar — World News Ticker (`newsfeed`)
* Rotating headlines from **BBC World News** styled in compact typography along the bottom edge.

## Repository Structure

* `config/config.js` — Main MagicMirror² module configuration and layout positions.
* `config/custom.css` — Custom OLED black & Greek blue theme, responsive scaling, and z-index layering rules.
* `modules/MMM-Sparta/` — Custom Spartathlon countdown module and route graphics.
* `modules/MMM-iHaveBeenThere/` — Customized world travel map module.
* `modules/MMM-MktIndex/` — Yahoo Finance market index module.

## Installation & Setup

1. Install [MagicMirror²](https://magicmirror.builders) on your Raspberry Pi.
2. Copy `config/` and `modules/` from this repository into `~/MagicMirror/`.
3. Install dependencies for the third-party modules:
   ```bash
   cd ~/MagicMirror/modules/MMM-iHaveBeenThere && npm install
   cd ~/MagicMirror/modules/MMM-MktIndex && npm install

cd ~/Desktop/my-magicmirror-github && \
python3 -c '
p = "README.md"
txt = open(p).read()
old = "4. **Optional (12-Day Forecast Support):** MagicMirror\x27s built-in Open-Meteo provider caps daily forecasts at 7 days by default. To display all 12 days, update `maxEntriesLimit` from `7` to `15` in `~/MagicMirror/defaultmodules/weather/providers/openmeteo.js`."
new = """4. **Optional (12-Day Forecast Support):** MagicMirror\x27s built-in Open-Meteo provider caps daily forecasts at 7 days by default. Run this command to raise `maxEntriesLimit` from `7` to `15` and display all 12 days:
   ```bash
   sed -i \x27s/\\["daily", "forecast"\\]\\.includes(this\\.config\\.type) ? 7 :/["daily", "forecast"].includes(this.config.type) ? 15 :/\x27 ~/MagicMirror/defaultmodules/weather/providers/openmeteo.js
   ```"""
assert old in txt, "Step 4 text not found"
open(p, "w").write(txt.replace(old, new, 1))
print("Updated Step 4 in README.md!")
' && \
git add README.md && \
git commit -m "Add exact 12-day Open-Meteo patch command to README" && \
git push

cd ~/Desktop/my-magicmirror-github && \
cat << 'EOF' > README.md
# Custom MagicMirror² Smart Dashboard

![MagicMirror Dashboard Preview](preview.png)

A personalized Raspberry Pi smart mirror dashboard designed with a high-contrast **Greek Blue (`#5fa5ff` / `#00A3E0`)** and pure **OLED Black (`#000000`)** theme.

## Screen Layout & Features

### Top Left — Spartathlon 2027 Race Countdown (`MMM-Sparta`)
* Custom module built specifically for the **246 km Athens-to-Sparta** ultramarathon (`2027-09-25T07:00:00`).
* Displays the Spartathlon course silhouette map on the left alongside a live `Days / Hours / Minutes / Seconds` countdown badge on the right.

### Bottom Left — Visited Countries Flag Grid (`helloworld`)
* Compact 2-column table displaying **37 visited countries and territories** with crisp PNG flag icons served via [Flagpedia.net](https://flagpedia.net) (`flagcdn.com`).
* Positioned cleanly beneath the world map layer and above the bottom news ticker.

### Center — Interactive Travel & Flight Map (`MMM-iHaveBeenThere`)
* Highlights all **37 visited destinations** in pale blue with animated flight arcs originating from **Phoenix, AZ** (including legs to Barrow, Hyder, and Kona).
* Layered on `z-index: 50` so flight paths and the amber aircraft icon remain visible across the center canvas.

### Top Right — Sparta Clock, 12-Day Weather & Market Index
* **Sparta Local Clock (`clock`):** Live 24-hour time and date for `Europe/Athens` (`Σπαρτη`) with a Greek flag header icon.
* **Sparta Weather & 12-Day Forecast (`weather`):** Current conditions and an extended 12-day Open-Meteo forecast for Sparta, Greece (`37.0745, 22.4303`).
* **Financial Market HUD (`MMM-MktIndex`):** Compact market table tracking **DOW 30, Nasdaq, S&P 500, 10yr Bond, Crude Oil, and EUR/USD** with color-coded directional indicators.

### Bottom Bar — World News Ticker (`newsfeed`)
* Rotating headlines from **BBC World News** styled in compact typography along the bottom edge.

## Repository Structure

* `config/config.js` — Main MagicMirror² module configuration and layout positions.
* `config/custom.css` — Custom OLED black & Greek blue theme, responsive scaling, and z-index layering rules.
* `modules/MMM-Sparta/` — Custom Spartathlon countdown module and route graphics.
* `modules/MMM-iHaveBeenThere/` — Customized world travel map module.
* `modules/MMM-MktIndex/` — Yahoo Finance market index module.

## Installation & Setup

1. Install [MagicMirror²](https://magicmirror.builders) on your Raspberry Pi.
2. Copy `config/` and `modules/` from this repository into `~/MagicMirror/`.
3. Install dependencies for the third-party modules:

        cd ~/MagicMirror/modules/MMM-iHaveBeenThere && npm install
        cd ~/MagicMirror/modules/MMM-MktIndex && npm install

4. **Optional (12-Day Forecast Support):** MagicMirror's built-in Open-Meteo provider caps daily forecasts at 7 days by default. Run this command to raise `maxEntriesLimit` from `7` to `15` and display all 12 days:

        sed -i 's/\["daily", "forecast"\].includes(this.config.type) ? 7 :/["daily", "forecast"].includes(this.config.type) ? 15 :/' ~/MagicMirror/defaultmodules/weather/providers/openmeteo.js

5. Validate your configuration and restart MagicMirror:

        cd ~/MagicMirror && node --run config:check && pm2 restart MagicMirror

## Credits & Attribution

* **MagicMirror² Platform:** Created by [Michael Teeuw](https://magicmirror.builders).
* **Custom Layout, Theme & Modules:** Implemented by **Christina Austin**.
* **Country Flag Icons:** Provided by [Flagpedia.net](https://flagpedia.net).
