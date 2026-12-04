"use strict";
(self["webpackChunkbiocells"] = self["webpackChunkbiocells"] || []).push([["main"],{

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, ":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --cell-size: clamp(30px, calc((100vw - 80px) / 8), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  font-size: 18px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: calc(var(--cell-size) - 10px);\r\n  height: calc(var(--cell-size) - 10px);\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n", "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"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","sourcesContent":[":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --cell-size: clamp(30px, calc((100vw - 80px) / 8), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  font-size: 18px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: calc(var(--cell-size) - 10px);\r\n  height: calc(var(--cell-size) - 10px);\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot || "").concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {



var stylesInDOM = [];

function getIndexByIdentifier(identifier) {
  var result = -1;

  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }

  return result;
}

function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];

  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };

    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }

    identifiers.push(identifier);
  }

  return identifiers;
}

function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);

  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }

      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };

  return updater;
}

module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];

    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }

    var newLastIdentifiers = modulesToDom(newList, options);

    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];

      var _index = getIndexByIdentifier(_identifier);

      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();

        stylesInDOM.splice(_index, 1);
      }
    }

    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {



var memo = {};
/* istanbul ignore next  */

function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target); // Special case to return head of iframe instead of iframe itself

    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }

    memo[target] = styleTarget;
  }

  return memo[target];
}
/* istanbul ignore next  */


function insertBySelector(insert, style) {
  var target = getTarget(insert);

  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }

  target.appendChild(style);
}

module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}

module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;

  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}

module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";

  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }

  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }

  var needLayer = typeof obj.layer !== "undefined";

  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }

  css += obj.css;

  if (needLayer) {
    css += "}";
  }

  if (obj.media) {
    css += "}";
  }

  if (obj.supports) {
    css += "}";
  }

  var sourceMap = obj.sourceMap;

  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  } // For old IE

  /* istanbul ignore if  */


  options.styleTagTransform(css, styleElement, options.options);
}

function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }

  styleElement.parentNode.removeChild(styleElement);
}
/* istanbul ignore next  */


function domAPI(options) {
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}

module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }

    styleElement.appendChild(document.createTextNode(css));
  }
}

module.exports = styleTagTransform;

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ "./src/style.css");
/* harmony import */ var _modules_playground_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/playground.js */ "./src/modules/playground.js");
/* harmony import */ var _modules_dragItems_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/dragItems.js */ "./src/modules/dragItems.js");
/* harmony import */ var _modules_storage_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/storage.js */ "./src/modules/storage.js");
/* harmony import */ var _modules_populate_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/populate.js */ "./src/modules/populate.js");
/* harmony import */ var _modules_logic_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/logic.js */ "./src/modules/logic.js");







let playgroundColumns = 8;
let playgroundRows = 8;
let dragItemsNumber = 8;
let refreshIntervalId;
let stepCount = 0;

const storage = new _modules_storage_js__WEBPACK_IMPORTED_MODULE_3__["default"]();
const playground = new _modules_playground_js__WEBPACK_IMPORTED_MODULE_1__["default"](playgroundColumns, playgroundRows);

const stepCountDOM = document.querySelector('#step-count');

const data = storage.load();
playground.load(data);
playground.showGrid();

const dragItems = new _modules_dragItems_js__WEBPACK_IMPORTED_MODULE_2__["default"]();

(0,_modules_populate_js__WEBPACK_IMPORTED_MODULE_4__["default"])(playground, dragItems);

const count1 = playground.getCount(1);
for (let i = 0; i < dragItemsNumber - count1; i += 1) {
  const id = dragItems.add(-1, -1, 1);
  dragItems.show(id, -1, -1);
}

const count2 = playground.getCount(2);
for (let i = 0; i < dragItemsNumber - count2; i += 1) {
  const id = dragItems.add(-1, -1, 2);
  dragItems.show(id, -1, -1);
}

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData('text', ev.target.id);
}

function drop(ev) {
  ev.preventDefault();

  const id = ev.dataTransfer.getData('text');
  const item = dragItems.getItemById(id);
  const target = ev.target.closest('.drop-target');
  if (!item || !target) {
    return;
  }

  const fromX = item.x;
  const fromY = item.y;
  const { value } = item;
  const toXY = target.id.split(' '); // "cell 1 2"
  if (toXY[0] === 'cell') {
    const toX = parseInt(toXY[1], 10);
    const toY = parseInt(toXY[2], 10);

    if (playground.arr[toY][toX] > 0) {
      return;
    }

    playground.set(fromY, fromX, 0);
    playground.set(toY, toX, value);

    const newId = dragItems.add(toY, toX, value);
    dragItems.show(newId, toY, toX);
    dragItems.hide(value, fromY, fromX);

    storage.save(playground.arr);
  }
}

const run = () => {
  playground.arr = (0,_modules_logic_js__WEBPACK_IMPORTED_MODULE_5__["default"])(playground).slice();
  storage.save(playground.arr);

  (0,_modules_populate_js__WEBPACK_IMPORTED_MODULE_4__["default"])(playground, dragItems);

  stepCount += 1;
  stepCountDOM.innerHTML = `Generation : ${stepCount}`;
};

document.addEventListener('dragstart', (event) => {
  if (event.target.classList.contains('drag')) {
    drag(event);
  }
});

const dropTargets = document.querySelectorAll('.drop-target');
dropTargets.forEach((item) => {
  item.addEventListener('drop', (event) => {
    drop(event);
  });

  item.addEventListener('dragover', (event) => {
    allowDrop(event);
  });
});

const stepBtn = document.querySelector('.step-btn');
stepBtn.addEventListener('click', () => {
  run();
  window.location.reload();
});

const startBtn = document.querySelector('.start-btn');
startBtn.addEventListener('click', () => {
  refreshIntervalId = setInterval(run, 500);
  startBtn.classList.add('activated');
});

const stopBtn = document.querySelector('.stop-btn');
stopBtn.addEventListener('click', () => {
  clearInterval(refreshIntervalId);
  startBtn.classList.remove('activated');
});

const resetBtn = document.querySelector('.reset-btn');
resetBtn.addEventListener('click', () => {
  storage.remove();
  window.location.reload();
});

const settingsOpenBtn = document.querySelector('.header-settings-open');
settingsOpenBtn.addEventListener('click', () => {
  const popupSettings = document.querySelector('.popup-settings');
  popupSettings.classList.toggle('hide');
});

const settingsCloseBtn = document.querySelector('.popup-settings-close');
settingsCloseBtn.addEventListener('click', () => {
  const popupSettings = document.querySelector('.popup-settings');
  popupSettings.classList.toggle('hide');
});

const settingsSaveBtn = document.querySelector('.popup-settings-save');
settingsSaveBtn.addEventListener('click', () => {
  const popupSettings = document.querySelector('.popup-settings');
  popupSettings.classList.toggle('hide');

  const playgroundSize = document.querySelector('#playgroundSize');

  playgroundColumns = playgroundSize.value;
  playgroundRows = playgroundSize.value;
  dragItemsNumber = playgroundSize.value;
});


/***/ }),

/***/ "./src/modules/dragItems.js":
/*!**********************************!*\
  !*** ./src/modules/dragItems.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DragItems)
/* harmony export */ });
class DragItems {
  constructor() {
    this.items = [];
    this.nextId = 0;
  }

  getItemById = (id) => {
    const item = this.items.find((e) => e.id === id);
    return item;
  }

  show = (id, y, x) => {
    let teamContainer = '';
    const dragItem = document.createElement('div');
    dragItem.classList.add('drag');
    const item = this.getItemById(id);
    if (item.value === 1) {
      teamContainer = '.team1';
      dragItem.classList.add('colorTeam1');
    } else if (item.value === 2) {
      teamContainer = '.team2';
      dragItem.classList.add('colorTeam2');
    }

    dragItem.setAttribute('draggable', true);
    dragItem.id = id;
    if (x === -1 && y === -1) {
      const dragContainer = document.querySelector(teamContainer);
      dragContainer.appendChild(dragItem);
    } else {
      const dragContainer = document.getElementById(`cell ${x} ${y}`);
      dragContainer.appendChild(dragItem);
    }
  }

  hide = (value, y, x) => {
    let teamContainer = '';
    let item;
    if (value === 0) {
      item = this.items.find((e) => e.x === x && e.y === y);
    } else { // remove from incubator
      item = this.items.find((e) => e.x === x && e.y === y && e.value === value);
    }
    if (item) {
      if (item.value === 1) {
        teamContainer = '.team1';
      } else if (item.value === 2) {
        teamContainer = '.team2';
      }
      let dragContainer;
      if (x === -1 && y === -1) {
        dragContainer = document.querySelector(teamContainer);
      } else {
        dragContainer = document.getElementById(`cell ${x} ${y}`);
      }

      if (!dragContainer) {
        throw new Error(`Could not find container for drag item "${item.id}".`);
      }

      const dragItem = Array.from(dragContainer.children).find((element) => element.id === item.id);
      if (!dragItem) {
        throw new Error(`Could not find drag item "${item.id}" in its container.`);
      }

      dragContainer.removeChild(dragItem);
      this.items = this.items.filter((e) => e.id !== item.id);
    }
  }

  add = (y, x, value) => {
    const id = `drag-${this.nextId}`;
    this.nextId += 1;

    const item = {
      id,
      x,
      y,
      value,
    };
    this.items.push(item);

    return id;
  };
}


/***/ }),

/***/ "./src/modules/logic.js":
/*!******************************!*\
  !*** ./src/modules/logic.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const calcPlayground = (playGround) => {
  const { sizeX } = playGround;
  const { sizeY } = playGround;
  const { arr } = playGround;

  const usingBounds = (team, arr, j, i) => {
    if (j < 0 || i < 0) {
      return 0;
    } if (j >= sizeY) {
      return 0;
    } if (i >= sizeX) {
      return 0;
    } if (arr[j][i] > 0 && arr[j][i] === team) {
      return 1;
    }
    return 0;
  };

  const getNeib = (team) => {
    const arrNeib = Array.from(Array(sizeY), () => new Array(sizeX));

    for (let j = 0; j < sizeY; j += 1) {
      for (let i = 0; i < sizeX; i += 1) {
        let sum = 0;
        sum += usingBounds(team, arr, j - 1, i);
        sum += usingBounds(team, arr, j - 1, i - 1);
        sum += usingBounds(team, arr, j, i - 1);
        sum += usingBounds(team, arr, j + 1, i);
        sum += usingBounds(team, arr, j + 1, i + 1);
        sum += usingBounds(team, arr, j, i + 1);
        sum += usingBounds(team, arr, j - 1, i + 1);
        sum += usingBounds(team, arr, j + 1, i - 1);

        arrNeib[j][i] = sum;
      }
    }
    return arrNeib;
  };

  const getNewCell = (team, cell, neib) => {
    if ((neib < 2) || (neib > 3)) {
      return 0;
    }

    if (cell === 0 || cell === null || cell === undefined) {
      if (neib === 3) {
        return team;
      }
      return 0;
    } if (team === cell) {
      return cell;
    }
    return 0;
  };

  const arrNeib1 = getNeib(1);
  const arrNeib2 = getNeib(2);

  for (let j = 0; j < sizeY; j += 1) {
    for (let i = 0; i < sizeX; i += 1) {
      const cell = arr[j][i];
      const neib1 = arrNeib1[j][i];
      const neib2 = arrNeib2[j][i];

      const newCell1 = getNewCell(1, cell, neib1);
      const newCell2 = getNewCell(2, cell, neib2);

      let finalCell = 0;

      if (newCell1 === 0 && newCell2 !== 0) {
        finalCell = newCell2;
      } else if (newCell2 === 0 && newCell1 !== 0) {
        finalCell = newCell1;
      } else if (newCell2 !== 0 && newCell1 !== 0) {
        finalCell = 0; // no new born if competition
      } else {
        finalCell = 0;
      }

      // three+ can murder competitor (aggressive mode)
      if (cell === 1 && neib2 > 2) {
        if (neib2 > neib1) {
          finalCell = 2;
        } else if (neib1 > neib2) {
          finalCell = 1;
        } else {
          finalCell = cell;
        }
      } else if (cell === 2 && neib1 > 2) {
        if (neib2 > neib1) {
          finalCell = 2;
        } else if (neib1 > neib2) {
          finalCell = 1;
        } else {
          finalCell = cell;
        }
      }

      arr[j][i] = finalCell;
    }
  }

  return arr;
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calcPlayground);

/***/ }),

/***/ "./src/modules/playground.js":
/*!***********************************!*\
  !*** ./src/modules/playground.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Playground)
/* harmony export */ });
class Playground {
  constructor(cols, rows) {
    this.sizeX = cols;
    this.sizeY = rows;
    this.arr = Array.from(Array(this.sizeY), () => new Array(this.sizeX));
  }

  showGrid = () => {
    const dropContainer = document.querySelector('.container-grid');
    for (let j = 0; j < this.sizeY; j += 1) {
      const row = document.createElement('div');
      row.classList.add('drop-target-row');
      dropContainer.appendChild(row);
      for (let i = 0; i < this.sizeX; i += 1) {
        const cell = document.createElement('div');
        cell.classList.add('drop-target');
        cell.id = `cell ${i} ${j}`;
        row.appendChild(cell);
      }
    }
  };

  load = (data) => {
    if (data) {
      for (let j = 0; j < this.sizeY; j += 1) {
        for (let i = 0; i < this.sizeX; i += 1) {
          this.arr[j][i] = data[j][i];
        }
      }
    }
  };

  set = (j, i, value) => {
    if (j > -1 && i > -1) {
      this.arr[j][i] = value;
    }
  }

  getCount = (value) => {
    let count = 0;
    for (let j = 0; j < this.sizeY; j += 1) {
      for (let i = 0; i < this.sizeX; i += 1) {
        if (this.arr[j][i] === value) {
          count += 1;
        }
      }
    }
    return count;
  }
}


/***/ }),

/***/ "./src/modules/populate.js":
/*!*********************************!*\
  !*** ./src/modules/populate.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const populate = (playground, dragItems) => {
  for (let j = 0; j < playground.sizeY; j += 1) {
    for (let i = 0; i < playground.sizeX; i += 1) {
      const value = playground.arr[j][i];
      const item = dragItems.items.find((e) => e.y === j && e.x === i);
      if (value > 0) {
        if (!item) {
          const id = dragItems.add(j, i, value);
          dragItems.show(id, j, i);
        }
      } else if (item) {
        dragItems.hide(value, j, i);
      }
    }
  }
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (populate);

/***/ }),

/***/ "./src/modules/storage.js":
/*!********************************!*\
  !*** ./src/modules/storage.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Storage)
/* harmony export */ });
class Storage {
  constructor() {
    this.storageKey = 'biocells';
  }

  save = (data) => {
    if (typeof data !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
  };

  load = () => {
    const json = localStorage.getItem(this.storageKey);
    if (typeof json === 'undefined') {
      return null;
    }
    const data = JSON.parse(json);
    return data;
  };

  remove = () => {
    localStorage.removeItem(this.storageKey);
  };
}


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ var __webpack_exports__ = (__webpack_exec__("./src/index.js"));
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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VyxZQUFZLGFBQWEsYUFBYSxPQUFPLE9BQU8sT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLGFBQWEsV0FBVyxPQUFPLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxZQUFZLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxPQUFPLEtBQUssWUFBWSxXQUFXLFVBQVUsWUFBWSxXQUFXLFlBQVksV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxNQUFNLFlBQVksV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsYUFBYSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxXQUFXLE1BQU0sS0FBSyxZQUFZLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxXQUFXLE1BQU0sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxPQUFPLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFlBQVksYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksTUFBTSxNQUFNLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLEtBQUssVUFBVSxNQUFNLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLFdBQVcsT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLE9BQU8sS0FBSyxVQUFVLFVBQVUsWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxNQUFNLE1BQU0sS0FBSyxPQUFPLFlBQVksYUFBYSxhQUFhLGFBQWEsTUFBTSxnQ0FBZ0MsMEJBQTBCLDZCQUE2QixzQkFBc0Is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QUFzQixnQkFBZ0I7QUFDdEMsd0JBQXdCLGdCQUFnQjtBQUN4QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CLGdCQUFnQjtBQUNwQyxzQkFBc0IsZ0JBQWdCO0FBQ3RDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ2pEQTtBQUNBLGtCQUFrQixzQkFBc0I7QUFDeEMsb0JBQW9CLHNCQUFzQjtBQUMxQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpRUFBZSxRQUFROzs7Ozs7Ozs7Ozs7OztBQ2pCUjtBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9zdHlsZS5jc3MiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvc3R5bGUuY3NzPzcxNjMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9pbmRleC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2RyYWdJdGVtcy5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2xvZ2ljLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvcGxheWdyb3VuZC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL3BvcHVsYXRlLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvc3RvcmFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBcIjpyb290IHtcXHJcXG4gIGNvbG9yLXNjaGVtZTogbGlnaHQ7XFxyXFxuXFxyXFxuICAtLXBhZ2UtYmc6ICNlZWYyZmY7XFxyXFxuICAtLXN1cmZhY2U6ICNmZmY7XFxyXFxuICAtLXN1cmZhY2UtbXV0ZWQ6ICNmOGZhZmM7XFxyXFxuICAtLXRleHQ6ICMxNzIwMzM7XFxyXFxuICAtLXRleHQtbXV0ZWQ6ICM2NDc0OGI7XFxyXFxuICAtLWJvcmRlcjogI2UyZThmMDtcXHJcXG4gIC0tYWNjZW50OiAjNGY0NmU1O1xcclxcbiAgLS10ZWFtLW9uZTogIzA1OTY2OTtcXHJcXG4gIC0tdGVhbS10d286ICMyNTYzZWI7XFxyXFxuICAtLWNlbGwtc2l6ZTogY2xhbXAoMzBweCwgY2FsYygoMTAwdncgLSA4MHB4KSAvIDgpLCA0MnB4KTtcXHJcXG59XFxyXFxuXFxyXFxuKiB7XFxyXFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcclxcbn1cXHJcXG5cXHJcXG5ib2R5IHtcXHJcXG4gIG1pbi13aWR0aDogMjgwcHg7XFxyXFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDE2cHgsIDR2dywgNDhweCk7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LWZhbWlseTogSW50ZXIsIHVpLXNhbnMtc2VyaWYsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCBcXFwiU2Vnb2UgVUlcXFwiLCBzYW5zLXNlcmlmO1xcclxcbiAgYmFja2dyb3VuZDpcXHJcXG4gICAgcmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgMTIlIDAlLCByZ2IoMTk5IDIxMCAyNTQgLyA2NSUpLCB0cmFuc3BhcmVudCA0MiUpLFxcclxcbiAgICBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjZjhmYWZjLCB2YXIoLS1wYWdlLWJnKSk7XFxyXFxufVxcclxcblxcclxcbi5oaWRlIHtcXHJcXG4gIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSA+IC5tYWluIHtcXHJcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXHJcXG4gIHdpZHRoOiBtaW4oMTAwJSwgMTA0MHB4KTtcXHJcXG4gIG1hcmdpbjogMCBhdXRvO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYigyNTUgMjU1IDI1NSAvIDgwJSk7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyOHB4O1xcclxcbiAgYmFja2dyb3VuZDogcmdiKDI1NSAyNTUgMjU1IC8gODglKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMjRweCA3MHB4IHJnYigzMCA0MSA1OSAvIDEyJSk7XFxyXFxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXIge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxyXFxuICBnYXA6IDIwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLWRlc2NyIHtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMnJlbSwgNXZ3LCAzcmVtKTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDZlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCA0NnB4O1xcclxcbiAgd2lkdGg6IDQ2cHg7XFxyXFxuICBoZWlnaHQ6IDQ2cHg7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE1cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgM3B4IDhweCByZ2IoMTUgMjMgNDIgLyA1JSk7XFxyXFxuICBmb250LXNpemU6IDE4cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBib3JkZXItY29sb3IgMTYwbXMgZWFzZSwgdHJhbnNmb3JtIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3Blbjpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3JkZXItY29sb3I6ICNjN2QyZmU7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIHtcXHJcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXHJcXG4gIHotaW5kZXg6IDU7XFxyXFxuICB0b3A6IDk4cHg7XFxyXFxuICByaWdodDogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICB3aWR0aDogbWluKDM0MHB4LCBjYWxjKDEwMCUgLSA0NHB4KSk7XFxyXFxuICBnYXA6IDE2cHg7XFxyXFxuICBwYWRkaW5nOiAyMHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMThweCA1MHB4IHJnYigxNSAyMyA0MiAvIDE4JSk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZ3JpZDtcXHJcXG4gIHdpZHRoOiAzOHB4O1xcclxcbiAgaGVpZ2h0OiAzOHB4O1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDE2cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSB7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MgW2hlYWRlci1zZXR0aW5ncy1pbnB1dHNdIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciBhdXRvO1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTJweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1pbnB1dC1sYWJlbCB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LXNpemU6IDAuOXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA2NTA7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZSB7XFxyXFxuICB3aWR0aDogMTAwJTtcXHJcXG4gIG1pbi1oZWlnaHQ6IDQycHg7XFxyXFxuICBwYWRkaW5nOiAwIDEycHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gMjUlKTtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuW2NvbnRhaW5lci1zdGF0XSB7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4jc3RlcC1jb3VudCB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM0cHg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgcGFkZGluZzogMCAxM3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuODVyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbiAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1idG4ge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGZsZXgtd3JhcDogd3JhcDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTBweDtcXHJcXG4gIG1hcmdpbjogMCAwIDI4cHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbiB7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxN3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEzcHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMnB4IDVweCByZ2IoMTUgMjMgNDIgLyA0JSk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbiAgZm9udC1zaXplOiAwLjgycmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjA0NWVtO1xcclxcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE2MG1zIGVhc2UsIGJveC1zaGFkb3cgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246Zm9jdXMtdmlzaWJsZSxcXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46Zm9jdXMtdmlzaWJsZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3MgYTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA3cHggMTZweCByZ2IoMTUgMjMgNDIgLyAxMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246YWN0aXZlIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0ZXAtYnRuIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0YXJ0LWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6ICMwNTk2Njk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6ICMwNTk2Njk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4uYWN0aXZhdGVkIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2VhNTgwYztcXHJcXG4gIGJhY2tncm91bmQ6ICNlYTU4MGM7XFxyXFxuICBib3gtc2hhZG93OiAwIDAgMCA0cHggcmdiKDIzNCA4OCAxMiAvIDE1JSk7XFxyXFxufVxcclxcblxcclxcbi5zdG9wLWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNjYmQ1ZTE7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuOmhvdmVyIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2ZlY2FjYTtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZWYyZjI7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItbWFpbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMCwgMWZyKSBtYXgtY29udGVudCBtaW5tYXgoMCwgMWZyKTtcXHJcXG4gIGFsaWduLWl0ZW1zOiBzdGFydDtcXHJcXG4gIGdhcDogY2xhbXAoMTJweCwgM3Z3LCAzMnB4KTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDQwcHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZyB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgdmFyKC0tY2VsbC1zaXplKSk7XFxyXFxuICBncmlkLWF1dG8tcm93czogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGFsaWduLWNvbnRlbnQ6IHN0YXJ0O1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDhweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnOjpiZWZvcmUge1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC43cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxO1xcclxcbiAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMTo6YmVmb3JlIHtcXHJcXG4gIGNvbnRlbnQ6IFxcXCJURUFNIDFcXFwiO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWdyaWQge1xcclxcbiAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgd2lkdGg6IG1heC1jb250ZW50O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDExcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMwcHggcmdiKDE1IDIzIDQyIC8gOSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQtcm93IHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldCB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICB3aWR0aDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGhlaWdodDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2UyZThmMDtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZmY7XFxyXFxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldDpob3ZlciB7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWVmMmZmO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgZ3JpZC1jb2x1bW46IDM7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTI6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAyXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWcge1xcclxcbiAgZGlzcGxheTogYmxvY2s7XFxyXFxuICB3aWR0aDogY2FsYyh2YXIoLS1jZWxsLXNpemUpIC0gMTBweCk7XFxyXFxuICBoZWlnaHQ6IGNhbGModmFyKC0tY2VsbC1zaXplKSAtIDEwcHgpO1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIGJvcmRlcjogMDtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXHJcXG4gIGFuaW1hdGlvbjogYXBwZWFyIDE4MG1zIGVhc2Utb3V0O1xcclxcbiAgY3Vyc29yOiBncmFiO1xcclxcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTQwbXMgZWFzZSwgYm94LXNoYWRvdyAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpob3ZlciB7XFxyXFxuICB6LWluZGV4OiAxO1xcclxcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgNXB4IDEycHggcmdiKDE1IDIzIDQyIC8gMjIlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6YWN0aXZlIHtcXHJcXG4gIGN1cnNvcjogZ3JhYmJpbmc7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0xIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICMzNGQzOTksIHZhcigtLXRlYW0tb25lKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDQgMTIwIDg3IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTIge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzYwYTVmYSwgdmFyKC0tdGVhbS10d28pKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoMjkgNzggMjE2IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuQGtleWZyYW1lcyBhcHBlYXIge1xcclxcbiAgZnJvbSB7XFxyXFxuICAgIG9wYWNpdHk6IDAuNDtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgwLjgyKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIHRvIHtcXHJcXG4gICAgb3BhY2l0eTogMTtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxKTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciB7XFxyXFxuICBwYWRkaW5nLXRvcDogMjZweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIGgyIHtcXHJcXG4gIG1hcmdpbjogMCAwIDEwcHg7XFxyXFxuICBmb250LXNpemU6IDEuMDVyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgcCB7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbiAgcGFkZGluZzogMTZweCAxOHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNzU7XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAobWF4LXdpZHRoOiA2ODBweCkge1xcclxcbiAgYm9keSB7XFxyXFxuICAgIHBhZGRpbmc6IDEycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5ID4gLm1haW4ge1xcclxcbiAgICBwYWRkaW5nOiAyMnB4IDE2cHg7XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDIycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLW1haW4ge1xcclxcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgyLCBtaW5tYXgoMCwgMWZyKSk7XFxyXFxuICAgIGdhcDogMjRweCAxMHB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDE7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogY2VudGVyO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDE7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZHJhZy50ZWFtMiB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgICBncmlkLXJvdzogMjtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5mb290ZXIgcCB7XFxyXFxuICAgIHBhZGRpbmc6IDE0cHg7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC44NHJlbTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOiByZWR1Y2UpIHtcXHJcXG4gICosXFxyXFxuICAqOjpiZWZvcmUsXFxyXFxuICAqOjphZnRlciB7XFxyXFxuICAgIHNjcm9sbC1iZWhhdmlvcjogYXV0byAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiAxICFpbXBvcnRhbnQ7XFxyXFxuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgfVxcclxcbn1cXHJcXG5cIiwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGUuY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBO0VBQ0UsbUJBQW1COztFQUVuQixrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLHdCQUF3QjtFQUN4QixlQUFlO0VBQ2YscUJBQXFCO0VBQ3JCLGlCQUFpQjtFQUNqQixpQkFBaUI7RUFDakIsbUJBQW1CO0VBQ25CLG1CQUFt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QztFQUN4QztBQUNGXCIsXCJzb3VyY2VzQ29udGVudFwiOltcIjpyb290IHtcXHJcXG4gIGNvbG9yLXNjaGVtZTogbGlnaHQ7XFxyXFxuXFxyXFxuICAtLXBhZ2UtYmc6ICNlZWYyZmY7XFxyXFxuICAtLXN1cmZhY2U6ICNmZmY7XFxyXFxuICAtLXN1cmZhY2UtbXV0ZWQ6ICNmOGZhZmM7XFxyXFxuICAtLXRleHQ6ICMxNzIwMzM7XFxyXFxuICAtLXRleHQtbXV0ZWQ6ICM2NDc0OGI7XFxyXFxuICAtLWJvcmRlcjogI2UyZThmMDtcXHJcXG4gIC0tYWNjZW50OiAjNGY0NmU1O1xcclxcbiAgLS10ZWFtLW9uZTogIzA1OTY2OTtcXHJcXG4gIC0tdGVhbS10d286ICMyNTYzZWI7XFxyXFxuICAtLWNlbGwtc2l6ZTogY2xhbXAoMzBweCwgY2FsYygoMTAwdncgLSA4MHB4KSAvIDgpLCA0MnB4KTtcXHJcXG59XFxyXFxuXFxyXFxuKiB7XFxyXFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcclxcbn1cXHJcXG5cXHJcXG5ib2R5IHtcXHJcXG4gIG1pbi13aWR0aDogMjgwcHg7XFxyXFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDE2cHgsIDR2dywgNDhweCk7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LWZhbWlseTogSW50ZXIsIHVpLXNhbnMtc2VyaWYsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCBcXFwiU2Vnb2UgVUlcXFwiLCBzYW5zLXNlcmlmO1xcclxcbiAgYmFja2dyb3VuZDpcXHJcXG4gICAgcmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgMTIlIDAlLCByZ2IoMTk5IDIxMCAyNTQgLyA2NSUpLCB0cmFuc3BhcmVudCA0MiUpLFxcclxcbiAgICBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjZjhmYWZjLCB2YXIoLS1wYWdlLWJnKSk7XFxyXFxufVxcclxcblxcclxcbi5oaWRlIHtcXHJcXG4gIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSA+IC5tYWluIHtcXHJcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXHJcXG4gIHdpZHRoOiBtaW4oMTAwJSwgMTA0MHB4KTtcXHJcXG4gIG1hcmdpbjogMCBhdXRvO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYigyNTUgMjU1IDI1NSAvIDgwJSk7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyOHB4O1xcclxcbiAgYmFja2dyb3VuZDogcmdiKDI1NSAyNTUgMjU1IC8gODglKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMjRweCA3MHB4IHJnYigzMCA0MSA1OSAvIDEyJSk7XFxyXFxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXIge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxyXFxuICBnYXA6IDIwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLWRlc2NyIHtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMnJlbSwgNXZ3LCAzcmVtKTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDZlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCA0NnB4O1xcclxcbiAgd2lkdGg6IDQ2cHg7XFxyXFxuICBoZWlnaHQ6IDQ2cHg7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE1cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgM3B4IDhweCByZ2IoMTUgMjMgNDIgLyA1JSk7XFxyXFxuICBmb250LXNpemU6IDE4cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBib3JkZXItY29sb3IgMTYwbXMgZWFzZSwgdHJhbnNmb3JtIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3Blbjpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3JkZXItY29sb3I6ICNjN2QyZmU7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIHtcXHJcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXHJcXG4gIHotaW5kZXg6IDU7XFxyXFxuICB0b3A6IDk4cHg7XFxyXFxuICByaWdodDogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICB3aWR0aDogbWluKDM0MHB4LCBjYWxjKDEwMCUgLSA0NHB4KSk7XFxyXFxuICBnYXA6IDE2cHg7XFxyXFxuICBwYWRkaW5nOiAyMHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMThweCA1MHB4IHJnYigxNSAyMyA0MiAvIDE4JSk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZ3JpZDtcXHJcXG4gIHdpZHRoOiAzOHB4O1xcclxcbiAgaGVpZ2h0OiAzOHB4O1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDE2cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSB7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MgW2hlYWRlci1zZXR0aW5ncy1pbnB1dHNdIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciBhdXRvO1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTJweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1pbnB1dC1sYWJlbCB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LXNpemU6IDAuOXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA2NTA7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZSB7XFxyXFxuICB3aWR0aDogMTAwJTtcXHJcXG4gIG1pbi1oZWlnaHQ6IDQycHg7XFxyXFxuICBwYWRkaW5nOiAwIDEycHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gMjUlKTtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuW2NvbnRhaW5lci1zdGF0XSB7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4jc3RlcC1jb3VudCB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM0cHg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgcGFkZGluZzogMCAxM3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuODVyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbiAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1idG4ge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGZsZXgtd3JhcDogd3JhcDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTBweDtcXHJcXG4gIG1hcmdpbjogMCAwIDI4cHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbiB7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxN3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEzcHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMnB4IDVweCByZ2IoMTUgMjMgNDIgLyA0JSk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbiAgZm9udC1zaXplOiAwLjgycmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjA0NWVtO1xcclxcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE2MG1zIGVhc2UsIGJveC1zaGFkb3cgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246Zm9jdXMtdmlzaWJsZSxcXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46Zm9jdXMtdmlzaWJsZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3MgYTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA3cHggMTZweCByZ2IoMTUgMjMgNDIgLyAxMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246YWN0aXZlIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0ZXAtYnRuIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0YXJ0LWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6ICMwNTk2Njk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6ICMwNTk2Njk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4uYWN0aXZhdGVkIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2VhNTgwYztcXHJcXG4gIGJhY2tncm91bmQ6ICNlYTU4MGM7XFxyXFxuICBib3gtc2hhZG93OiAwIDAgMCA0cHggcmdiKDIzNCA4OCAxMiAvIDE1JSk7XFxyXFxufVxcclxcblxcclxcbi5zdG9wLWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNjYmQ1ZTE7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuOmhvdmVyIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2ZlY2FjYTtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZWYyZjI7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItbWFpbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMCwgMWZyKSBtYXgtY29udGVudCBtaW5tYXgoMCwgMWZyKTtcXHJcXG4gIGFsaWduLWl0ZW1zOiBzdGFydDtcXHJcXG4gIGdhcDogY2xhbXAoMTJweCwgM3Z3LCAzMnB4KTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDQwcHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZyB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgdmFyKC0tY2VsbC1zaXplKSk7XFxyXFxuICBncmlkLWF1dG8tcm93czogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGFsaWduLWNvbnRlbnQ6IHN0YXJ0O1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDhweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnOjpiZWZvcmUge1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC43cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxO1xcclxcbiAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMTo6YmVmb3JlIHtcXHJcXG4gIGNvbnRlbnQ6IFxcXCJURUFNIDFcXFwiO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWdyaWQge1xcclxcbiAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgd2lkdGg6IG1heC1jb250ZW50O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDExcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMwcHggcmdiKDE1IDIzIDQyIC8gOSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQtcm93IHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldCB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICB3aWR0aDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGhlaWdodDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2UyZThmMDtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZmY7XFxyXFxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldDpob3ZlciB7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWVmMmZmO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgZ3JpZC1jb2x1bW46IDM7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTI6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAyXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWcge1xcclxcbiAgZGlzcGxheTogYmxvY2s7XFxyXFxuICB3aWR0aDogY2FsYyh2YXIoLS1jZWxsLXNpemUpIC0gMTBweCk7XFxyXFxuICBoZWlnaHQ6IGNhbGModmFyKC0tY2VsbC1zaXplKSAtIDEwcHgpO1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIGJvcmRlcjogMDtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXHJcXG4gIGFuaW1hdGlvbjogYXBwZWFyIDE4MG1zIGVhc2Utb3V0O1xcclxcbiAgY3Vyc29yOiBncmFiO1xcclxcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTQwbXMgZWFzZSwgYm94LXNoYWRvdyAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpob3ZlciB7XFxyXFxuICB6LWluZGV4OiAxO1xcclxcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgNXB4IDEycHggcmdiKDE1IDIzIDQyIC8gMjIlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6YWN0aXZlIHtcXHJcXG4gIGN1cnNvcjogZ3JhYmJpbmc7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0xIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICMzNGQzOTksIHZhcigtLXRlYW0tb25lKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDQgMTIwIDg3IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTIge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzYwYTVmYSwgdmFyKC0tdGVhbS10d28pKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoMjkgNzggMjE2IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuQGtleWZyYW1lcyBhcHBlYXIge1xcclxcbiAgZnJvbSB7XFxyXFxuICAgIG9wYWNpdHk6IDAuNDtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgwLjgyKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIHRvIHtcXHJcXG4gICAgb3BhY2l0eTogMTtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxKTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciB7XFxyXFxuICBwYWRkaW5nLXRvcDogMjZweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIGgyIHtcXHJcXG4gIG1hcmdpbjogMCAwIDEwcHg7XFxyXFxuICBmb250LXNpemU6IDEuMDVyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgcCB7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbiAgcGFkZGluZzogMTZweCAxOHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNzU7XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAobWF4LXdpZHRoOiA2ODBweCkge1xcclxcbiAgYm9keSB7XFxyXFxuICAgIHBhZGRpbmc6IDEycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5ID4gLm1haW4ge1xcclxcbiAgICBwYWRkaW5nOiAyMnB4IDE2cHg7XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDIycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLW1haW4ge1xcclxcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgyLCBtaW5tYXgoMCwgMWZyKSk7XFxyXFxuICAgIGdhcDogMjRweCAxMHB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDE7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogY2VudGVyO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDE7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZHJhZy50ZWFtMiB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgICBncmlkLXJvdzogMjtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5mb290ZXIgcCB7XFxyXFxuICAgIHBhZGRpbmc6IDE0cHg7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC44NHJlbTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOiByZWR1Y2UpIHtcXHJcXG4gICosXFxyXFxuICAqOjpiZWZvcmUsXFxyXFxuICAqOjphZnRlciB7XFxyXFxuICAgIHNjcm9sbC1iZWhhdmlvcjogYXV0byAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiAxICFpbXBvcnRhbnQ7XFxyXFxuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgfVxcclxcbn1cXHJcXG5cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qXG4gIE1JVCBMaWNlbnNlIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5vcmcvbGljZW5zZXMvbWl0LWxpY2Vuc2UucGhwXG4gIEF1dGhvciBUb2JpYXMgS29wcGVycyBAc29rcmFcbiovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKSB7XG4gIHZhciBsaXN0ID0gW107XG5cbiAgLy8gcmV0dXJuIHRoZSBsaXN0IG9mIG1vZHVsZXMgYXMgY3NzIHN0cmluZ1xuICBsaXN0LnRvU3RyaW5nID0gZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICB2YXIgY29udGVudCA9IFwiXCI7XG4gICAgICB2YXIgbmVlZExheWVyID0gdHlwZW9mIGl0ZW1bNV0gIT09IFwidW5kZWZpbmVkXCI7XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBjb250ZW50ICs9IGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcoaXRlbSk7XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb250ZW50O1xuICAgIH0pLmpvaW4oXCJcIik7XG4gIH07XG5cbiAgLy8gaW1wb3J0IGEgbGlzdCBvZiBtb2R1bGVzIGludG8gdGhlIGxpc3RcbiAgbGlzdC5pID0gZnVuY3Rpb24gaShtb2R1bGVzLCBtZWRpYSwgZGVkdXBlLCBzdXBwb3J0cywgbGF5ZXIpIHtcbiAgICBpZiAodHlwZW9mIG1vZHVsZXMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIG1vZHVsZXMgPSBbW251bGwsIG1vZHVsZXMsIHVuZGVmaW5lZF1dO1xuICAgIH1cbiAgICB2YXIgYWxyZWFkeUltcG9ydGVkTW9kdWxlcyA9IHt9O1xuICAgIGlmIChkZWR1cGUpIHtcbiAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgdGhpcy5sZW5ndGg7IGsrKykge1xuICAgICAgICB2YXIgaWQgPSB0aGlzW2tdWzBdO1xuICAgICAgICBpZiAoaWQgIT0gbnVsbCkge1xuICAgICAgICAgIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaWRdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKHZhciBfayA9IDA7IF9rIDwgbW9kdWxlcy5sZW5ndGg7IF9rKyspIHtcbiAgICAgIHZhciBpdGVtID0gW10uY29uY2F0KG1vZHVsZXNbX2tdKTtcbiAgICAgIGlmIChkZWR1cGUgJiYgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpdGVtWzBdXSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgbGF5ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtWzVdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAobWVkaWEpIHtcbiAgICAgICAgaWYgKCFpdGVtWzJdKSB7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN1cHBvcnRzKSB7XG4gICAgICAgIGlmICghaXRlbVs0XSkge1xuICAgICAgICAgIGl0ZW1bNF0gPSBcIlwiLmNvbmNhdChzdXBwb3J0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzRdID0gc3VwcG9ydHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGxpc3QucHVzaChpdGVtKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiBsaXN0O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlbSkge1xuICB2YXIgY29udGVudCA9IGl0ZW1bMV07XG4gIHZhciBjc3NNYXBwaW5nID0gaXRlbVszXTtcbiAgaWYgKCFjc3NNYXBwaW5nKSB7XG4gICAgcmV0dXJuIGNvbnRlbnQ7XG4gIH1cbiAgaWYgKHR5cGVvZiBidG9hID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB2YXIgYmFzZTY0ID0gYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoY3NzTWFwcGluZykpKSk7XG4gICAgdmFyIGRhdGEgPSBcInNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2NoYXJzZXQ9dXRmLTg7YmFzZTY0LFwiLmNvbmNhdChiYXNlNjQpO1xuICAgIHZhciBzb3VyY2VNYXBwaW5nID0gXCIvKiMgXCIuY29uY2F0KGRhdGEsIFwiICovXCIpO1xuICAgIHZhciBzb3VyY2VVUkxzID0gY3NzTWFwcGluZy5zb3VyY2VzLm1hcChmdW5jdGlvbiAoc291cmNlKSB7XG4gICAgICByZXR1cm4gXCIvKiMgc291cmNlVVJMPVwiLmNvbmNhdChjc3NNYXBwaW5nLnNvdXJjZVJvb3QgfHwgXCJcIikuY29uY2F0KHNvdXJjZSwgXCIgKi9cIik7XG4gICAgfSk7XG4gICAgcmV0dXJuIFtjb250ZW50XS5jb25jYXQoc291cmNlVVJMcykuY29uY2F0KFtzb3VyY2VNYXBwaW5nXSkuam9pbihcIlxcblwiKTtcbiAgfVxuICByZXR1cm4gW2NvbnRlbnRdLmpvaW4oXCJcXG5cIik7XG59OyIsIlxuICAgICAgaW1wb3J0IEFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qc1wiO1xuICAgICAgaW1wb3J0IGRvbUFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0Rm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzXCI7XG4gICAgICBpbXBvcnQgc2V0QXR0cmlidXRlcyBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydFN0eWxlRWxlbWVudCBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qc1wiO1xuICAgICAgaW1wb3J0IHN0eWxlVGFnVHJhbnNmb3JtRm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qc1wiO1xuICAgICAgaW1wb3J0IGNvbnRlbnQsICogYXMgbmFtZWRFeHBvcnQgZnJvbSBcIiEhLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9zdHlsZS5jc3NcIjtcbiAgICAgIFxuICAgICAgXG5cbnZhciBvcHRpb25zID0ge307XG5cbm9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0gPSBzdHlsZVRhZ1RyYW5zZm9ybUZuO1xub3B0aW9ucy5zZXRBdHRyaWJ1dGVzID0gc2V0QXR0cmlidXRlcztcblxuICAgICAgb3B0aW9ucy5pbnNlcnQgPSBpbnNlcnRGbi5iaW5kKG51bGwsIFwiaGVhZFwiKTtcbiAgICBcbm9wdGlvbnMuZG9tQVBJID0gZG9tQVBJO1xub3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7XG5cbnZhciB1cGRhdGUgPSBBUEkoY29udGVudCwgb3B0aW9ucyk7XG5cblxuXG5leHBvcnQgKiBmcm9tIFwiISEuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3N0eWxlLmNzc1wiO1xuICAgICAgIGV4cG9ydCBkZWZhdWx0IGNvbnRlbnQgJiYgY29udGVudC5sb2NhbHMgPyBjb250ZW50LmxvY2FscyA6IHVuZGVmaW5lZDtcbiIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgc3R5bGVzSW5ET00gPSBbXTtcblxuZnVuY3Rpb24gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcikge1xuICB2YXIgcmVzdWx0ID0gLTE7XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHlsZXNJbkRPTS5sZW5ndGg7IGkrKykge1xuICAgIGlmIChzdHlsZXNJbkRPTVtpXS5pZGVudGlmaWVyID09PSBpZGVudGlmaWVyKSB7XG4gICAgICByZXN1bHQgPSBpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuZnVuY3Rpb24gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpIHtcbiAgdmFyIGlkQ291bnRNYXAgPSB7fTtcbiAgdmFyIGlkZW50aWZpZXJzID0gW107XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGl0ZW0gPSBsaXN0W2ldO1xuICAgIHZhciBpZCA9IG9wdGlvbnMuYmFzZSA/IGl0ZW1bMF0gKyBvcHRpb25zLmJhc2UgOiBpdGVtWzBdO1xuICAgIHZhciBjb3VudCA9IGlkQ291bnRNYXBbaWRdIHx8IDA7XG4gICAgdmFyIGlkZW50aWZpZXIgPSBcIlwiLmNvbmNhdChpZCwgXCIgXCIpLmNvbmNhdChjb3VudCk7XG4gICAgaWRDb3VudE1hcFtpZF0gPSBjb3VudCArIDE7XG4gICAgdmFyIGluZGV4QnlJZGVudGlmaWVyID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgdmFyIG9iaiA9IHtcbiAgICAgIGNzczogaXRlbVsxXSxcbiAgICAgIG1lZGlhOiBpdGVtWzJdLFxuICAgICAgc291cmNlTWFwOiBpdGVtWzNdLFxuICAgICAgc3VwcG9ydHM6IGl0ZW1bNF0sXG4gICAgICBsYXllcjogaXRlbVs1XVxuICAgIH07XG5cbiAgICBpZiAoaW5kZXhCeUlkZW50aWZpZXIgIT09IC0xKSB7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0ucmVmZXJlbmNlcysrO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnVwZGF0ZXIob2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmFyIHVwZGF0ZXIgPSBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKTtcbiAgICAgIG9wdGlvbnMuYnlJbmRleCA9IGk7XG4gICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoaSwgMCwge1xuICAgICAgICBpZGVudGlmaWVyOiBpZGVudGlmaWVyLFxuICAgICAgICB1cGRhdGVyOiB1cGRhdGVyLFxuICAgICAgICByZWZlcmVuY2VzOiAxXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZGVudGlmaWVycy5wdXNoKGlkZW50aWZpZXIpO1xuICB9XG5cbiAgcmV0dXJuIGlkZW50aWZpZXJzO1xufVxuXG5mdW5jdGlvbiBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKSB7XG4gIHZhciBhcGkgPSBvcHRpb25zLmRvbUFQSShvcHRpb25zKTtcbiAgYXBpLnVwZGF0ZShvYmopO1xuXG4gIHZhciB1cGRhdGVyID0gZnVuY3Rpb24gdXBkYXRlcihuZXdPYmopIHtcbiAgICBpZiAobmV3T2JqKSB7XG4gICAgICBpZiAobmV3T2JqLmNzcyA9PT0gb2JqLmNzcyAmJiBuZXdPYmoubWVkaWEgPT09IG9iai5tZWRpYSAmJiBuZXdPYmouc291cmNlTWFwID09PSBvYmouc291cmNlTWFwICYmIG5ld09iai5zdXBwb3J0cyA9PT0gb2JqLnN1cHBvcnRzICYmIG5ld09iai5sYXllciA9PT0gb2JqLmxheWVyKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgYXBpLnVwZGF0ZShvYmogPSBuZXdPYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICBhcGkucmVtb3ZlKCk7XG4gICAgfVxuICB9O1xuXG4gIHJldHVybiB1cGRhdGVyO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChsaXN0LCBvcHRpb25zKSB7XG4gIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICBsaXN0ID0gbGlzdCB8fCBbXTtcbiAgdmFyIGxhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKTtcbiAgcmV0dXJuIGZ1bmN0aW9uIHVwZGF0ZShuZXdMaXN0KSB7XG4gICAgbmV3TGlzdCA9IG5ld0xpc3QgfHwgW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgdmFyIGlkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbaV07XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4XS5yZWZlcmVuY2VzLS07XG4gICAgfVxuXG4gICAgdmFyIG5ld0xhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShuZXdMaXN0LCBvcHRpb25zKTtcblxuICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICB2YXIgX2lkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbX2ldO1xuXG4gICAgICB2YXIgX2luZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoX2lkZW50aWZpZXIpO1xuXG4gICAgICBpZiAoc3R5bGVzSW5ET01bX2luZGV4XS5yZWZlcmVuY2VzID09PSAwKSB7XG4gICAgICAgIHN0eWxlc0luRE9NW19pbmRleF0udXBkYXRlcigpO1xuXG4gICAgICAgIHN0eWxlc0luRE9NLnNwbGljZShfaW5kZXgsIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGxhc3RJZGVudGlmaWVycyA9IG5ld0xhc3RJZGVudGlmaWVycztcbiAgfTtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBtZW1vID0ge307XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cblxuZnVuY3Rpb24gZ2V0VGFyZ2V0KHRhcmdldCkge1xuICBpZiAodHlwZW9mIG1lbW9bdGFyZ2V0XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHZhciBzdHlsZVRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGFyZ2V0KTsgLy8gU3BlY2lhbCBjYXNlIHRvIHJldHVybiBoZWFkIG9mIGlmcmFtZSBpbnN0ZWFkIG9mIGlmcmFtZSBpdHNlbGZcblxuICAgIGlmICh3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQgJiYgc3R5bGVUYXJnZXQgaW5zdGFuY2VvZiB3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIFRoaXMgd2lsbCB0aHJvdyBhbiBleGNlcHRpb24gaWYgYWNjZXNzIHRvIGlmcmFtZSBpcyBibG9ja2VkXG4gICAgICAgIC8vIGR1ZSB0byBjcm9zcy1vcmlnaW4gcmVzdHJpY3Rpb25zXG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gc3R5bGVUYXJnZXQuY29udGVudERvY3VtZW50LmhlYWQ7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIC8vIGlzdGFuYnVsIGlnbm9yZSBuZXh0XG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBtZW1vW3RhcmdldF0gPSBzdHlsZVRhcmdldDtcbiAgfVxuXG4gIHJldHVybiBtZW1vW3RhcmdldF07XG59XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cblxuXG5mdW5jdGlvbiBpbnNlcnRCeVNlbGVjdG9yKGluc2VydCwgc3R5bGUpIHtcbiAgdmFyIHRhcmdldCA9IGdldFRhcmdldChpbnNlcnQpO1xuXG4gIGlmICghdGFyZ2V0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGRuJ3QgZmluZCBhIHN0eWxlIHRhcmdldC4gVGhpcyBwcm9iYWJseSBtZWFucyB0aGF0IHRoZSB2YWx1ZSBmb3IgdGhlICdpbnNlcnQnIHBhcmFtZXRlciBpcyBpbnZhbGlkLlwiKTtcbiAgfVxuXG4gIHRhcmdldC5hcHBlbmRDaGlsZChzdHlsZSk7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0QnlTZWxlY3RvcjsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucykge1xuICB2YXIgZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKTtcbiAgb3B0aW9ucy5zZXRBdHRyaWJ1dGVzKGVsZW1lbnQsIG9wdGlvbnMuYXR0cmlidXRlcyk7XG4gIG9wdGlvbnMuaW5zZXJ0KGVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG4gIHJldHVybiBlbGVtZW50O1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydFN0eWxlRWxlbWVudDsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMoc3R5bGVFbGVtZW50KSB7XG4gIHZhciBub25jZSA9IHR5cGVvZiBfX3dlYnBhY2tfbm9uY2VfXyAhPT0gXCJ1bmRlZmluZWRcIiA/IF9fd2VicGFja19ub25jZV9fIDogbnVsbDtcblxuICBpZiAobm9uY2UpIHtcbiAgICBzdHlsZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwibm9uY2VcIiwgbm9uY2UpO1xuICB9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKSB7XG4gIHZhciBjc3MgPSBcIlwiO1xuXG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChvYmouc3VwcG9ydHMsIFwiKSB7XCIpO1xuICB9XG5cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIkBtZWRpYSBcIi5jb25jYXQob2JqLm1lZGlhLCBcIiB7XCIpO1xuICB9XG5cbiAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBvYmoubGF5ZXIgIT09IFwidW5kZWZpbmVkXCI7XG5cbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIkBsYXllclwiLmNvbmNhdChvYmoubGF5ZXIubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChvYmoubGF5ZXIpIDogXCJcIiwgXCIge1wiKTtcbiAgfVxuXG4gIGNzcyArPSBvYmouY3NzO1xuXG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cblxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG5cbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuXG4gIHZhciBzb3VyY2VNYXAgPSBvYmouc291cmNlTWFwO1xuXG4gIGlmIChzb3VyY2VNYXAgJiYgdHlwZW9mIGJ0b2EgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjc3MgKz0gXCJcXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LFwiLmNvbmNhdChidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShzb3VyY2VNYXApKSkpLCBcIiAqL1wiKTtcbiAgfSAvLyBGb3Igb2xkIElFXG5cbiAgLyogaXN0YW5idWwgaWdub3JlIGlmICAqL1xuXG5cbiAgb3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCkge1xuICAvLyBpc3RhbmJ1bCBpZ25vcmUgaWZcbiAgaWYgKHN0eWxlRWxlbWVudC5wYXJlbnROb2RlID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgc3R5bGVFbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50KTtcbn1cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuXG5cbmZ1bmN0aW9uIGRvbUFQSShvcHRpb25zKSB7XG4gIHZhciBzdHlsZUVsZW1lbnQgPSBvcHRpb25zLmluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKTtcbiAgcmV0dXJuIHtcbiAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZShvYmopIHtcbiAgICAgIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKTtcbiAgICB9LFxuICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge1xuICAgICAgcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCk7XG4gICAgfVxuICB9O1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGRvbUFQSTsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCkge1xuICBpZiAoc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQpIHtcbiAgICBzdHlsZUVsZW1lbnQuc3R5bGVTaGVldC5jc3NUZXh0ID0gY3NzO1xuICB9IGVsc2Uge1xuICAgIHdoaWxlIChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCkge1xuICAgICAgc3R5bGVFbGVtZW50LnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKTtcbiAgICB9XG5cbiAgICBzdHlsZUVsZW1lbnQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoY3NzKSk7XG4gIH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSBzdHlsZVRhZ1RyYW5zZm9ybTsiLCJpbXBvcnQgJy4vc3R5bGUuY3NzJztcclxuaW1wb3J0IFBsYXlncm91bmQgZnJvbSAnLi9tb2R1bGVzL3BsYXlncm91bmQuanMnO1xyXG5pbXBvcnQgRHJhZ0l0ZW1zIGZyb20gJy4vbW9kdWxlcy9kcmFnSXRlbXMuanMnO1xyXG5pbXBvcnQgU3RvcmFnZSBmcm9tICcuL21vZHVsZXMvc3RvcmFnZS5qcyc7XHJcbmltcG9ydCBwb3B1bGF0ZSBmcm9tICcuL21vZHVsZXMvcG9wdWxhdGUuanMnO1xyXG5pbXBvcnQgY2FsY1BsYXlncm91bmQgZnJvbSAnLi9tb2R1bGVzL2xvZ2ljLmpzJztcclxuXHJcbmxldCBwbGF5Z3JvdW5kQ29sdW1ucyA9IDg7XHJcbmxldCBwbGF5Z3JvdW5kUm93cyA9IDg7XHJcbmxldCBkcmFnSXRlbXNOdW1iZXIgPSA4O1xyXG5sZXQgcmVmcmVzaEludGVydmFsSWQ7XHJcbmxldCBzdGVwQ291bnQgPSAwO1xyXG5cclxuY29uc3Qgc3RvcmFnZSA9IG5ldyBTdG9yYWdlKCk7XHJcbmNvbnN0IHBsYXlncm91bmQgPSBuZXcgUGxheWdyb3VuZChwbGF5Z3JvdW5kQ29sdW1ucywgcGxheWdyb3VuZFJvd3MpO1xyXG5cclxuY29uc3Qgc3RlcENvdW50RE9NID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3N0ZXAtY291bnQnKTtcclxuXHJcbmNvbnN0IGRhdGEgPSBzdG9yYWdlLmxvYWQoKTtcclxucGxheWdyb3VuZC5sb2FkKGRhdGEpO1xyXG5wbGF5Z3JvdW5kLnNob3dHcmlkKCk7XHJcblxyXG5jb25zdCBkcmFnSXRlbXMgPSBuZXcgRHJhZ0l0ZW1zKCk7XHJcblxyXG5wb3B1bGF0ZShwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpO1xyXG5cclxuY29uc3QgY291bnQxID0gcGxheWdyb3VuZC5nZXRDb3VudCgxKTtcclxuZm9yIChsZXQgaSA9IDA7IGkgPCBkcmFnSXRlbXNOdW1iZXIgLSBjb3VudDE7IGkgKz0gMSkge1xyXG4gIGNvbnN0IGlkID0gZHJhZ0l0ZW1zLmFkZCgtMSwgLTEsIDEpO1xyXG4gIGRyYWdJdGVtcy5zaG93KGlkLCAtMSwgLTEpO1xyXG59XHJcblxyXG5jb25zdCBjb3VudDIgPSBwbGF5Z3JvdW5kLmdldENvdW50KDIpO1xyXG5mb3IgKGxldCBpID0gMDsgaSA8IGRyYWdJdGVtc051bWJlciAtIGNvdW50MjsgaSArPSAxKSB7XHJcbiAgY29uc3QgaWQgPSBkcmFnSXRlbXMuYWRkKC0xLCAtMSwgMik7XHJcbiAgZHJhZ0l0ZW1zLnNob3coaWQsIC0xLCAtMSk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGFsbG93RHJvcChldikge1xyXG4gIGV2LnByZXZlbnREZWZhdWx0KCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyYWcoZXYpIHtcclxuICBldi5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndGV4dCcsIGV2LnRhcmdldC5pZCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyb3AoZXYpIHtcclxuICBldi5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICBjb25zdCBpZCA9IGV2LmRhdGFUcmFuc2Zlci5nZXREYXRhKCd0ZXh0Jyk7XHJcbiAgY29uc3QgaXRlbSA9IGRyYWdJdGVtcy5nZXRJdGVtQnlJZChpZCk7XHJcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0LmNsb3Nlc3QoJy5kcm9wLXRhcmdldCcpO1xyXG4gIGlmICghaXRlbSB8fCAhdGFyZ2V0KSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBjb25zdCBmcm9tWCA9IGl0ZW0ueDtcclxuICBjb25zdCBmcm9tWSA9IGl0ZW0ueTtcclxuICBjb25zdCB7IHZhbHVlIH0gPSBpdGVtO1xyXG4gIGNvbnN0IHRvWFkgPSB0YXJnZXQuaWQuc3BsaXQoJyAnKTsgLy8gXCJjZWxsIDEgMlwiXHJcbiAgaWYgKHRvWFlbMF0gPT09ICdjZWxsJykge1xyXG4gICAgY29uc3QgdG9YID0gcGFyc2VJbnQodG9YWVsxXSwgMTApO1xyXG4gICAgY29uc3QgdG9ZID0gcGFyc2VJbnQodG9YWVsyXSwgMTApO1xyXG5cclxuICAgIGlmIChwbGF5Z3JvdW5kLmFyclt0b1ldW3RvWF0gPiAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBwbGF5Z3JvdW5kLnNldChmcm9tWSwgZnJvbVgsIDApO1xyXG4gICAgcGxheWdyb3VuZC5zZXQodG9ZLCB0b1gsIHZhbHVlKTtcclxuXHJcbiAgICBjb25zdCBuZXdJZCA9IGRyYWdJdGVtcy5hZGQodG9ZLCB0b1gsIHZhbHVlKTtcclxuICAgIGRyYWdJdGVtcy5zaG93KG5ld0lkLCB0b1ksIHRvWCk7XHJcbiAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgZnJvbVksIGZyb21YKTtcclxuXHJcbiAgICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG4gIH1cclxufVxyXG5cclxuY29uc3QgcnVuID0gKCkgPT4ge1xyXG4gIHBsYXlncm91bmQuYXJyID0gY2FsY1BsYXlncm91bmQocGxheWdyb3VuZCkuc2xpY2UoKTtcclxuICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG5cclxuICBwb3B1bGF0ZShwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpO1xyXG5cclxuICBzdGVwQ291bnQgKz0gMTtcclxuICBzdGVwQ291bnRET00uaW5uZXJIVE1MID0gYEdlbmVyYXRpb24gOiAke3N0ZXBDb3VudH1gO1xyXG59O1xyXG5cclxuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ3N0YXJ0JywgKGV2ZW50KSA9PiB7XHJcbiAgaWYgKGV2ZW50LnRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoJ2RyYWcnKSkge1xyXG4gICAgZHJhZyhldmVudCk7XHJcbiAgfVxyXG59KTtcclxuXHJcbmNvbnN0IGRyb3BUYXJnZXRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmRyb3AtdGFyZ2V0Jyk7XHJcbmRyb3BUYXJnZXRzLmZvckVhY2goKGl0ZW0pID0+IHtcclxuICBpdGVtLmFkZEV2ZW50TGlzdGVuZXIoJ2Ryb3AnLCAoZXZlbnQpID0+IHtcclxuICAgIGRyb3AoZXZlbnQpO1xyXG4gIH0pO1xyXG5cclxuICBpdGVtLmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdvdmVyJywgKGV2ZW50KSA9PiB7XHJcbiAgICBhbGxvd0Ryb3AoZXZlbnQpO1xyXG4gIH0pO1xyXG59KTtcclxuXHJcbmNvbnN0IHN0ZXBCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RlcC1idG4nKTtcclxuc3RlcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBydW4oKTtcclxuICB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RhcnQtYnRuJyk7XHJcbnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIHJlZnJlc2hJbnRlcnZhbElkID0gc2V0SW50ZXJ2YWwocnVuLCA1MDApO1xyXG4gIHN0YXJ0QnRuLmNsYXNzTGlzdC5hZGQoJ2FjdGl2YXRlZCcpO1xyXG59KTtcclxuXHJcbmNvbnN0IHN0b3BCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RvcC1idG4nKTtcclxuc3RvcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBjbGVhckludGVydmFsKHJlZnJlc2hJbnRlcnZhbElkKTtcclxuICBzdGFydEJ0bi5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmF0ZWQnKTtcclxufSk7XHJcblxyXG5jb25zdCByZXNldEJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5yZXNldC1idG4nKTtcclxucmVzZXRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgc3RvcmFnZS5yZW1vdmUoKTtcclxuICB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc2V0dGluZ3NPcGVuQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmhlYWRlci1zZXR0aW5ncy1vcGVuJyk7XHJcbnNldHRpbmdzT3BlbkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBjb25zdCBwb3B1cFNldHRpbmdzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLXNldHRpbmdzJyk7XHJcbiAgcG9wdXBTZXR0aW5ncy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRlJyk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc2V0dGluZ3NDbG9zZUJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wb3B1cC1zZXR0aW5ncy1jbG9zZScpO1xyXG5zZXR0aW5nc0Nsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIGNvbnN0IHBvcHVwU2V0dGluZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucG9wdXAtc2V0dGluZ3MnKTtcclxuICBwb3B1cFNldHRpbmdzLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGUnKTtcclxufSk7XHJcblxyXG5jb25zdCBzZXR0aW5nc1NhdmVCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucG9wdXAtc2V0dGluZ3Mtc2F2ZScpO1xyXG5zZXR0aW5nc1NhdmVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgY29uc3QgcG9wdXBTZXR0aW5ncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wb3B1cC1zZXR0aW5ncycpO1xyXG4gIHBvcHVwU2V0dGluZ3MuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZScpO1xyXG5cclxuICBjb25zdCBwbGF5Z3JvdW5kU2l6ZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwbGF5Z3JvdW5kU2l6ZScpO1xyXG5cclxuICBwbGF5Z3JvdW5kQ29sdW1ucyA9IHBsYXlncm91bmRTaXplLnZhbHVlO1xyXG4gIHBsYXlncm91bmRSb3dzID0gcGxheWdyb3VuZFNpemUudmFsdWU7XHJcbiAgZHJhZ0l0ZW1zTnVtYmVyID0gcGxheWdyb3VuZFNpemUudmFsdWU7XHJcbn0pO1xyXG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBEcmFnSXRlbXMge1xyXG4gIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgdGhpcy5pdGVtcyA9IFtdO1xyXG4gICAgdGhpcy5uZXh0SWQgPSAwO1xyXG4gIH1cclxuXHJcbiAgZ2V0SXRlbUJ5SWQgPSAoaWQpID0+IHtcclxuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUuaWQgPT09IGlkKTtcclxuICAgIHJldHVybiBpdGVtO1xyXG4gIH1cclxuXHJcbiAgc2hvdyA9IChpZCwgeSwgeCkgPT4ge1xyXG4gICAgbGV0IHRlYW1Db250YWluZXIgPSAnJztcclxuICAgIGNvbnN0IGRyYWdJdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICBkcmFnSXRlbS5jbGFzc0xpc3QuYWRkKCdkcmFnJyk7XHJcbiAgICBjb25zdCBpdGVtID0gdGhpcy5nZXRJdGVtQnlJZChpZCk7XHJcbiAgICBpZiAoaXRlbS52YWx1ZSA9PT0gMSkge1xyXG4gICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMSc7XHJcbiAgICAgIGRyYWdJdGVtLmNsYXNzTGlzdC5hZGQoJ2NvbG9yVGVhbTEnKTtcclxuICAgIH0gZWxzZSBpZiAoaXRlbS52YWx1ZSA9PT0gMikge1xyXG4gICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMic7XHJcbiAgICAgIGRyYWdJdGVtLmNsYXNzTGlzdC5hZGQoJ2NvbG9yVGVhbTInKTtcclxuICAgIH1cclxuXHJcbiAgICBkcmFnSXRlbS5zZXRBdHRyaWJ1dGUoJ2RyYWdnYWJsZScsIHRydWUpO1xyXG4gICAgZHJhZ0l0ZW0uaWQgPSBpZDtcclxuICAgIGlmICh4ID09PSAtMSAmJiB5ID09PSAtMSkge1xyXG4gICAgICBjb25zdCBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0ZWFtQ29udGFpbmVyKTtcclxuICAgICAgZHJhZ0NvbnRhaW5lci5hcHBlbmRDaGlsZChkcmFnSXRlbSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBjb25zdCBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGNlbGwgJHt4fSAke3l9YCk7XHJcbiAgICAgIGRyYWdDb250YWluZXIuYXBwZW5kQ2hpbGQoZHJhZ0l0ZW0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgaGlkZSA9ICh2YWx1ZSwgeSwgeCkgPT4ge1xyXG4gICAgbGV0IHRlYW1Db250YWluZXIgPSAnJztcclxuICAgIGxldCBpdGVtO1xyXG4gICAgaWYgKHZhbHVlID09PSAwKSB7XHJcbiAgICAgIGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUueCA9PT0geCAmJiBlLnkgPT09IHkpO1xyXG4gICAgfSBlbHNlIHsgLy8gcmVtb3ZlIGZyb20gaW5jdWJhdG9yXHJcbiAgICAgIGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUueCA9PT0geCAmJiBlLnkgPT09IHkgJiYgZS52YWx1ZSA9PT0gdmFsdWUpO1xyXG4gICAgfVxyXG4gICAgaWYgKGl0ZW0pIHtcclxuICAgICAgaWYgKGl0ZW0udmFsdWUgPT09IDEpIHtcclxuICAgICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMSc7XHJcbiAgICAgIH0gZWxzZSBpZiAoaXRlbS52YWx1ZSA9PT0gMikge1xyXG4gICAgICAgIHRlYW1Db250YWluZXIgPSAnLnRlYW0yJztcclxuICAgICAgfVxyXG4gICAgICBsZXQgZHJhZ0NvbnRhaW5lcjtcclxuICAgICAgaWYgKHggPT09IC0xICYmIHkgPT09IC0xKSB7XHJcbiAgICAgICAgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGVhbUNvbnRhaW5lcik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjZWxsICR7eH0gJHt5fWApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoIWRyYWdDb250YWluZXIpIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCBmaW5kIGNvbnRhaW5lciBmb3IgZHJhZyBpdGVtIFwiJHtpdGVtLmlkfVwiLmApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCBkcmFnSXRlbSA9IEFycmF5LmZyb20oZHJhZ0NvbnRhaW5lci5jaGlsZHJlbikuZmluZCgoZWxlbWVudCkgPT4gZWxlbWVudC5pZCA9PT0gaXRlbS5pZCk7XHJcbiAgICAgIGlmICghZHJhZ0l0ZW0pIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCBmaW5kIGRyYWcgaXRlbSBcIiR7aXRlbS5pZH1cIiBpbiBpdHMgY29udGFpbmVyLmApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBkcmFnQ29udGFpbmVyLnJlbW92ZUNoaWxkKGRyYWdJdGVtKTtcclxuICAgICAgdGhpcy5pdGVtcyA9IHRoaXMuaXRlbXMuZmlsdGVyKChlKSA9PiBlLmlkICE9PSBpdGVtLmlkKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGFkZCA9ICh5LCB4LCB2YWx1ZSkgPT4ge1xyXG4gICAgY29uc3QgaWQgPSBgZHJhZy0ke3RoaXMubmV4dElkfWA7XHJcbiAgICB0aGlzLm5leHRJZCArPSAxO1xyXG5cclxuICAgIGNvbnN0IGl0ZW0gPSB7XHJcbiAgICAgIGlkLFxyXG4gICAgICB4LFxyXG4gICAgICB5LFxyXG4gICAgICB2YWx1ZSxcclxuICAgIH07XHJcbiAgICB0aGlzLml0ZW1zLnB1c2goaXRlbSk7XHJcblxyXG4gICAgcmV0dXJuIGlkO1xyXG4gIH07XHJcbn1cclxuIiwiY29uc3QgY2FsY1BsYXlncm91bmQgPSAocGxheUdyb3VuZCkgPT4ge1xyXG4gIGNvbnN0IHsgc2l6ZVggfSA9IHBsYXlHcm91bmQ7XHJcbiAgY29uc3QgeyBzaXplWSB9ID0gcGxheUdyb3VuZDtcclxuICBjb25zdCB7IGFyciB9ID0gcGxheUdyb3VuZDtcclxuXHJcbiAgY29uc3QgdXNpbmdCb3VuZHMgPSAodGVhbSwgYXJyLCBqLCBpKSA9PiB7XHJcbiAgICBpZiAoaiA8IDAgfHwgaSA8IDApIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmIChqID49IHNpemVZKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfSBpZiAoaSA+PSBzaXplWCkge1xyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH0gaWYgKGFycltqXVtpXSA+IDAgJiYgYXJyW2pdW2ldID09PSB0ZWFtKSB7XHJcbiAgICAgIHJldHVybiAxO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIDA7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgZ2V0TmVpYiA9ICh0ZWFtKSA9PiB7XHJcbiAgICBjb25zdCBhcnJOZWliID0gQXJyYXkuZnJvbShBcnJheShzaXplWSksICgpID0+IG5ldyBBcnJheShzaXplWCkpO1xyXG5cclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNpemVYOyBpICs9IDEpIHtcclxuICAgICAgICBsZXQgc3VtID0gMDtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqIC0gMSwgaSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiAtIDEsIGkgLSAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqLCBpIC0gMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiArIDEsIGkpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogKyAxLCBpICsgMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiwgaSArIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogLSAxLCBpICsgMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiArIDEsIGkgLSAxKTtcclxuXHJcbiAgICAgICAgYXJyTmVpYltqXVtpXSA9IHN1bTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGFyck5laWI7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgZ2V0TmV3Q2VsbCA9ICh0ZWFtLCBjZWxsLCBuZWliKSA9PiB7XHJcbiAgICBpZiAoKG5laWIgPCAyKSB8fCAobmVpYiA+IDMpKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChjZWxsID09PSAwIHx8IGNlbGwgPT09IG51bGwgfHwgY2VsbCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIGlmIChuZWliID09PSAzKSB7XHJcbiAgICAgICAgcmV0dXJuIHRlYW07XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmICh0ZWFtID09PSBjZWxsKSB7XHJcbiAgICAgIHJldHVybiBjZWxsO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIDA7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgYXJyTmVpYjEgPSBnZXROZWliKDEpO1xyXG4gIGNvbnN0IGFyck5laWIyID0gZ2V0TmVpYigyKTtcclxuXHJcbiAgZm9yIChsZXQgaiA9IDA7IGogPCBzaXplWTsgaiArPSAxKSB7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNpemVYOyBpICs9IDEpIHtcclxuICAgICAgY29uc3QgY2VsbCA9IGFycltqXVtpXTtcclxuICAgICAgY29uc3QgbmVpYjEgPSBhcnJOZWliMVtqXVtpXTtcclxuICAgICAgY29uc3QgbmVpYjIgPSBhcnJOZWliMltqXVtpXTtcclxuXHJcbiAgICAgIGNvbnN0IG5ld0NlbGwxID0gZ2V0TmV3Q2VsbCgxLCBjZWxsLCBuZWliMSk7XHJcbiAgICAgIGNvbnN0IG5ld0NlbGwyID0gZ2V0TmV3Q2VsbCgyLCBjZWxsLCBuZWliMik7XHJcblxyXG4gICAgICBsZXQgZmluYWxDZWxsID0gMDtcclxuXHJcbiAgICAgIGlmIChuZXdDZWxsMSA9PT0gMCAmJiBuZXdDZWxsMiAhPT0gMCkge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IG5ld0NlbGwyO1xyXG4gICAgICB9IGVsc2UgaWYgKG5ld0NlbGwyID09PSAwICYmIG5ld0NlbGwxICE9PSAwKSB7XHJcbiAgICAgICAgZmluYWxDZWxsID0gbmV3Q2VsbDE7XHJcbiAgICAgIH0gZWxzZSBpZiAobmV3Q2VsbDIgIT09IDAgJiYgbmV3Q2VsbDEgIT09IDApIHtcclxuICAgICAgICBmaW5hbENlbGwgPSAwOyAvLyBubyBuZXcgYm9ybiBpZiBjb21wZXRpdGlvblxyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IDA7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC8vIHRocmVlKyBjYW4gbXVyZGVyIGNvbXBldGl0b3IgKGFnZ3Jlc3NpdmUgbW9kZSlcclxuICAgICAgaWYgKGNlbGwgPT09IDEgJiYgbmVpYjIgPiAyKSB7XHJcbiAgICAgICAgaWYgKG5laWIyID4gbmVpYjEpIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IDI7XHJcbiAgICAgICAgfSBlbHNlIGlmIChuZWliMSA+IG5laWIyKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAxO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSBjZWxsO1xyXG4gICAgICAgIH1cclxuICAgICAgfSBlbHNlIGlmIChjZWxsID09PSAyICYmIG5laWIxID4gMikge1xyXG4gICAgICAgIGlmIChuZWliMiA+IG5laWIxKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAyO1xyXG4gICAgICAgIH0gZWxzZSBpZiAobmVpYjEgPiBuZWliMikge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gMTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gY2VsbDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGFycltqXVtpXSA9IGZpbmFsQ2VsbDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiBhcnI7XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjYWxjUGxheWdyb3VuZDsiLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF5Z3JvdW5kIHtcclxuICBjb25zdHJ1Y3Rvcihjb2xzLCByb3dzKSB7XHJcbiAgICB0aGlzLnNpemVYID0gY29scztcclxuICAgIHRoaXMuc2l6ZVkgPSByb3dzO1xyXG4gICAgdGhpcy5hcnIgPSBBcnJheS5mcm9tKEFycmF5KHRoaXMuc2l6ZVkpLCAoKSA9PiBuZXcgQXJyYXkodGhpcy5zaXplWCkpO1xyXG4gIH1cclxuXHJcbiAgc2hvd0dyaWQgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBkcm9wQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNvbnRhaW5lci1ncmlkJyk7XHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMuc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgICBjb25zdCByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgcm93LmNsYXNzTGlzdC5hZGQoJ2Ryb3AtdGFyZ2V0LXJvdycpO1xyXG4gICAgICBkcm9wQ29udGFpbmVyLmFwcGVuZENoaWxkKHJvdyk7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgICAgY29uc3QgY2VsbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICAgIGNlbGwuY2xhc3NMaXN0LmFkZCgnZHJvcC10YXJnZXQnKTtcclxuICAgICAgICBjZWxsLmlkID0gYGNlbGwgJHtpfSAke2p9YDtcclxuICAgICAgICByb3cuYXBwZW5kQ2hpbGQoY2VsbCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9O1xyXG5cclxuICBsb2FkID0gKGRhdGEpID0+IHtcclxuICAgIGlmIChkYXRhKSB7XHJcbiAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgdGhpcy5zaXplWTsgaiArPSAxKSB7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnNpemVYOyBpICs9IDEpIHtcclxuICAgICAgICAgIHRoaXMuYXJyW2pdW2ldID0gZGF0YVtqXVtpXTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9O1xyXG5cclxuICBzZXQgPSAoaiwgaSwgdmFsdWUpID0+IHtcclxuICAgIGlmIChqID4gLTEgJiYgaSA+IC0xKSB7XHJcbiAgICAgIHRoaXMuYXJyW2pdW2ldID0gdmFsdWU7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBnZXRDb3VudCA9ICh2YWx1ZSkgPT4ge1xyXG4gICAgbGV0IGNvdW50ID0gMDtcclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgdGhpcy5zaXplWTsgaiArPSAxKSB7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuYXJyW2pdW2ldID09PSB2YWx1ZSkge1xyXG4gICAgICAgICAgY291bnQgKz0gMTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHJldHVybiBjb3VudDtcclxuICB9XHJcbn1cclxuIiwiY29uc3QgcG9wdWxhdGUgPSAocGxheWdyb3VuZCwgZHJhZ0l0ZW1zKSA9PiB7XHJcbiAgZm9yIChsZXQgaiA9IDA7IGogPCBwbGF5Z3JvdW5kLnNpemVZOyBqICs9IDEpIHtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGxheWdyb3VuZC5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgIGNvbnN0IHZhbHVlID0gcGxheWdyb3VuZC5hcnJbal1baV07XHJcbiAgICAgIGNvbnN0IGl0ZW0gPSBkcmFnSXRlbXMuaXRlbXMuZmluZCgoZSkgPT4gZS55ID09PSBqICYmIGUueCA9PT0gaSk7XHJcbiAgICAgIGlmICh2YWx1ZSA+IDApIHtcclxuICAgICAgICBpZiAoIWl0ZW0pIHtcclxuICAgICAgICAgIGNvbnN0IGlkID0gZHJhZ0l0ZW1zLmFkZChqLCBpLCB2YWx1ZSk7XHJcbiAgICAgICAgICBkcmFnSXRlbXMuc2hvdyhpZCwgaiwgaSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9IGVsc2UgaWYgKGl0ZW0pIHtcclxuICAgICAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgaiwgaSk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBwb3B1bGF0ZTsiLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yYWdlIHtcclxuICBjb25zdHJ1Y3RvcigpIHtcclxuICAgIHRoaXMuc3RvcmFnZUtleSA9ICdiaW9jZWxscyc7XHJcbiAgfVxyXG5cclxuICBzYXZlID0gKGRhdGEpID0+IHtcclxuICAgIGlmICh0eXBlb2YgZGF0YSAhPT0gJ3VuZGVmaW5lZCcpIHtcclxuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zdG9yYWdlS2V5LCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgbG9hZCA9ICgpID0+IHtcclxuICAgIGNvbnN0IGpzb24gPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSh0aGlzLnN0b3JhZ2VLZXkpO1xyXG4gICAgaWYgKHR5cGVvZiBqc29uID09PSAndW5kZWZpbmVkJykge1xyXG4gICAgICByZXR1cm4gbnVsbDtcclxuICAgIH1cclxuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKGpzb24pO1xyXG4gICAgcmV0dXJuIGRhdGE7XHJcbiAgfTtcclxuXHJcbiAgcmVtb3ZlID0gKCkgPT4ge1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0odGhpcy5zdG9yYWdlS2V5KTtcclxuICB9O1xyXG59XHJcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==