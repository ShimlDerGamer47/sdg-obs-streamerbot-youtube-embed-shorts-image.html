document.addEventListener("DOMContentLoaded", () => {
  try {
    const params = new URLSearchParams(location.search);
    const client = new StreamerbotClient({
      host: params.get("host") || "127.0.0.1",
      port: parseInt(params.get("port") || 8080, 10),
      endpoint: params.get("endpoint") || "/",
      password: params.get("password") || "",
      autoReconnect: true,
      immediate: true,
      onConnect: () => {
        console.log("✅ Streamer.bot verbunden!");
      },
      onDisconnect: () => {
        console.warn("⚠️ Streamer.bot getrennt - versuche Reconnect...");
      },
      onError: () => {
        console.error("❌ Streamer.bot Verbindungsfehler!");
      },
    });

    const htmlProperty = "html";
    const headProperty = "head";
    const bodyProperty = "body";

    const html =
      document.documentElement || document.querySelector(htmlProperty);
    const head = document.head || document.querySelector(headProperty);
    const body = document.body || document.querySelector(bodyProperty);

    const clear = "";
    const zero = 0;

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const none = "none";
    const def = "default";

    let ytLastShortsVidId = null || clear;
    let ytLastShortsVidTitle = null || clear;
    let duration = null || zero;
    let playerCreated = false;

    client.on("Misc.GlobalVariableUpdated", ({ data }) => {
      if (!data || !data.name) return;

      if (data.name === "ytLastShortsId") {
        ytLastShortsVidId = data.newValue;
        console.log(
          "🔄 Aktualisierte YouTube Shorts Img Id:",
          ytLastShortsVidId,
        );
      }

      if (data.name === "ytLastShortsTitle") {
        ytLastShortsVidTitle = data.newValue;
        console.log(
          "🔄 Aktualisierter YouTube Shorts-Titel:",
          ytLastShortsVidTitle,
        );
      }

      if (data.name === "ytShortsfullUrlDelay") {
        duration = parseInt(data.newValue, 10);
        console.log(
          "🔄 Aktualisierte Dauer des YouTube Shorts Img (ms):",
          duration,
        );
      }

      if (
        !playerCreated &&
        ytLastShortsVidId &&
        ytLastShortsVidTitle &&
        duration
      ) {
        playerCreated = true;
        headStyleToken();
        youtubeLastShortsImgToken();
      }
    });

    function headStyleToken() {
      try {
        const styleTag = "style";
        const style = document.querySelector(styleTag);

        const youtubeLastShortsAltTitle = ytLastShortsVidTitle;

        const dataStyle = `
            .youtube-last-shorts-img[alt="${youtubeLastShortsAltTitle}"] {
              background: rgba(${zero.toString()}, ${zero.toString()}, ${zero.toString()}, ${zero.toString()});
              display: flex;
              align-items: center;
              align-content: center;
              justify-items: center;
              justify-content: center;
              text-align: center;
              font-size: ${zero.toString()}px;
              color: rgba(${zero.toString()}, ${zero.toString()}, ${zero.toString()}, ${zero.toString()});
              text-shadow: ${none};
              text-decoration: ${none};
              -webkit-user-select: ${none};
              user-select: ${none};
              cursor: ${def};
              pointer-events: ${none};
            }
        `;

        if (head && style) style.innerHTML = dataStyle;
      } catch (error) {
        console.error("Fehler beim Style-Tag:", error);
      }
    }

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const dimaond = "#";
    const get = (id) =>
      document.getElementById(id) || document.querySelector(dimaond + id);

    const youtubeLastShortsImgDiv = get("youtubeLastShortsImgContainerId");
    const youtubeLastShortsImg = get("youtubeLastShortsImgId");

    (function jssYoutubeLastShortsImgDivToken() {
      try {
        const widht = "width";
        const height = "height";

        const cssWidth = window
          .getComputedStyle(youtubeLastShortsImgDiv)
          .getPropertyValue(widht)
          .trim();
        const cssHeigth = window
          .getComputedStyle(youtubeLastShortsImgDiv)
          .getPropertyValue(height)
          .trim();

        const cssInlineWidth = cssWidth || 1100 + "px";
        const cssInlineHeight = cssHeigth || 1940 + "px";

        if (body && youtubeLastShortsImgDiv) {
          Object.assign(youtubeLastShortsImgDiv.style, {
            widht: cssInlineWidth,
            height: cssInlineHeight,
          });
        }
      } catch (error) {
        console.error("Fehler beim HTML Element Style Inline:", error);
      }
    })();

    (function jssYoutubeLastShortsImgToken() {
      try {
        function cssPropertyValueToken(property) {
          return window
            .getComputedStyle(youtubeLastShortsImg)
            .getPropertyValue(property)
            .trim();
        }

        const width = "width";
        const height = "height";
        const aspectRatio = "aspect-ratio";
        const objectFit = "object-fit";
        const borderRadius = "border-radius";

        const cssWidth = cssPropertyValueToken(width);
        const cssHeight = cssPropertyValueToken(height);
        const cssAspectRatio = cssPropertyValueToken(aspectRatio);
        const cssObjectFit = cssPropertyValueToken(objectFit);
        const cssBorderRadius = cssPropertyValueToken(borderRadius);

        const cssInlineWidth = cssWidth || 1080 + "px";
        const cssInlineHeight = cssHeight || 1920 + "px";
        const cssInlineAspectRatio = cssAspectRatio || "9 / 16";
        const cssInlineObjectFit = cssObjectFit || "cover";
        const cssInlineBorderRadius = cssBorderRadius || 25 + "px";

        if (body && youtubeLastShortsImgDiv && youtubeLastShortsImg) {
          Object.assign(youtubeLastShortsImg.style, {
            width: cssInlineWidth,
            height: cssInlineHeight,
            aspectRatio: cssInlineAspectRatio,
            objectFit: cssInlineObjectFit,
            borderRadius: cssInlineBorderRadius,
          });
        }
      } catch (error) {
        console.error("Fehler beim HTML Element Style Inline:", error);
      }
    })();

    function clearYoutubeLastShortsImgElement() {
      try {
        const src = "src";
        const alt = "alt";

        if (youtubeLastShortsImgDiv && youtubeLastShortsImg) {
          youtubeLastShortsImg.setAttribute(src, clear);
          youtubeLastShortsImg.setAttribute(alt, clear);
        }
      } catch (error) {
        console.error("Fehler beim Entleeren des HTML Element:", error);
      }
    }
    clearYoutubeLastShortsImgElement();

    function youtubeLastShortsImgToken() {
      try {
        const load = "load";
        const error = "error";

        const src = "src";
        const alt = "alt";

        const youtubeLastShortsImgId = ytLastShortsVidId;

        const youtubeShortsImgUrl = `https://img.youtube.com/vi/${youtubeLastShortsImgId}/maxresdefault.jpg`;
        const youtubeShortsImgFallBackUrl = `https://img.youtube.com/vi/${youtubeLastShortsImgId}/hqdefault.jpg`;
        const img = new Image();

        const youtubeLastShortsAltTitle = ytLastShortsVidTitle;
        const delay = duration;

        if (youtubeLastShortsImgDiv && youtubeLastShortsImg) {
          img.addEventListener(load, (e) => {
            e.preventDefault();

            youtubeLastShortsImg.setAttribute(src, youtubeShortsImgUrl);
            youtubeLastShortsImg.setAttribute(alt, youtubeLastShortsAltTitle);
          });

          img.addEventListener(error, (e) => {
            e.preventDefault();

            youtubeLastShortsImg.setAttribute(src, youtubeShortsImgFallBackUrl);
            youtubeLastShortsImg.setAttribute(alt, youtubeLastShortsAltTitle);
          });

          img.setAttribute(src, youtubeShortsImgUrl);
        }

        setTimeout(() => {
          clearYoutubeLastShortsImgElement();
          playerCreated = false;
        }, delay);
      } catch (error) {
        console.error("Fehler beim HTML Element:", error);
      }
    }

    (function htmlElementSecurityToken() {
      try {
        const eventPropertyData = {
          copyProperty: copy,
          dragstartProperty: dragstart,
          keydownProperty: keydown,
          selectProperty: select,
        };

        const elementArray = [
          body,
          youtubeLastShortsImgDiv,
          youtubeLastShortsImg,
        ];
        const eventArry = [
          eventPropertyData.copyProperty,
          eventPropertyData.dragstartProperty,
          eventPropertyData.keydownProperty,
          eventPropertyData.selectProperty,
        ];

        elementArray.forEach((element) => {
          if (!element) return;

          eventArry.forEach((event) => {
            if (!event) return;

            element.addEventListener(event, (e) => e.preventDefault());
          });
        });

        elementArray.filter(Boolean).forEach((element) => {
          if (!element) return;

          Object.assign(element.style, {
            fontFamily: robotoBold,
            WebkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        });
      } catch (error) {
        console.error(
          "Die HTML Elemente, die haben keinen Schutz mehr. Fehler:",
          error,
        );
      }
    })();
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
