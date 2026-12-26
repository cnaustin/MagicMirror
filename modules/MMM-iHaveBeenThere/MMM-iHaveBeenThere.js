/* ============================================================================
 * MagicMirrorÂ² Configuration & Custom Implementation
 *
 * MagicMirrorÂ² Founder & Creator: Michael Teeuw (https://magicmirror.builders)
 * Custom Implementation, Layout & Modules: Christina Austin
 * Last Updated: 2026-12-26
 * ============================================================================ */

/*
 * MagicMirrorÂ²
 * Module: MMM-iHaveBeenThere
 *
 * By Sebastian Merkel
 * MIT Licensed.
 */
Module.register("MMM-iHaveBeenThere", {
  // Default module config.
  defaults: {
    title: "My Holidays",
    AnimationEnabled: true,  // enable / disable the plane animation
    pauseDuration: 3.0,      // plane at point time in s
    animationDuration: 10.0, // plane in air duration in s, raspberry pi A, B, B+ is really slow and lags in the anmation. On Modell 2 & 3 one may set on 2.5s.
    displayDesc: true,       // display the names of destinations
    zoomLevel: 4.5,          // central europe
    zoomLongitude: -2,       // central europe
    zoomLatitude: 46,        // central europe

    home_lat: 48.1548256,
    home_lon: 11.4017537,
    home_desc: "MÃ¼nchen",

    away_lat: [
      48.8588377,
      51.5285582,
      44.3569914,
      41.0049822
    ],
    away_lon: [
      2.2775175,
      -0.2416802,
      24.6273942,
      28.7319992
    ],
    away_desc: [
      "Paris 1999",
      "London 2005",
      "Bukarest 2010",
      "Istanbul 2010"
    ],

    trip: [
      false,
      false,
      false,
      true
    ],

    colorCountries: "#BDBDBD",
    colorCountryBorders: "#000000",
    colorTargetPoints: "#FFFFFF",
    colorPlane: "#FF6D00",  //"#FF0000",
    colorPlaneLine: "#FFFFFF",
    colorLegendBorder: "#FFFFFF",
    colorLegendFont: "#FFFFFF",
    colorTitleFont: "#FFFFFF"
  },

  // Define required scripts.
  getScripts () {
    return [
      this.file("node_modules/ammap3/ammap/ammap.js"),
      this.file("node_modules/ammap3/ammap/maps/js/worldLow.js")
    ];
  },

  // Override dom generator.
  getDom () {
    const wrapper = document.createElement("div");
    wrapper.style.width = "100%";
    wrapper.style.position = "relative";

    // ðŸ’¡ CREATE A CENTERED HTML TITLE ELEMENT
    const titleElement = document.createElement("div");
    titleElement.innerHTML = this.config.title; if (!this.config.title) titleElement.style.display = "none";
    titleElement.style.textAlign = "center";
    titleElement.style.width = "100%";
    titleElement.style.fontSize = "42px";
    titleElement.style.fontWeight = "800";
    titleElement.style.color = "#FFFFFF";
    titleElement.style.letterSpacing = "4px";       // ðŸ‘ˆ Clean, modern tracking (spaced letters)
    titleElement.style.marginBottom = "10px"; // Space between title and map
    // ðŸ’¡ THE GRADIENT ENGINE (Creates a flawless text color transition)
    titleElement.style.background = "linear-gradient(90deg, #ffffff 0%, #70a1ff 50%, #1e90ff 100%)";
    titleElement.style.webkitBackgroundClip = "text";
    titleElement.style.webkitTextFillColor = "transparent";
    
    // Adds a soft back-glow behind the transparent gradient text
    titleElement.style.filter = "drop-shadow(0px 2px 8px rgba(255, 255, 255, 0.15))";
  
    // ðŸ‘‡ ADD THIS LINE TO NUDGE IT RIGHT
    titleElement.style.paddingLeft = "100px";   // Increase this number to push it further
    wrapper.appendChild(titleElement);

    // Map container element
    const mapDiv = document.createElement("div");
    mapDiv.style.width = "100%";
    mapDiv.style.height = "800px";
    mapDiv.id = "MapDiv";
    wrapper.appendChild(mapDiv);

    return wrapper;
  },


  // function to create the legend and its items
  createLegend () {
    const legend = {
      fontSize: 14,
      width: 425,
      maxColumns: 2,
      backgroundAlpha: 0.0,
      borderColor: this.config.colorLegendBorder,
      borderAlpha: 0,
      top: 100,
      left: 15,
      horizontalGap: 0,
      useMarkerColorForLabels: true,
      data: []
    };

    // ðŸ’¡ Automated Helper to generate a flag emoji for ANY country or city text string
    function getFlagEmoji(text) {
      if (!text) return "";
      var clean = text.toLowerCase();

      // 1. DIRECT HARDCODED DICTIONARY (Best for custom titles, phrases, and specific cities)
      if (clean.includes("paris") || clean.includes("france")) return " ðŸ‡«ðŸ‡·";
      if (clean.includes("london") || clean.includes("uk") || clean.includes("united kingdom") || clean.includes("england")) return " ðŸ‡¬ðŸ‡§";
      if (clean.includes("bukarest") || clean.includes("romania")) return " ðŸ‡·ðŸ‡´";
      if (clean.includes("istanbul") || clean.includes("turkey")) return " ðŸ‡¹ðŸ‡·";
      if (clean.includes("perth") || clean.includes("australia")) return " ðŸ‡¦ðŸ‡º";
      if (clean.includes("sparta") || clean.includes("sparti") || clean.includes("ÏƒÏ€Î±ÏÏ„Î·") || clean.includes("greece")) return " ðŸ‡¬ðŸ‡·";
      if (clean.includes("united states") || clean.includes("us") || clean.includes("usa") || clean.includes("new york")) return " ðŸ‡ºðŸ‡¸";
      if (clean.includes("iceland")) return " ðŸ‡®ðŸ‡¸";
      if (clean.includes("seoul") || clean.includes("korea")) return " ðŸ‡°ðŸ‡·";
      if (clean.includes("mÃ¼nchen") || clean.includes("germany") || clean.includes("munich")) return " ðŸ‡©ðŸ‡ª";
      
      // ðŸ’¡ ADD ANY MISSING CITIES OR PHRASES RIGHT HERE:
      if (clean.includes("tokyo") || clean.includes("japan")) return " ðŸ‡¯ðŸ‡µ";
      if (clean.includes("rome") || clean.includes("italy")) return " ðŸ‡®ðŸ‡¹";
      if (clean.includes("barcelona") || clean.includes("madrid") || clean.includes("spain")) return " ðŸ‡ªðŸ‡¸";
      
      // ðŸ’¡ ADDED MISSING COUNTRIES & REGIONS RIGHT HERE:
      if (clean.includes("wales")) return " ðŸ´ó §ó ¢ó ·ó ¬ó ³ó ¿";
      if (clean.includes("northern ireland")) return " ðŸ‡¬ðŸ‡§"; // Fallback to UK flag for cross-platform system font compatibility
      if (clean.includes("bahamas")) return " ðŸ‡§ðŸ‡¸";
      if (clean.includes("jordan")) return " ðŸ‡¯ðŸ‡´";
      if (clean.includes("equador") || clean.includes("ecuador") || clean.includes("galapagos")) return " ðŸ‡ªðŸ‡¨";
      if (clean.includes("chile")) return " ðŸ‡¨ðŸ‡±";
      if (clean.includes("china")) return " ðŸ‡¨ðŸ‡³"; 
      if (clean.includes("india")) return " ðŸ‡®ðŸ‡³";
      if (clean.includes("peru")) return " ðŸ‡µðŸ‡ª";
      if (clean.includes("new zealand")) return " ðŸ‡³ðŸ‡¿";
      if (clean.includes("colombia")) return " ðŸ‡¨ðŸ‡´";
      if (clean.includes("israel")) return " ðŸ‡®ðŸ‡±";
      if (clean.includes("virgin islands")) return " ðŸ‡»ðŸ‡¬"; // Standard British Virgin Islands flag mapping
      if (clean.includes("puerto rico")) return " ðŸ‡µðŸ‡·";

      // 2. FALLBACK DICTIONARY (Extracts plain names like "Greece 2024" -> "Greece")
      var countryOnly = text.replace(/[0-9]/g, '').trim().toLowerCase();
      
      var lookupTable = {
        "spain": "ES", "italy": "IT", "netherlands": "NL", "belgium": "BE", "portugal": "PT",
        "canada": "CA", "mexico": "MX", "brazil": "BR", "japan": "JP", "china": "CN", 
        "egypt": "EG", "south africa": "ZA", "thailand": "TH", "austria": "AT", "switzerland": "CH", 
        "sweden": "SE", "norway": "NO", "denmark": "DK", "finland": "FI", "poland": "PL",
        "ireland": "IE", "scotland": "GB", "croatia": "HR", "greece": "GR"
      };

      var isoCode = lookupTable[countryOnly];
      if (isoCode) {
        return " " + String.fromCodePoint(...[...isoCode.toUpperCase()].map(c => c.charCodeAt(0) + 127397));
      }
      
      return ""; 
    }

    // Commend this out to hide the country legend
    for (let i = 0; i < this.arrayLength; i++) {
      const originalTitle = this.config.away_desc[i];
      const flag = getFlagEmoji(originalTitle);

      const LegendItem = {
        title: originalTitle + flag, 
        markerType: "none",
        color: this.config.colorLegendFont
      };

      legend.data.push(LegendItem);
    }

    return legend;
  },



  // creates the lat coordinates with a dynamic trip detour to Barrow, AK
  createLinesLat () {
    const lat = [];
    for (let i = 0; i < this.arrayLength; i++) {
      if (this.config.trip[i] === true && i > 0) {
        lat.push(this.config.away_lat[i - 1]);
      } else {
        lat.push(this.config.home_lat);
      }
      
      // âœˆï¸ If visiting the United States, inject flight legs to Barrow, Hyder, AND Kona
      if (this.config.away_desc[i] === "United States") {
        lat.push(71.2906);  // Barrow Lat
        lat.push(55.9161);  // Hyder Lat
        lat.push(19.6396);  // Kona Lat
      }
      lat.push(this.config.away_lat[i]);
    }
    return lat;
  },

  // creates the lon coordinates with a dynamic trip detour to Barrow, AK
  createLinesLon () {
    const lon = [];
    for (let i = 0; i < this.arrayLength; i++) {
      if (this.config.trip[i] === true && i > 0) {
        lon.push(this.config.away_lon[i - 1]);
      } else {
        lon.push(this.config.home_lon);
      }

      // âœˆï¸ If visiting the United States, inject flight legs to Barrow, Hyder, AND Kona
      if (this.config.away_desc[i] === "United States") {
        lon.push(-156.7886); // Barrow Lon
        lon.push(-130.0247); // Hyder Lon
        lon.push(-155.9969); // Kona Lon
      }
      lon.push(this.config.away_lon[i]);
    }
    return lon;
  },



  // creates all lines of the map
  createLines () {
    const lines = [
      {
        id: "Plane",
        arc: -0.85,
        alpha: 0.3,
        latitudes: this.createLinesLat(),
        longitudes: this.createLinesLon()
      },
      {
        id: "GroundShadow",
        alpha: 0,
        color: "#000000",
        latitudes: this.createLinesLat(),
        longitudes: this.createLinesLon()
      }
    ];
    return lines;
  },

  // creates all images of the map
  createImages () {
    const images = [];
    // add home image
    const home = {
      svgPath: this.targetSVG,
      title: this.config.home_desc,
      // label: "zu Hause",
      color: this.config.colorTargetPoints,
      labelColor: this.config.colorTargetPoints,
      latitude: this.config.home_lat,
      longitude: this.config.home_lon,
      scale: 0.5  // Origin country circle
    };
    images.push(home);

    // add destination images
    for (let i = 0; i < this.arrayLength; i++) {
      const dest = {
        svgPath: this.targetSVG,
        title: this.config.away_desc[i],
        // label: "zu Hause",
        color: this.config.colorTargetPoints,
        labelColor: this.config.colorTargetPoints,
        latitude: this.config.away_lat[i],
        longitude: this.config.away_lon[i],
        scale: 0.5  // Destination country circle
      };
      images.push(dest);
    }
    
    // ðŸ’¡ INJECT BARROW Target Circle HERE (Plots on map without adding to text list)
    const barrowCircle = {
      svgPath: this.targetSVG,
      title: "Barrow AK ðŸ‡ºðŸ‡¸",
      color: this.config.colorTargetPoints,
      labelColor: this.config.colorTargetPoints,
      latitude: 71.2906,
      longitude: -156.7886,
      scale: 0.5
    };
    images.push(barrowCircle);
    
    // ðŸ’¡ INJECT HYDER Target Circle HERE (Plots on map without adding to text list)
    const hyderCircle = {
      svgPath: this.targetSVG,
      title: "Hyder AK ðŸ‡ºðŸ‡¸",
      color: this.config.colorTargetPoints,
      labelColor: this.config.colorTargetPoints,
      latitude: 55.9161,
      longitude: -130.0247,
      scale: 0.5
    };
    images.push(hyderCircle);
    
    // ðŸ’¡ INJECT KONA Target Circle HERE (Plots on map without adding to text list)
    const konaCircle = {
      svgPath: this.targetSVG,
      title: "Kona HI ðŸ‡ºðŸ‡¸",
      color: this.config.colorTargetPoints,
      labelColor: this.config.colorTargetPoints,
      latitude: 19.6396,
      longitude: -155.9969,
      scale: 0.5
    };
    images.push(konaCircle);

    // plane shadow
    if (this.config.AnimationEnabled === true) {
      const planeShadow = {
        svgPath: this.planeSVG,
        positionOnLine: 0,
        color: this.config.colorPlane,
        alpha: 0.4,
        animateAlongLine: true,
        lineId: "GroundShadow",
        flipDirection: true,
        loop: true,
        scale: 0.13,  // Airplane size
        positionScale: 1.3
      };
      images.push(planeShadow);

      // plane in the air
      const plane = {
        svgPath: this.planeSVG,
        positionOnLine: 0,
        color: this.config.colorPlane,
        alpha: 0.8,
        animateAlongLine: true,
        lineId: "Plane",
        flipDirection: true,
        loop: true,
        scale: 0.13,  // Airplane size
        positionScale: 1.8
      };
      images.push(plane);
    }
    return images;
  },

  start () {
    const MyMapPaintDelay_ms = 100; // delay for painting the map. 300ms needed for pi b+

    // calc min number from away_lat and away_lon
    // later we only take as much elements as the smallest array contains in order not
    // to get a array access violation
    this.arrayLength = Math.min(
      this.config.away_lat.length,
      this.config.away_lon.length
    );

    // if we are displaying the descriptions, include it in minimum size calculations
    // this removes the need to include the descriptions if you aren't showing them
    if (this.config.displayDesc) {
      this.arrayLength = Math.min(
        this.config.away_desc.length,
        this.arrayLength
      );
    }

    // setting plant and target svg's
    this.targetSVG =
      "M9,0C4.029,0,0,4.029,0,9s4.029,9,9,9s9-4.029,9-9S13.971,0,9,0z M9,15.93 c-3.83,0-6.93-3.1-6.93-6.93S5.17,2.07,9,2.07s6.93,3.1,6.93,6.93S12.83,15.93,9,15.93 M12.5,9c0,1.933-1.567,3.5-3.5,3.5S5.5,10.933,5.5,9S7.067,5.5,9,5.5 S12.5,7.067,12.5,9z";
    this.planeSVG =
      "m2,106h28l24,30h72l-44,-133h35l80,132h98c21,0 21,34 0,34l-98,0 -80,134h-35l43,-133h-71l-24,30h-28l15,-47";

    // creating lines
    const MyLines = this.createLines();
    // creating images
    const MyImages = this.createImages();

    // create map
    const MyMap = AmCharts.makeChart(
      "MapDiv",
      {
        type: "map",
        // fontFamily: "Roboto",
        responsive: { enabled: true },
        titles: [],
        marginTop: 40,
        marginBottom: 40,
        marginLeft: 0,
        marginRight: 150,
        handDrawn: false,
        zoomControl: {
          homeButtonEnabled: false,
          panControlEnabled: false,
          zoomControlEnabled: false
        },
        dataProvider: {
          map: "worldLow",
          zoomLevel: this.config.zoomLevel,
          zoomLongitude: this.config.zoomLongitude,
          zoomLatitude: this.config.zoomLatitude,
          lines: MyLines,
          images: MyImages,
          // --- ADD THIS BLOCK TO MAP YOUR VISITED COUNTRIES ---
          areas: this.config.away_desc.map(function(countryName) {
          var countryId = "";
        
          if (countryName === "United States") countryId = "US";
          if (countryName === "Greece") countryId = "GR";
          if (countryName === "Australia") countryId = "AU";
          if (countryName === "Austria") countryId = "AT";
          if (countryName === "Bahamas") countryId = "BS";
          if (countryName === "Brazil") countryId = "BR";
          if (countryName === "Canada") countryId = "CA";
          if (countryName === "Chile") countryId = "CL";
          if (countryName === "China") countryId = "CN";
          if (countryName === "Colombia") countryId = "CO";
          if (countryName === "Denmark") countryId = "DK";
          if (countryName === "Egypt") countryId = "EG";
          if (countryName === "England") countryId = "GB";
          if (countryName === "Equador") countryId = "EC";
          if (countryName === "France") countryId = "FR";
          if (countryName === "Galapagos Islands") countryId = "EC";
          if (countryName === "Germany") countryId = "DE";
          if (countryName === "Iceland") countryId = "IS";
          if (countryName === "India") countryId = "IN";
          if (countryName === "Ireland") countryId = "IE";
          if (countryName === "Israel") countryId = "IL";
          if (countryName === "Italy") countryId = "IT";
          if (countryName === "Japan") countryId = "JP"; 
          if (countryName === "Jordan") countryId = "JO";
          if (countryName === "Mexico") countryId = "MX";
          if (countryName === "Netherlands") countryId = "NL";
          if (countryName === "New Zealand") countryId = "NZ";
          // Maps Northern Ireland to the UK map landmass
          if (countryName === "Northern Ireland") countryId = "GB"; 
          if (countryName === "Norway") countryId = "NO";
          if (countryName === "Peru") countryId = "PE";
          if (countryName === "Portugal") countryId = "PT";
          if (countryName === "Puerto Rico") countryId = "PR";
          if (countryName === "Spain") countryId = "ES";
          if (countryName === "Switzerland") countryId = "CH";
          if (countryName === "Turkey") countryId = "TR";
          if (countryName === "Virgin Islands") countryId = "VI";
          if (countryName === "Wales") countryId = "GB";
          
          return {
              id: countryId,
              title: countryName,
              color: "#5fa5ff" // Turns just these targets periwinkle
          };
        })
        },
        areasSettings: {
          // color of countries
          unlistedAreasColor: this.config.colorCountries,
          unlistedAreasAlpha: 0.5,
          // color of country border lines
          unlistedAreasOutlineColor: this.config.colorCountryBorders
        },

        imagesSettings: {
          // color of the points on the map
          color: this.config.colorTargetPoints,
          selectedColor: "#585869",
          pauseDuration: this.config.pauseDuration,
          animationDuration: this.config.animationDuration,
          adjustAnimationSpeed: false
        },

        linesSettings: {
          color: this.config.colorPlaneLine,
          alpha: 0.4
        }
      },
      MyMapPaintDelay_ms
    );

    // add legend to map
    if (this.config.displayDesc) {
      MyMap.addLegend(this.createLegend());
    }
    // add title
    MyMap.addTitle(
      this.config.title,
      25,
      this.config.colorTitleFont,
      1.0,
      true
    );
  }
});
