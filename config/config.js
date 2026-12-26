/* ============================================================================
 * MagicMirror² Configuration & Custom Implementation
 * 
 * MagicMirror² Founder & Creator: Michael Teeuw (https://magicmirror.builders)
 * Custom Implementation, Layout & Modules: Christina Austin
 * Last Updated: 2026-12-26
 * ============================================================================ */

let config = {
	address: "0.0.0.0",	// Address to listen on, can be:
							// - "localhost", "127.0.0.1", "::1" to listen on loopback interface
							// - another specific IPv4/6 to listen on a specific interface
							// - "0.0.0.0", "::" to listen on any interface
							// Default, when address config is left out or empty, is "localhost"
	port: 8080,
	basePath: "/",	// The URL path where MagicMirror² is hosted. If you are using a Reverse proxy
									// you must set the sub path here. basePath must end with a /
	ipWhitelist: [],

	useHttps: false,			// Support HTTPS or not, default "false" will use HTTP
	httpsPrivateKey: "",	// HTTPS private key path, only require when useHttps is true
	httpsCertificate: "",	// HTTPS Certificate path, only require when useHttps is true

	language: "en",
	locale: "en-US",   // this variable is provided as a consistent location
			   // it is currently only used by 3rd party modules. no MagicMirror code uses this value
			   // as we have no usage, we  have no constraints on what this field holds
			   // see https://en.wikipedia.org/wiki/Locale_(computer_software) for the possibilities

	logLevel: ["INFO", "LOG", "WARN", "ERROR"], // Add "DEBUG" for even more logging
	timeFormat: 24,
	units: "imperial",

	modules: [
		{
			module: "alert",
		},
		

//url: "http://connect.garmin.com/modern/calendar/export/10fde642244b482c937c1940b2161dee",
//url: "https://calendar.google.com/calendar/ical/cnaustin%40yahoo.com/private-fd23f2f1b94cb0f0b0aebf4328895ea4/basic.ics",


{
    module: "MMM-Sparta",
    position: "top_left",
    config: {
        date: "2027-09-25T07:00:00"
    }
},

/* 1. CLOCK (Sparta) */
		{
			module: "clock",
			position: "top_right", 
			classes: "athens-clock",
			header: "<img class='clock-flag' src='https://flagcdn.com/w40/gr.png'> Σπαρτη", 
			config: {
				timezone: "Europe/Athens",
				timeFormat: 24,        
				showPeriod: false, 
				showDate: true,    
			}
		},

		/* 2. CURRENT WEATHER (Sparta) */
		{
			module: "weather",
			position: "top_right",
			config: {
				weatherProvider: "openmeteo",
				type: "current",            // 🏛️ Fixed: Kept explicit current type
				lat: 37.0745,
				lon: 22.4303,
				units: "imperial",
				showLocationName: false,  
				showWindDirection: true,  
				showHumidity: true        
			}
		},

		/* 3. WEATHER FORECAST (Sparta) */
		{
			module: "weather",
			position: "top_right",
			classes: "sparta-forecast",
			config: {
				weatherProvider: "openmeteo",
				type: "forecast",           // 🏛️ Fixed: Kept explicit forecast type
				maxNumberOfDays: 12, 
				lat: 37.0745,
				lon: 22.4303,
				units: "imperial",
				fade: true,             
				fadePoint: 0.7          
			}
		},



		/* 3. MARKET INDEX */
		{
			module: "MMM-MktIndex",
			position: "top_right", 
			header: "📊 MARKET INDEX",
			config: {
				symbols: ["^DJI", "^IXIC", "^GSPC", "^TNX", "CL=F", "EURUSD=X"],
				alias: ["DOW 30", "Nasdaq", "S&P 500", "10yr Bond", "Crude Oil", "EUR/USD"],
				updateInterval: 5 * 60 * 1000, 
				timeFormat: "YYYY-MM-DD HH:mm:ss",
				showUpdated: false
			}
		},
		
   {
      module: "MMM-iHaveBeenThere",
      position: "middle_center",
      header: "",
      config: {
         title: "",  //"PERENNIAL ODYSSEY",
         home_desc: "Phoenix",
         AnimationEnabled: true,
         pauseDuration: 2.0,
         zoomLevel: 0.74,  //0.72, //1.1,
         zoomLatitude: 35,  //35,
         zoomLongitude: 65,  //55, //15,
         home_lat: 33.448,
         home_lon: -112.074,
         displayDesc: false,  // true
         colorCountryBorders: "#BDBDBD",
         colorTargetPoints: "#BDBDBD", 
         colorPlaneLine: "#BDBDBD", 
         colorLegendBorder: "#BDBDBD", 
         colorLegendFont: "#BDBDBD", 
         colorTitleFont: "#00A3E0", //"#BDBDBD",
            
          away_desc: [
            "United States","Greece","Australia","Austria","Bahamas","Brazil"
            ,"Canada","Chile","China","Colombia","Denmark","Egypt","England","Equador",
            "France","Galapagos Islands","Germany","Iceland","India","Ireland",
            "Israel","Italy","Japan","Jordan","Mexico","Netherlands","New Zealand",
            "Northern Ireland","Norway","Peru","Portugal","Puerto Rico",
            "Spain","Switzerland","Turkey","Virgin Islands","Wales"
         ],
         

		 away_lat: [
			  37.0902, 39.0742, -25.2744, 47.5162, 25.0343, -14.2350,
			  56.1304, -35.6751, 35.8617, 4.5709, 56.2639, 26.8206, 52.3555, -1.8312,
			  46.2276, -0.9538, 51.1657, 64.9631, 20.5937, 53.4129,
			  31.0461, 41.8719, 36.2048, 30.5852, 23.6345, 52.1326, -40.9006,
			  54.7877, 60.4720, -9.1900, 39.3999, 18.2208,
			  40.4637, 46.8182, 38.9637, 18.3358, 52.1307
		 ],

		 away_lon: [
		  -95.7129, 21.8243, 133.7751, 14.5501, -77.3963, -51.9253,
		  -106.3468, -71.5430, 104.1954, -74.2973, 9.5018, 30.8025, -1.1743, -78.1834,
		  2.2137, -90.9656, 10.4515, -19.0208, 78.9629, -8.2439,
		  34.8516, 12.5674, 138.2529, 36.2384, -102.5528, 5.2913, 174.8860,
		  -6.4923, 8.4689, -75.0152, -8.2245, -66.5901,
		  -3.7492, 8.2275, 35.2433, -64.8963, -3.7837
		],
        trip: [
            true, true, true, true, true, true, true, true, true, true,
            true, true, true, true, true, true, true, true, true, true,
            true, true, true, true,
            true, true, true, true, true, 
            true, true, true, true, true, 
            true, true, true
        ],

        colorCountries: "#A5D8F3",       // This turns your away_desc countries pale blue
        colorCountryBorders: "#FFFFFF",  // Optional: Gives them white borders
      }
   },

{
    module: "helloworld",
    position: "bottom_left",
    classes: "custom-country-grid",
    config: {
        text: "<table class='country-table'>" +
              "<tr><td><img src='https://flagcdn.com/w20/us.png'> United States</td><td><img src='https://flagcdn.com/w20/gr.png'> Greece</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/au.png'> Australia</td><td><img src='https://flagcdn.com/w20/at.png'> Austria</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/bs.png'> Bahamas</td><td><img src='https://flagcdn.com/w20/br.png'> Brazil</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/ca.png'> Canada</td><td><img src='https://flagcdn.com/w20/cl.png'> Chile</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/cn.png'> China</td><td><img src='https://flagcdn.com/w20/co.png'> Colombia</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/dk.png'> Denmark</td><td><img src='https://flagcdn.com/w20/eg.png'> Egypt</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/gb-eng.png'> England</td><td><img src='https://flagcdn.com/w20/ec.png'> Ecuador</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/fr.png'> France</td><td><img src='https://flagcdn.com/w20/ec.png'> Galapagos Islands</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/de.png'> Germany</td><td><img src='https://flagcdn.com/w20/is.png'> Iceland</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/in.png'> India</td><td><img src='https://flagcdn.com/w20/ie.png'> Ireland</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/il.png'> Israel</td><td><img src='https://flagcdn.com/w20/it.png'> Italy</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/jp.png'> Japan</td><td><img src='https://flagcdn.com/w20/jo.png'> Jordan</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/mx.png'> Mexico</td><td><img src='https://flagcdn.com/w20/nl.png'> Netherlands</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/nz.png'> New Zealand</td><td><img src='https://flagcdn.com/w20/gb-nir.png'> Northern Ireland</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/no.png'> Norway</td><td><img src='https://flagcdn.com/w20/pe.png'> Peru</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/pt.png'> Portugal</td><td><img src='https://flagcdn.com/w20/pr.png'> Puerto Rico</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/es.png'> Spain</td><td><img src='https://flagcdn.com/w20/ch.png'> Switzerland</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/tr.png'> Turkey</td><td><img src='https://flagcdn.com/w20/vi.png'> Virgin Islands</td></tr>" +
              "<tr><td><img src='https://flagcdn.com/w20/gb-wls.png'> Wales</td><td></td></tr>" +
              "</table>"
    }
},

    {
	module: "newsfeed",
	position: "bottom_bar",
	config: {
	    feeds: [{
		title: "BBC World News",
		  url: "https://feeds.bbci.co.uk/news/world/rss.xml"
	    }],
	    showSourceTitle: true,
	    showPublishDate: true,
	    animationSpeed: 2500,     /* Slows down the cross-fade animation to 2.5 seconds */
	    updateInterval: 15000,    /* Rotates to a new headline every 15 seconds */
	    scrollSpeed: 55,          /* Optional: If you want it to scroll continuously left-to-right */
	}
    },
]};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") { module.exports = config; }
