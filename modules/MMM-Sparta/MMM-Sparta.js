/* ============================================================================
 * MagicMirror² Configuration & Custom Implementation
 *
 * MagicMirror² Founder & Creator: Michael Teeuw (https://magicmirror.builders)
 * Custom Implementation, Layout & Modules: Christina Austin
 * Last Updated: 2026-12-26
 * ============================================================================ */

Module.register("MMM-Sparta", {
    defaults: {
        date: "2027-09-25T07:00:00"
    },

    start: function() {
        var self = this;
        this.flashVisible = true;

        this.timer = setInterval(function() {
            self.flashVisible = !self.flashVisible;
            self.refreshCountdown();
        }, 1000);
    },

    stop: function() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    },

    formatCountdownHtml: function() {
        var raceDate = new Date(this.config.date);
        var today = new Date();
        var diff = raceDate - today;

        if (diff < 0) diff = 0;

        var days = Math.floor(diff / (1000 * 60 * 60 * 24));
        var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        var secs = Math.floor((diff % (1000 * 60)) / 1000);

        var labelStyle = "style='font-size: 14px; opacity: 0.40; font-weight: 300; margin-left: 2px; margin-right: 6px;'";

        return days + "<span " + labelStyle + ">d</span> " +
               hours + "<span " + labelStyle + ">h</span> " +
               mins + "<span " + labelStyle + ">m</span> " +
               secs + "<span " + labelStyle + ">s</span>";
    },

    refreshCountdown: function() {
        var badge = document.getElementById("spartathlon-countdown-badge");
        if (!badge) {
            this.updateDom();
            return;
        }
        badge.style.opacity = this.flashVisible ? "1" : "0.2";
        badge.innerHTML = this.formatCountdownHtml();
    },

    getDom: function() {
        var wrapper = document.createElement("div");
        wrapper.className = "spartathlon-countdown-wrapper";
        wrapper.style.display = "flex";
        wrapper.style.flexDirection = "row";
        wrapper.style.alignItems = "center";
        wrapper.style.justifyContent = "flex-start";
        wrapper.style.fontFamily = "Roboto Condensed, sans-serif";
        wrapper.style.width = "auto";
        wrapper.style.boxSizing = "border-box";

        var crestUrl = this.file("images/spartathlon.png");
        var mapUrl = this.file("images/spartathlon_map.png");
        var currentOpacity = this.flashVisible ? "1" : "0.2";

        var imgHtml = "<img src='" + crestUrl + "' style='width:32px; height:32px; margin-right:10px; vertical-align:middle; filter: drop-shadow(0 0 4px rgba(95, 165, 255, 0.6));'>";

        wrapper.innerHTML =
            "  <!-- MAP IMAGE ON LEFT -->" +
            "  <div class='spartathlon-map-frame' style='margin-right: 16px; display: flex; align-items: center; flex-shrink: 0;'>" +
            "    <img src='" + mapUrl + "' style='width: 120px; height: auto; border-radius: 4px; filter: drop-shadow(0 0 8px rgba(95, 165, 255, 0.35)); opacity: 0.85;'>" +
            "  </div>" +
            "  <!-- TITLE, SUBTEXT, AND COUNTDOWN STACKED VERTICALLY ON RIGHT -->" +
            "  <div style='display: flex; flex-direction: column; align-items: flex-start;'>" +
            "    <span style='color:#5fa5ff; letter-spacing:1.5px; text-transform:uppercase; font-weight:600; line-height: 1.1; display: flex; align-items: center;'>" + imgHtml + "SPARTATHLON</span>" +
            "    <div style='color:#ffffff; font-size: 11px; font-weight: 400; opacity: 0.6; letter-spacing: 2px; margin-top: 4px; margin-bottom: 8px; text-transform: uppercase; white-space: nowrap !important;'>246 KM • Athens to Sparta</div>" +
            "    <span id='spartathlon-countdown-badge' style='color:#ffffff; font-weight:600; background: rgba(95, 165, 255, 0.12); border: 1px solid rgba(95, 165, 255, 0.35); padding: 4px 14px; border-radius: 20px; box-shadow: inset 0 0 6px rgba(95, 165, 255, 0.15), 0 0 10px rgba(95, 165, 255, 0.1); text-shadow: 0 0 8px rgba(255, 255, 255, 0.3); letter-spacing: 0.5px; display: inline-flex; align-items: center; transition: opacity 0.2s ease; opacity: " + currentOpacity + ";'>" +
            this.formatCountdownHtml() +
            "    </span>" +
            "  </div>";

        return wrapper;
    }
});