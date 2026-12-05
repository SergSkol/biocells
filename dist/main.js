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
___CSS_LOADER_EXPORT___.push([module.id, ":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --playground-size: 8;\r\n  --size-with-trays: 12;\r\n  --cell-size: clamp(16px, calc((100vw - 280px) / var(--size-with-trays)), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  font-size: 18px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n  cursor: pointer;\r\n}\r\n\r\n.popup-settings-save:disabled {\r\n  opacity: 0.55;\r\n  cursor: not-allowed;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n.settings-note,\r\n.settings-error {\r\n  grid-column: 1 / -1;\r\n  margin: 0;\r\n  font-size: 0.78rem;\r\n  line-height: 1.5;\r\n}\r\n\r\n.settings-note {\r\n  color: var(--text-muted);\r\n}\r\n\r\n.settings-error {\r\n  color: #b91c1c;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:disabled {\r\n  opacity: 0.65;\r\n  cursor: not-allowed;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: 74%;\r\n  height: 74%;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  :root {\r\n    --cell-size: min(42px, calc((100vw - 72px) / var(--playground-size)));\r\n  }\r\n\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n", "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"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","sourcesContent":[":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --playground-size: 8;\r\n  --size-with-trays: 12;\r\n  --cell-size: clamp(16px, calc((100vw - 280px) / var(--size-with-trays)), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  font-size: 18px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n  cursor: pointer;\r\n}\r\n\r\n.popup-settings-save:disabled {\r\n  opacity: 0.55;\r\n  cursor: not-allowed;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n.settings-note,\r\n.settings-error {\r\n  grid-column: 1 / -1;\r\n  margin: 0;\r\n  font-size: 0.78rem;\r\n  line-height: 1.5;\r\n}\r\n\r\n.settings-note {\r\n  color: var(--text-muted);\r\n}\r\n\r\n.settings-error {\r\n  color: #b91c1c;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:disabled {\r\n  opacity: 0.65;\r\n  cursor: not-allowed;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: 74%;\r\n  height: 74%;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  :root {\r\n    --cell-size: min(42px, calc((100vw - 72px) / var(--playground-size)));\r\n  }\r\n\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n"],"sourceRoot":""}]);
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







const storage = new _modules_storage_js__WEBPACK_IMPORTED_MODULE_3__["default"]();
const DEFAULT_PLAYGROUND_SIZE = 8;
let playgroundSize = storage.loadSize();
if (playgroundSize === null) {
  playgroundSize = DEFAULT_PLAYGROUND_SIZE;
}
let refreshIntervalId;
let stepCount = 0;
let gameStarted = storage.isGameStarted();

const syncBoardSizing = () => {
  document.documentElement.style.setProperty('--playground-size', String(playgroundSize));
  document.documentElement.style.setProperty('--size-with-trays', String(playgroundSize + 4));
};

syncBoardSizing();

const playground = new _modules_playground_js__WEBPACK_IMPORTED_MODULE_1__["default"](playgroundSize, playgroundSize);

const stepCountDOM = document.querySelector('#step-count');

const data = storage.load();
playground.load(data);
playground.showGrid();

const dragItems = new _modules_dragItems_js__WEBPACK_IMPORTED_MODULE_2__["default"]();

(0,_modules_populate_js__WEBPACK_IMPORTED_MODULE_4__["default"])(playground, dragItems);

const syncTeamCells = () => {
  [1, 2].forEach((value) => {
    let trayCount = dragItems.items.filter((item) => item.x === -1
      && item.y === -1 && item.value === value).length;
    const requiredTrayCount = Math.max(0, playgroundSize - playground.getCount(value));

    while (trayCount > requiredTrayCount) {
      dragItems.hide(value, -1, -1);
      trayCount -= 1;
    }

    while (trayCount < requiredTrayCount) {
      const id = dragItems.add(-1, -1, value);
      dragItems.show(id, -1, -1);
      trayCount += 1;
    }
  });
};

syncTeamCells();

const playgroundSizeInput = document.querySelector('#playgroundSize');
const playgroundSizeNote = document.querySelector('#playground-size-note');
const playgroundSizeError = document.querySelector('#playground-size-error');
const settingsSaveBtn = document.querySelector('.popup-settings-save');
const popupSettings = document.querySelector('.popup-settings');

const updateSettingsForm = () => {
  playgroundSizeInput.value = String(playgroundSize);
  playgroundSizeInput.disabled = gameStarted;
  settingsSaveBtn.disabled = gameStarted;
  playgroundSizeNote.textContent = gameStarted
    ? 'The game has started. Reset to choose a new board size.'
    : 'Choose a square board from 8 to 16 before starting the game.';
  playgroundSizeError.textContent = '';
};

const markGameStarted = () => {
  if (!gameStarted) {
    gameStarted = true;
    storage.markGameStarted();
    updateSettingsForm();
  }
};

updateSettingsForm();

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

const startBtn = document.querySelector('.start-btn');
const stopBtn = document.querySelector('.stop-btn');
const stopGame = () => {
  clearInterval(refreshIntervalId);
  refreshIntervalId = undefined;
  startBtn.classList.remove('activated');
};

const run = () => {
  const previousBoard = playground.arr.map((row) => row.slice());
  playground.arr = (0,_modules_logic_js__WEBPACK_IMPORTED_MODULE_5__["default"])(playground).slice();
  storage.save(playground.arr);

  (0,_modules_populate_js__WEBPACK_IMPORTED_MODULE_4__["default"])(playground, dragItems);

  stepCount += 1;
  stepCountDOM.innerHTML = `Generation : ${stepCount}`;

  const isStable = previousBoard.every((row, rowIndex) => row.every((cell, cellIndex) => (
    cell === playground.arr[rowIndex][cellIndex]
  )));
  if (isStable && refreshIntervalId !== undefined) {
    stopGame();
  }
};

document.addEventListener('dragstart', (event) => {
  if (event.target.classList.contains('drag')) {
    drag(event);
  }
});

const dropContainer = document.querySelector('.container-grid');
dropContainer.addEventListener('drop', drop);
dropContainer.addEventListener('dragover', allowDrop);

const stepBtn = document.querySelector('.step-btn');
stepBtn.addEventListener('click', () => {
  markGameStarted();
  run();
  window.location.reload();
});

startBtn.addEventListener('click', () => {
  if (refreshIntervalId !== undefined) {
    return;
  }

  markGameStarted();
  refreshIntervalId = setInterval(run, 500);
  startBtn.classList.add('activated');
});

stopBtn.addEventListener('click', stopGame);

const resetBtn = document.querySelector('.reset-btn');
resetBtn.addEventListener('click', () => {
  storage.remove();
  window.location.reload();
});

const settingsOpenBtn = document.querySelector('.header-settings-open');
settingsOpenBtn.addEventListener('click', (event) => {
  event.preventDefault();
  updateSettingsForm();
  popupSettings.classList.toggle('hide');
});

const settingsCloseBtn = document.querySelector('.popup-settings-close');
settingsCloseBtn.addEventListener('click', (event) => {
  event.preventDefault();
  popupSettings.classList.toggle('hide');
});

playgroundSizeInput.addEventListener('input', () => {
  playgroundSizeError.textContent = '';
});

settingsSaveBtn.addEventListener('click', () => {
  if (gameStarted) {
    return;
  }

  playgroundSizeInput.setCustomValidity('');
  if (!playgroundSizeInput.reportValidity()) {
    return;
  }

  const newSize = playgroundSizeInput.valueAsNumber;
  const teamCounts = [playground.getCount(1), playground.getCount(2)];
  const hasCellsOutsideNewSize = dragItems.items.some((item) => (
    item.x >= newSize || item.y >= newSize
  ));
  if (hasCellsOutsideNewSize || teamCounts.some((count) => count > newSize)) {
    playgroundSizeError.textContent = 'Reset the board before reducing it below the current cell positions.';
    return;
  }

  if (newSize !== playgroundSize) {
    playgroundSize = newSize;
    syncBoardSizing();
    playground.resize(playgroundSize);
    playground.showGrid();
    dragItems.items
      .filter((item) => item.x >= 0 && item.y >= 0)
      .forEach((item) => dragItems.show(item.id, item.y, item.x));
    syncTeamCells();
    storage.saveSize(playgroundSize);
    storage.save(playground.arr);
  }

  playgroundSizeError.textContent = '';
  popupSettings.classList.add('hide');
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
    this.arr = Array.from({ length: this.sizeY }, () => new Array(this.sizeX).fill(0));
  }

  showGrid = () => {
    const dropContainer = document.querySelector('.container-grid');
    dropContainer.replaceChildren();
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
    if (data === null) {
      return;
    }
    if (!Array.isArray(data)) {
      throw new TypeError('Saved playground data must be a 2D array.');
    }

    for (let j = 0; j < Math.min(this.sizeY, data.length); j += 1) {
      if (!Array.isArray(data[j])) {
        throw new TypeError(`Saved playground row ${j} must be an array.`);
      }
      for (let i = 0; i < Math.min(this.sizeX, data[j].length); i += 1) {
        this.arr[j][i] = data[j][i];
      }
    }
  };

  resize = (size) => {
    if (!Number.isInteger(size) || size < 8 || size > 16) {
      throw new RangeError(`Playground size must be an integer from 8 to 16. Received: ${size}`);
    }

    const resized = Array.from({ length: size }, () => new Array(size).fill(0));
    for (let j = 0; j < Math.min(size, this.sizeY); j += 1) {
      for (let i = 0; i < Math.min(size, this.sizeX); i += 1) {
        resized[j][i] = this.arr[j][i];
      }
    }

    this.sizeX = size;
    this.sizeY = size;
    this.arr = resized;
  };

  set = (j, i, value) => {
    if (j >= 0 && j < this.sizeY && i >= 0 && i < this.sizeX) {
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
    this.sizeStorageKey = 'biocells-size';
    this.startedStorageKey = 'biocells-started';
  }

  save = (data) => {
    if (typeof data !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
  };

  load = () => {
    const json = localStorage.getItem(this.storageKey);
    if (json === null) {
      return null;
    }
    const data = JSON.parse(json);
    return data;
  };

  loadSize = () => {
    const storedSize = localStorage.getItem(this.sizeStorageKey);
    if (storedSize === null) {
      return null;
    }

    const size = Number(storedSize);
    if (!Number.isInteger(size) || size < 8 || size > 16) {
      throw new Error(`Invalid saved playground size: ${storedSize}`);
    }
    return size;
  };

  saveSize = (size) => {
    localStorage.setItem(this.sizeStorageKey, String(size));
  };

  isGameStarted = () => localStorage.getItem(this.startedStorageKey) === 'true';

  markGameStarted = () => {
    localStorage.setItem(this.startedStorageKey, 'true');
  };

  remove = () => {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.startedStorageKey);
  };
}


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ var __webpack_exports__ = (__webpack_exec__("./src/index.js"));
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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T0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxPQUFPLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFlBQVksYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVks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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsdUJBQXVCLDhEQUFVO0FBQ2pDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0JBQXNCLDZEQUFTO0FBQy9CO0FBQ0EsZ0VBQVE7QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVLFFBQVE7QUFDbEIscUNBQXFDO0FBQ3JDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUIsNkRBQWM7QUFDakM7QUFDQTtBQUNBLEVBQUUsZ0VBQVE7QUFDVjtBQUNBO0FBQ0EsMkNBQTJDLFVBQVU7QUFDckQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FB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Y3NzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL3N0eWxlLmNzcz83MTYzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5qZWN0U3R5bGVzSW50b1N0eWxlVGFnLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvaW5kZXguanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvbW9kdWxlcy9kcmFnSXRlbXMuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvbW9kdWxlcy9sb2dpYy5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL3BsYXlncm91bmQuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvbW9kdWxlcy9wb3B1bGF0ZS5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL3N0b3JhZ2UuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18gZnJvbSBcIi4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fIGZyb20gXCIuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzXCI7XG52YXIgX19fQ1NTX0xPQURFUl9FWFBPUlRfX18gPSBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18oX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyk7XG4vLyBNb2R1bGVcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgXCI6cm9vdCB7XFxyXFxuICBjb2xvci1zY2hlbWU6IGxpZ2h0O1xcclxcblxcclxcbiAgLS1wYWdlLWJnOiAjZWVmMmZmO1xcclxcbiAgLS1zdXJmYWNlOiAjZmZmO1xcclxcbiAgLS1zdXJmYWNlLW11dGVkOiAjZjhmYWZjO1xcclxcbiAgLS10ZXh0OiAjMTcyMDMzO1xcclxcbiAgLS10ZXh0LW11dGVkOiAjNjQ3NDhiO1xcclxcbiAgLS1ib3JkZXI6ICNlMmU4ZjA7XFxyXFxuICAtLWFjY2VudDogIzRmNDZlNTtcXHJcXG4gIC0tdGVhbS1vbmU6ICMwNTk2Njk7XFxyXFxuICAtLXRlYW0tdHdvOiAjMjU2M2ViO1xcclxcbiAgLS1wbGF5Z3JvdW5kLXNpemU6IDg7XFxyXFxuICAtLXNpemUtd2l0aC10cmF5czogMTI7XFxyXFxuICAtLWNlbGwtc2l6ZTogY2xhbXAoMTZweCwgY2FsYygoMTAwdncgLSAyODBweCkgLyB2YXIoLS1zaXplLXdpdGgtdHJheXMpKSwgNDJweCk7XFxyXFxufVxcclxcblxcclxcbioge1xcclxcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSB7XFxyXFxuICBtaW4td2lkdGg6IDI4MHB4O1xcclxcbiAgbWluLWhlaWdodDogMTAwdmg7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBwYWRkaW5nOiBjbGFtcCgxNnB4LCA0dncsIDQ4cHgpO1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgZm9udC1mYW1pbHk6IEludGVyLCB1aS1zYW5zLXNlcmlmLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgXFxcIlNlZ29lIFVJXFxcIiwgc2Fucy1zZXJpZjtcXHJcXG4gIGJhY2tncm91bmQ6XFxyXFxuICAgIHJhZGlhbC1ncmFkaWVudChlbGxpcHNlIGF0IDEyJSAwJSwgcmdiKDE5OSAyMTAgMjU0IC8gNjUlKSwgdHJhbnNwYXJlbnQgNDIlKSxcXHJcXG4gICAgbGluZWFyLWdyYWRpZW50KDE0NWRlZywgI2Y4ZmFmYywgdmFyKC0tcGFnZS1iZykpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGlkZSB7XFxyXFxuICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XFxyXFxufVxcclxcblxcclxcbmJvZHkgPiAubWFpbiB7XFxyXFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XFxyXFxuICB3aWR0aDogbWluKDEwMCUsIDEwNDBweCk7XFxyXFxuICBtYXJnaW46IDAgYXV0bztcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCByZ2IoMjU1IDI1NSAyNTUgLyA4MCUpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMjhweDtcXHJcXG4gIGJhY2tncm91bmQ6IHJnYigyNTUgMjU1IDI1NSAvIDg4JSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDI0cHggNzBweCByZ2IoMzAgNDEgNTkgLyAxMiUpO1xcclxcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE2cHgpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xcclxcbiAgZ2FwOiAyMHB4O1xcclxcbiAgbWFyZ2luOiAwIDAgMjRweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1kZXNjciB7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IGNsYW1wKDJyZW0sIDV2dywgM3JlbSk7XFxyXFxuICBmb250LXdlaWdodDogODAwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjA2ZW07XFxyXFxuICBsaW5lLWhlaWdodDogMTtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBmbGV4OiAwIDAgNDZweDtcXHJcXG4gIHdpZHRoOiA0NnB4O1xcclxcbiAgaGVpZ2h0OiA0NnB4O1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxNXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDNweCA4cHggcmdiKDE1IDIzIDQyIC8gNSUpO1xcclxcbiAgZm9udC1zaXplOiAxOHB4O1xcclxcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xcclxcbiAgdHJhbnNpdGlvbjogY29sb3IgMTYwbXMgZWFzZSwgYm9yZGVyLWNvbG9yIDE2MG1zIGVhc2UsIHRyYW5zZm9ybSAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjYzdkMmZlO1xcclxcbiAgY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyB7XFxyXFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxyXFxuICB6LWluZGV4OiA1O1xcclxcbiAgdG9wOiA5OHB4O1xcclxcbiAgcmlnaHQ6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgd2lkdGg6IG1pbigzNDBweCwgY2FsYygxMDAlIC0gNDRweCkpO1xcclxcbiAgZ2FwOiAxNnB4O1xcclxcbiAgcGFkZGluZzogMjBweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDE4cHggNTBweCByZ2IoMTUgMjMgNDIgLyAxOCUpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MtY2xvc2UsXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWdyaWQ7XFxyXFxuICB3aWR0aDogMzhweDtcXHJcXG4gIGhlaWdodDogMzhweDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM4cHg7XFxyXFxuICBwYWRkaW5nOiAwO1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDE2cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSB7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZTpkaXNhYmxlZCB7XFxyXFxuICBvcGFjaXR5OiAwLjU1O1xcclxcbiAgY3Vyc29yOiBub3QtYWxsb3dlZDtcXHJcXG4gIHRyYW5zZm9ybTogbm9uZTtcXHJcXG4gIGJveC1zaGFkb3c6IG5vbmU7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyBbaGVhZGVyLXNldHRpbmdzLWlucHV0c10ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIGF1dG87XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgZ2FwOiAxMnB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLWlucHV0LWxhYmVsIHtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLW5vdGUsXFxyXFxuLnNldHRpbmdzLWVycm9yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IDAuNzhyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS41O1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3Mtbm90ZSB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1lcnJvciB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplIHtcXHJcXG4gIHdpZHRoOiAxMDAlO1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTJweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemU6ZGlzYWJsZWQge1xcclxcbiAgb3BhY2l0eTogMC42NTtcXHJcXG4gIGN1cnNvcjogbm90LWFsbG93ZWQ7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDI1JSk7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbltjb250YWluZXItc3RhdF0ge1xcclxcbiAgbWFyZ2luLWJvdHRvbTogMTRweDtcXHJcXG59XFxyXFxuXFxyXFxuI3N0ZXAtY291bnQge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XFxyXFxuICBtaW4taGVpZ2h0OiAzNHB4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIHBhZGRpbmc6IDAgMTNweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiA5OTlweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjg1cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG4gIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItYnRuIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBmbGV4LXdyYXA6IHdyYXA7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDEwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyOHB4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b24ge1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTdweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxM3B4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDJweCA1cHggcmdiKDE1IDIzIDQyIC8gNCUpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG4gIGZvbnQtc2l6ZTogMC44MnJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4wNDVlbTtcXHJcXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNjBtcyBlYXNlLCBib3gtc2hhZG93IDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmZvY3VzLXZpc2libGUsXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuOmZvY3VzLXZpc2libGUsXFxyXFxuLnBvcHVwLXNldHRpbmdzIGE6Zm9jdXMtdmlzaWJsZSB7XFxyXFxuICBvdXRsaW5lOiAzcHggc29saWQgcmdiKDk5IDEwMiAyNDEgLyA0NSUpO1xcclxcbiAgb3V0bGluZS1vZmZzZXQ6IDNweDtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmhvdmVyIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgN3B4IDE2cHggcmdiKDE1IDIzIDQyIC8gMTAlKTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmFjdGl2ZSB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XFxyXFxufVxcclxcblxcclxcbi5zdGVwLWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4ge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjMDU5NjY5O1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiAjMDU5NjY5O1xcclxcbn1cXHJcXG5cXHJcXG4uc3RhcnQtYnRuLmFjdGl2YXRlZCB7XFxyXFxuICBib3JkZXItY29sb3I6ICNlYTU4MGM7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWE1ODBjO1xcclxcbiAgYm94LXNoYWRvdzogMCAwIDAgNHB4IHJnYigyMzQgODggMTIgLyAxNSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uc3RvcC1idG46aG92ZXIge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjY2JkNWUxO1xcclxcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0biB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNmZWNhY2E7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLW1haW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogbWlubWF4KDAsIDFmcikgbWF4LWNvbnRlbnQgbWlubWF4KDAsIDFmcik7XFxyXFxuICBhbGlnbi1pdGVtczogc3RhcnQ7XFxyXFxuICBnYXA6IGNsYW1wKDEycHgsIDN2dywgMzJweCk7XFxyXFxuICBtYXJnaW4tYm90dG9tOiA0MHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIHZhcigtLWNlbGwtc2l6ZSkpO1xcclxcbiAgZ3JpZC1hdXRvLXJvd3M6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBhbGlnbi1jb250ZW50OiBzdGFydDtcXHJcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcclxcbiAgZ2FwOiA4cHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZzo6YmVmb3JlIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuN3JlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4xZW07XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMSB7XFxyXFxuICBncmlkLWNvbHVtbjogMTtcXHJcXG4gIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTE6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAxXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIHdpZHRoOiBtYXgtY29udGVudDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMXB4O1xcclxcbiAgYmFja2dyb3VuZDogI2ZmZjtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMTJweCAzMHB4IHJnYigxNSAyMyA0MiAvIDklKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyb3AtdGFyZ2V0LXJvdyB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgd2lkdGg6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBoZWlnaHQ6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQ6aG92ZXIge1xcclxcbiAgYmFja2dyb3VuZDogI2VlZjJmZjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAzO1xcclxcbiAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yOjpiZWZvcmUge1xcclxcbiAgY29udGVudDogXFxcIlRFQU0gMlxcXCI7XFxyXFxufVxcclxcblxcclxcbi5kcmFnIHtcXHJcXG4gIGRpc3BsYXk6IGJsb2NrO1xcclxcbiAgd2lkdGg6IDc0JTtcXHJcXG4gIGhlaWdodDogNzQlO1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIGJvcmRlcjogMDtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXHJcXG4gIGFuaW1hdGlvbjogYXBwZWFyIDE4MG1zIGVhc2Utb3V0O1xcclxcbiAgY3Vyc29yOiBncmFiO1xcclxcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTQwbXMgZWFzZSwgYm94LXNoYWRvdyAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpob3ZlciB7XFxyXFxuICB6LWluZGV4OiAxO1xcclxcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgNXB4IDEycHggcmdiKDE1IDIzIDQyIC8gMjIlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6YWN0aXZlIHtcXHJcXG4gIGN1cnNvcjogZ3JhYmJpbmc7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0xIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICMzNGQzOTksIHZhcigtLXRlYW0tb25lKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDQgMTIwIDg3IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTIge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzYwYTVmYSwgdmFyKC0tdGVhbS10d28pKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoMjkgNzggMjE2IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuQGtleWZyYW1lcyBhcHBlYXIge1xcclxcbiAgZnJvbSB7XFxyXFxuICAgIG9wYWNpdHk6IDAuNDtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgwLjgyKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIHRvIHtcXHJcXG4gICAgb3BhY2l0eTogMTtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxKTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciB7XFxyXFxuICBwYWRkaW5nLXRvcDogMjZweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIGgyIHtcXHJcXG4gIG1hcmdpbjogMCAwIDEwcHg7XFxyXFxuICBmb250LXNpemU6IDEuMDVyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgcCB7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbiAgcGFkZGluZzogMTZweCAxOHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNzU7XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAobWF4LXdpZHRoOiA2ODBweCkge1xcclxcbiAgOnJvb3Qge1xcclxcbiAgICAtLWNlbGwtc2l6ZTogbWluKDQycHgsIGNhbGMoKDEwMHZ3IC0gNzJweCkgLyB2YXIoLS1wbGF5Z3JvdW5kLXNpemUpKSk7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5IHtcXHJcXG4gICAgcGFkZGluZzogMTJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIGJvZHkgPiAubWFpbiB7XFxyXFxuICAgIHBhZGRpbmc6IDIycHggMTZweDtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogMjJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItbWFpbiB7XFxyXFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcXHJcXG4gICAgZ2FwOiAyNHB4IDEwcHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWdyaWQge1xcclxcbiAgICBncmlkLWNvbHVtbjogMSAvIC0xO1xcclxcbiAgICBncmlkLXJvdzogMTtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBjZW50ZXI7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWRyYWcudGVhbTEge1xcclxcbiAgICBncmlkLWNvbHVtbjogMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDI7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmZvb3RlciBwIHtcXHJcXG4gICAgcGFkZGluZzogMTRweDtcXHJcXG4gICAgZm9udC1zaXplOiAwLjg0cmVtO1xcclxcbiAgfVxcclxcbn1cXHJcXG5cXHJcXG5AbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246IHJlZHVjZSkge1xcclxcbiAgKixcXHJcXG4gICo6OmJlZm9yZSxcXHJcXG4gICo6OmFmdGVyIHtcXHJcXG4gICAgc2Nyb2xsLWJlaGF2aW9yOiBhdXRvICFpbXBvcnRhbnQ7XFxyXFxuICAgIGFuaW1hdGlvbi1kdXJhdGlvbjogMC4wMW1zICFpbXBvcnRhbnQ7XFxyXFxuICAgIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IDEgIWltcG9ydGFudDtcXHJcXG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4wMW1zICFpbXBvcnRhbnQ7XFxyXFxuICB9XFxyXFxufVxcclxcblwiLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3NyYy9zdHlsZS5jc3NcIl0sXCJuYW1lc1wiOltdLFwibWFwcGluZ3NcIjpcIkFBQUE7RUFDRSxtQkFBbUI7O0VBRW5CLGtCQUFrQjtFQUNsQixlQUFlO0VBQ2Ysd0JBQXdCO0VBQ3hCLGVBQWU7RUFDZixxQkFBcUI7RUFDckIsaUJBQWlCO0VBQ2pCLGlCQUFpQjtFQUNqQixtQkFBbUI7RUFDbkIsbUJBQW1CO0VBQ25CLG9CQUFvQjtFQUNwQixxQkFBcUI7RUFDckIsOEVBQThFO0FBQ2hGOztBQUVBO0VBQ0Usc0JBQXNCO0FBQ3hCOztBQUVBO0VBQ0UsZ0JBQWdCO0VBQ2hCLGlCQUFpQjtFQUNqQixTQUFTO0VBQ1QsK0JBQStCO0VBQy9CLGtCQUFrQjtFQUNsQix1R0FBdUc7RUFDdkc7O29EQUVrRDtBQUNwRDs7QUFFQTtFQUNFLHdCQUF3QjtBQUMxQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQix3QkFBd0I7RUFDeEIsY0FBYztFQUNkLCtCQUErQjtFQUMvQix3Q0FBd0M7RUFDeEMsbUJBQW1CO0VBQ25CLGtDQUFrQztFQUNsQywyQ0FBMkM7RUFDM0MsMkJBQTJCO0FBQzdCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQiw4QkFBOEI7RUFDOUIsU0FBUztFQUNULGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFNBQVM7RUFDVCxpQ0FBaUM7RUFDakMsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtFQUN2QixjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGNBQWM7RUFDZCxXQUFXO0VBQ1gsWUFBWTtFQUNaLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1QsK0JBQStCO0VBQy9CLG1CQUFtQjtFQUNuQix3QkFBd0I7RUFDeEIsMEJBQTBCO0VBQzFCLHdDQUF3QztFQUN4QyxlQUFlO0VBQ2YscUJBQXFCO0VBQ3JCLDJFQUEyRTtBQUM3RTs7QUFFQTtFQUNFLDJCQUEyQjtFQUMzQixxQkFBcUI7RUFDckIsb0JBQW9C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QUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLCtCQUErQjtFQUMvQixtQkFBbUI7RUFDbkIsd0JBQXdCO0VBQ3hCLGdDQUFnQztFQUNoQyxpQkFBaUI7RUFDakIsaUJBQWlCO0FBQ25COztBQUVBO0VBQ0U7SUFDRSxxRUFBcUU7RUFDdkU7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxrQkFBa0I7SUFDbEIsbUJBQW1CO0VBQ3JCOztFQUVBO0lBQ0UsZ0RBQWdEO0lBQ2hELGNBQWM7RUFDaEI7O0VBRUE7SUFDRSxtQkFBbUI7SUFDbkIsV0FBVztJQUNYLG9CQUFvQjtFQUN0Qjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxXQUFXO0lBQ1gsaUJBQWlCO0VBQ25COztFQUVBO0lBQ0UsY0FBYztJQUNkLFdBQVc7SUFDWCxtQkFBbUI7RUFDckI7O0VBRUE7SUFDRSxhQUFhO0lBQ2Isa0JBQWtCO0VBQ3BCO0FBQ0Y7O0FBRUE7RUFDRTs7O0lBR0UsZ0NBQWdDO0lBQ2hDLHFDQUFxQztJQUNyQyx1Q0FBdUM7SUFDdkMsc0NBQXNDO0VBQ3hDO0FBQ0ZcIixcInNvdXJjZXNDb250ZW50XCI6W1wiOnJvb3Qge1xcclxcbiAgY29sb3Itc2NoZW1lOiBsaWdodDtcXHJcXG5cXHJcXG4gIC0tcGFnZS1iZzogI2VlZjJmZjtcXHJcXG4gIC0tc3VyZmFjZTogI2ZmZjtcXHJcXG4gIC0tc3VyZmFjZS1tdXRlZDogI2Y4ZmFmYztcXHJcXG4gIC0tdGV4dDogIzE3MjAzMztcXHJcXG4gIC0tdGV4dC1tdXRlZDogIzY0NzQ4YjtcXHJcXG4gIC0tYm9yZGVyOiAjZTJlOGYwO1xcclxcbiAgLS1hY2NlbnQ6ICM0ZjQ2ZTU7XFxyXFxuICAtLXRlYW0tb25lOiAjMDU5NjY5O1xcclxcbiAgLS10ZWFtLXR3bzogIzI1NjNlYjtcXHJcXG4gIC0tcGxheWdyb3VuZC1zaXplOiA4O1xcclxcbiAgLS1zaXplLXdpdGgtdHJheXM6IDEyO1xcclxcbiAgLS1jZWxsLXNpemU6IGNsYW1wKDE2cHgsIGNhbGMoKDEwMHZ3IC0gMjgwcHgpIC8gdmFyKC0tc2l6ZS13aXRoLXRyYXlzKSksIDQycHgpO1xcclxcbn1cXHJcXG5cXHJcXG4qIHtcXHJcXG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XFxyXFxufVxcclxcblxcclxcbmJvZHkge1xcclxcbiAgbWluLXdpZHRoOiAyODBweDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDEwMHZoO1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMTZweCwgNHZ3LCA0OHB4KTtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGZvbnQtZmFtaWx5OiBJbnRlciwgdWktc2Fucy1zZXJpZiwgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsIFxcXCJTZWdvZSBVSVxcXCIsIHNhbnMtc2VyaWY7XFxyXFxuICBiYWNrZ3JvdW5kOlxcclxcbiAgICByYWRpYWwtZ3JhZGllbnQoZWxsaXBzZSBhdCAxMiUgMCUsIHJnYigxOTkgMjEwIDI1NCAvIDY1JSksIHRyYW5zcGFyZW50IDQyJSksXFxyXFxuICAgIGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICNmOGZhZmMsIHZhcigtLXBhZ2UtYmcpKTtcXHJcXG59XFxyXFxuXFxyXFxuLmhpZGUge1xcclxcbiAgZGlzcGxheTogbm9uZSAhaW1wb3J0YW50O1xcclxcbn1cXHJcXG5cXHJcXG5ib2R5ID4gLm1haW4ge1xcclxcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xcclxcbiAgd2lkdGg6IG1pbigxMDAlLCAxMDQwcHgpO1xcclxcbiAgbWFyZ2luOiAwIGF1dG87XFxyXFxuICBwYWRkaW5nOiBjbGFtcCgyMnB4LCA1dncsIDQ4cHgpO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiKDI1NSAyNTUgMjU1IC8gODAlKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDI4cHg7XFxyXFxuICBiYWNrZ3JvdW5kOiByZ2IoMjU1IDI1NSAyNTUgLyA4OCUpO1xcclxcbiAgYm94LXNoYWRvdzogMCAyNHB4IDcwcHggcmdiKDMwIDQxIDU5IC8gMTIlKTtcXHJcXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxNnB4KTtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlciB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcXHJcXG4gIGdhcDogMjBweDtcXHJcXG4gIG1hcmdpbjogMCAwIDI0cHg7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItZGVzY3Ige1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgZm9udC1zaXplOiBjbGFtcCgycmVtLCA1dncsIDNyZW0pO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAtMC4wNmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDE7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3BlbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIDQ2cHg7XFxyXFxuICB3aWR0aDogNDZweDtcXHJcXG4gIGhlaWdodDogNDZweDtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTVweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xcclxcbiAgYm94LXNoYWRvdzogMCAzcHggOHB4IHJnYigxNSAyMyA0MiAvIDUlKTtcXHJcXG4gIGZvbnQtc2l6ZTogMThweDtcXHJcXG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IGNvbG9yIDE2MG1zIGVhc2UsIGJvcmRlci1jb2xvciAxNjBtcyBlYXNlLCB0cmFuc2Zvcm0gMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuOmhvdmVyIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2M3ZDJmZTtcXHJcXG4gIGNvbG9yOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mge1xcclxcbiAgcG9zaXRpb246IGFic29sdXRlO1xcclxcbiAgei1pbmRleDogNTtcXHJcXG4gIHRvcDogOThweDtcXHJcXG4gIHJpZ2h0OiBjbGFtcCgyMnB4LCA1dncsIDQ4cHgpO1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIHdpZHRoOiBtaW4oMzQwcHgsIGNhbGMoMTAwJSAtIDQ0cHgpKTtcXHJcXG4gIGdhcDogMTZweDtcXHJcXG4gIHBhZGRpbmc6IDIwcHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMjBweDtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xcclxcbiAgYm94LXNoYWRvdzogMCAxOHB4IDUwcHggcmdiKDE1IDIzIDQyIC8gMTglKTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLWNsb3NlLFxcclxcbi5wb3B1cC1zZXR0aW5ncy1zYXZlIHtcXHJcXG4gIGRpc3BsYXk6IGlubGluZS1ncmlkO1xcclxcbiAgd2lkdGg6IDM4cHg7XFxyXFxuICBoZWlnaHQ6IDM4cHg7XFxyXFxuICBtaW4taGVpZ2h0OiAzOHB4O1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAxNnB4O1xcclxcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xcclxcbiAgdHJhbnNpdGlvbjogY29sb3IgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MtY2xvc2Uge1xcclxcbiAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1zYXZlIHtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGN1cnNvcjogcG9pbnRlcjtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmU6ZGlzYWJsZWQge1xcclxcbiAgb3BhY2l0eTogMC41NTtcXHJcXG4gIGN1cnNvcjogbm90LWFsbG93ZWQ7XFxyXFxuICB0cmFuc2Zvcm06IG5vbmU7XFxyXFxuICBib3gtc2hhZG93OiBub25lO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MgW2hlYWRlci1zZXR0aW5ncy1pbnB1dHNdIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciBhdXRvO1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTJweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1pbnB1dC1sYWJlbCB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LXNpemU6IDAuOXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA2NTA7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1ub3RlLFxcclxcbi5zZXR0aW5ncy1lcnJvciB7XFxyXFxuICBncmlkLWNvbHVtbjogMSAvIC0xO1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgZm9udC1zaXplOiAwLjc4cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNTtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLW5vdGUge1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3MtZXJyb3Ige1xcclxcbiAgY29sb3I6ICNiOTFjMWM7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZSB7XFxyXFxuICB3aWR0aDogMTAwJTtcXHJcXG4gIG1pbi1oZWlnaHQ6IDQycHg7XFxyXFxuICBwYWRkaW5nOiAwIDEycHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplOmRpc2FibGVkIHtcXHJcXG4gIG9wYWNpdHk6IDAuNjU7XFxyXFxuICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemU6Zm9jdXMtdmlzaWJsZSB7XFxyXFxuICBvdXRsaW5lOiAzcHggc29saWQgcmdiKDk5IDEwMiAyNDEgLyAyNSUpO1xcclxcbiAgYm9yZGVyLWNvbG9yOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG5bY29udGFpbmVyLXN0YXRdIHtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDE0cHg7XFxyXFxufVxcclxcblxcclxcbiNzdGVwLWNvdW50IHtcXHJcXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xcclxcbiAgbWluLWhlaWdodDogMzRweDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBwYWRkaW5nOiAwIDEzcHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC44NXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA2NTA7XFxyXFxuICBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWJ0biB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgZmxleC13cmFwOiB3cmFwO1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcclxcbiAgZ2FwOiAxMHB4O1xcclxcbiAgbWFyZ2luOiAwIDAgMjhweDtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uIHtcXHJcXG4gIG1pbi1oZWlnaHQ6IDQycHg7XFxyXFxuICBwYWRkaW5nOiAwIDE3cHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTNweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xcclxcbiAgYm94LXNoYWRvdzogMCAycHggNXB4IHJnYigxNSAyMyA0MiAvIDQlKTtcXHJcXG4gIGN1cnNvcjogcG9pbnRlcjtcXHJcXG4gIGZvbnQ6IGluaGVyaXQ7XFxyXFxuICBmb250LXNpemU6IDAuODJyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMDQ1ZW07XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTYwbXMgZWFzZSwgYm94LXNoYWRvdyAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbjpmb2N1cy12aXNpYmxlLFxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3Blbjpmb2N1cy12aXNpYmxlLFxcclxcbi5wb3B1cC1zZXR0aW5ncyBhOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gNDUlKTtcXHJcXG4gIG91dGxpbmUtb2Zmc2V0OiAzcHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbjpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3gtc2hhZG93OiAwIDdweCAxNnB4IHJnYigxNSAyMyA0MiAvIDEwJSk7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbjphY3RpdmUge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xcclxcbn1cXHJcXG5cXHJcXG4uc3RlcC1idG4ge1xcclxcbiAgYm9yZGVyLWNvbG9yOiB2YXIoLS1hY2NlbnQpO1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG4uc3RhcnQtYnRuIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogIzA1OTY2OTtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogIzA1OTY2OTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0YXJ0LWJ0bi5hY3RpdmF0ZWQge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjZWE1ODBjO1xcclxcbiAgYmFja2dyb3VuZDogI2VhNTgwYztcXHJcXG4gIGJveC1zaGFkb3c6IDAgMCAwIDRweCByZ2IoMjM0IDg4IDEyIC8gMTUlKTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0b3AtYnRuOmhvdmVyIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2NiZDVlMTtcXHJcXG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XFxyXFxufVxcclxcblxcclxcbi5yZXNldC1idG4ge1xcclxcbiAgY29sb3I6ICNiOTFjMWM7XFxyXFxufVxcclxcblxcclxcbi5yZXNldC1idG46aG92ZXIge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjZmVjYWNhO1xcclxcbiAgYmFja2dyb3VuZDogI2ZlZjJmMjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1tYWluIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IG1pbm1heCgwLCAxZnIpIG1heC1jb250ZW50IG1pbm1heCgwLCAxZnIpO1xcclxcbiAgYWxpZ24taXRlbXM6IHN0YXJ0O1xcclxcbiAgZ2FwOiBjbGFtcCgxMnB4LCAzdncsIDMycHgpO1xcclxcbiAgbWFyZ2luLWJvdHRvbTogNDBweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgyLCB2YXIoLS1jZWxsLXNpemUpKTtcXHJcXG4gIGdyaWQtYXV0by1yb3dzOiB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgYWxpZ24tY29udGVudDogc3RhcnQ7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gIGdhcDogOHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWc6OmJlZm9yZSB7XFxyXFxuICBncmlkLWNvbHVtbjogMSAvIC0xO1xcclxcbiAgbWFyZ2luLWJvdHRvbTogMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjdyZW07XFxyXFxuICBmb250LXdlaWdodDogODAwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMWVtO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTEge1xcclxcbiAgZ3JpZC1jb2x1bW46IDE7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0xOjpiZWZvcmUge1xcclxcbiAgY29udGVudDogXFxcIlRFQU0gMVxcXCI7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZ3JpZCB7XFxyXFxuICBncmlkLWNvbHVtbjogMjtcXHJcXG4gIG92ZXJmbG93OiBoaWRkZW47XFxyXFxuICB3aWR0aDogbWF4LWNvbnRlbnQ7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCAjY2JkNWUxO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTFweDtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZmY7XFxyXFxuICBib3gtc2hhZG93OiAwIDEycHggMzBweCByZ2IoMTUgMjMgNDIgLyA5JSk7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldC1yb3cge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG59XFxyXFxuXFxyXFxuLmRyb3AtdGFyZ2V0IHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBmbGV4OiAwIDAgdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIHdpZHRoOiB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgaGVpZ2h0OiB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIG92ZXJmbG93OiBoaWRkZW47XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xcclxcbiAgYmFja2dyb3VuZDogI2ZmZjtcXHJcXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgMTQwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyb3AtdGFyZ2V0OmhvdmVyIHtcXHJcXG4gIGJhY2tncm91bmQ6ICNlZWYyZmY7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMiB7XFxyXFxuICBncmlkLWNvbHVtbjogMztcXHJcXG4gIGp1c3RpZnktc2VsZjogc3RhcnQ7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMjo6YmVmb3JlIHtcXHJcXG4gIGNvbnRlbnQ6IFxcXCJURUFNIDJcXFwiO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZyB7XFxyXFxuICBkaXNwbGF5OiBibG9jaztcXHJcXG4gIHdpZHRoOiA3NCU7XFxyXFxuICBoZWlnaHQ6IDc0JTtcXHJcXG4gIHBhZGRpbmc6IDA7XFxyXFxuICBib3JkZXI6IDA7XFxyXFxuICBib3JkZXItcmFkaXVzOiA3cHg7XFxyXFxuICBhbmltYXRpb246IGFwcGVhciAxODBtcyBlYXNlLW91dDtcXHJcXG4gIGN1cnNvcjogZ3JhYjtcXHJcXG4gIHVzZXItc2VsZWN0OiBub25lO1xcclxcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE0MG1zIGVhc2UsIGJveC1zaGFkb3cgMTQwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6Zm9jdXMtdmlzaWJsZSB7XFxyXFxuICBvdXRsaW5lOiAzcHggc29saWQgcmdiKDk5IDEwMiAyNDEgLyA0NSUpO1xcclxcbiAgb3V0bGluZS1vZmZzZXQ6IDNweDtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6aG92ZXIge1xcclxcbiAgei1pbmRleDogMTtcXHJcXG4gIHRyYW5zZm9ybTogc2NhbGUoMS4wOCk7XFxyXFxuICBib3gtc2hhZG93OiAwIDVweCAxMnB4IHJnYigxNSAyMyA0MiAvIDIyJSk7XFxyXFxufVxcclxcblxcclxcbi5kcmFnOmFjdGl2ZSB7XFxyXFxuICBjdXJzb3I6IGdyYWJiaW5nO1xcclxcbn1cXHJcXG5cXHJcXG4uY29sb3JUZWFtMSB7XFxyXFxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjMzRkMzk5LCB2YXIoLS10ZWFtLW9uZSkpO1xcclxcbiAgYm94LXNoYWRvdzogaW5zZXQgMCAwIDAgMXB4IHJnYig0IDEyMCA4NyAvIDIwJSk7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0yIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICM2MGE1ZmEsIHZhcigtLXRlYW0tdHdvKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDI5IDc4IDIxNiAvIDIwJSk7XFxyXFxufVxcclxcblxcclxcbkBrZXlmcmFtZXMgYXBwZWFyIHtcXHJcXG4gIGZyb20ge1xcclxcbiAgICBvcGFjaXR5OiAwLjQ7XFxyXFxuICAgIHRyYW5zZm9ybTogc2NhbGUoMC44Mik7XFxyXFxuICB9XFxyXFxuXFxyXFxuICB0byB7XFxyXFxuICAgIG9wYWNpdHk6IDE7XFxyXFxuICAgIHRyYW5zZm9ybTogc2NhbGUoMSk7XFxyXFxuICB9XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIge1xcclxcbiAgcGFkZGluZy10b3A6IDI2cHg7XFxyXFxuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciBoMiB7XFxyXFxuICBtYXJnaW46IDAgMCAxMHB4O1xcclxcbiAgZm9udC1zaXplOiAxLjA1cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAtMC4wMmVtO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIHAge1xcclxcbiAgbWFyZ2luOiAwIDAgMjRweDtcXHJcXG4gIHBhZGRpbmc6IDE2cHggMThweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxNnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuOXJlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxLjc1O1xcclxcbn1cXHJcXG5cXHJcXG5AbWVkaWEgKG1heC13aWR0aDogNjgwcHgpIHtcXHJcXG4gIDpyb290IHtcXHJcXG4gICAgLS1jZWxsLXNpemU6IG1pbig0MnB4LCBjYWxjKCgxMDB2dyAtIDcycHgpIC8gdmFyKC0tcGxheWdyb3VuZC1zaXplKSkpO1xcclxcbiAgfVxcclxcblxcclxcbiAgYm9keSB7XFxyXFxuICAgIHBhZGRpbmc6IDEycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5ID4gLm1haW4ge1xcclxcbiAgICBwYWRkaW5nOiAyMnB4IDE2cHg7XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDIycHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLW1haW4ge1xcclxcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgyLCBtaW5tYXgoMCwgMWZyKSk7XFxyXFxuICAgIGdhcDogMjRweCAxMHB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDE7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogY2VudGVyO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDE7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZHJhZy50ZWFtMiB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgICBncmlkLXJvdzogMjtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5mb290ZXIgcCB7XFxyXFxuICAgIHBhZGRpbmc6IDE0cHg7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC44NHJlbTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOiByZWR1Y2UpIHtcXHJcXG4gICosXFxyXFxuICAqOjpiZWZvcmUsXFxyXFxuICAqOjphZnRlciB7XFxyXFxuICAgIHNjcm9sbC1iZWhhdmlvcjogYXV0byAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiAxICFpbXBvcnRhbnQ7XFxyXFxuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgfVxcclxcbn1cXHJcXG5cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qXG4gIE1JVCBMaWNlbnNlIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5vcmcvbGljZW5zZXMvbWl0LWxpY2Vuc2UucGhwXG4gIEF1dGhvciBUb2JpYXMgS29wcGVycyBAc29rcmFcbiovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKSB7XG4gIHZhciBsaXN0ID0gW107XG5cbiAgLy8gcmV0dXJuIHRoZSBsaXN0IG9mIG1vZHVsZXMgYXMgY3NzIHN0cmluZ1xuICBsaXN0LnRvU3RyaW5nID0gZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICB2YXIgY29udGVudCA9IFwiXCI7XG4gICAgICB2YXIgbmVlZExheWVyID0gdHlwZW9mIGl0ZW1bNV0gIT09IFwidW5kZWZpbmVkXCI7XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBjb250ZW50ICs9IGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcoaXRlbSk7XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb250ZW50O1xuICAgIH0pLmpvaW4oXCJcIik7XG4gIH07XG5cbiAgLy8gaW1wb3J0IGEgbGlzdCBvZiBtb2R1bGVzIGludG8gdGhlIGxpc3RcbiAgbGlzdC5pID0gZnVuY3Rpb24gaShtb2R1bGVzLCBtZWRpYSwgZGVkdXBlLCBzdXBwb3J0cywgbGF5ZXIpIHtcbiAgICBpZiAodHlwZW9mIG1vZHVsZXMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIG1vZHVsZXMgPSBbW251bGwsIG1vZHVsZXMsIHVuZGVmaW5lZF1dO1xuICAgIH1cbiAgICB2YXIgYWxyZWFkeUltcG9ydGVkTW9kdWxlcyA9IHt9O1xuICAgIGlmIChkZWR1cGUpIHtcbiAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgdGhpcy5sZW5ndGg7IGsrKykge1xuICAgICAgICB2YXIgaWQgPSB0aGlzW2tdWzBdO1xuICAgICAgICBpZiAoaWQgIT0gbnVsbCkge1xuICAgICAgICAgIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaWRdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKHZhciBfayA9IDA7IF9rIDwgbW9kdWxlcy5sZW5ndGg7IF9rKyspIHtcbiAgICAgIHZhciBpdGVtID0gW10uY29uY2F0KG1vZHVsZXNbX2tdKTtcbiAgICAgIGlmIChkZWR1cGUgJiYgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpdGVtWzBdXSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgbGF5ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtWzVdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAobWVkaWEpIHtcbiAgICAgICAgaWYgKCFpdGVtWzJdKSB7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN1cHBvcnRzKSB7XG4gICAgICAgIGlmICghaXRlbVs0XSkge1xuICAgICAgICAgIGl0ZW1bNF0gPSBcIlwiLmNvbmNhdChzdXBwb3J0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzRdID0gc3VwcG9ydHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGxpc3QucHVzaChpdGVtKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiBsaXN0O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlbSkge1xuICB2YXIgY29udGVudCA9IGl0ZW1bMV07XG4gIHZhciBjc3NNYXBwaW5nID0gaXRlbVszXTtcbiAgaWYgKCFjc3NNYXBwaW5nKSB7XG4gICAgcmV0dXJuIGNvbnRlbnQ7XG4gIH1cbiAgaWYgKHR5cGVvZiBidG9hID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB2YXIgYmFzZTY0ID0gYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoY3NzTWFwcGluZykpKSk7XG4gICAgdmFyIGRhdGEgPSBcInNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2NoYXJzZXQ9dXRmLTg7YmFzZTY0LFwiLmNvbmNhdChiYXNlNjQpO1xuICAgIHZhciBzb3VyY2VNYXBwaW5nID0gXCIvKiMgXCIuY29uY2F0KGRhdGEsIFwiICovXCIpO1xuICAgIHZhciBzb3VyY2VVUkxzID0gY3NzTWFwcGluZy5zb3VyY2VzLm1hcChmdW5jdGlvbiAoc291cmNlKSB7XG4gICAgICByZXR1cm4gXCIvKiMgc291cmNlVVJMPVwiLmNvbmNhdChjc3NNYXBwaW5nLnNvdXJjZVJvb3QgfHwgXCJcIikuY29uY2F0KHNvdXJjZSwgXCIgKi9cIik7XG4gICAgfSk7XG4gICAgcmV0dXJuIFtjb250ZW50XS5jb25jYXQoc291cmNlVVJMcykuY29uY2F0KFtzb3VyY2VNYXBwaW5nXSkuam9pbihcIlxcblwiKTtcbiAgfVxuICByZXR1cm4gW2NvbnRlbnRdLmpvaW4oXCJcXG5cIik7XG59OyIsIlxuICAgICAgaW1wb3J0IEFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qc1wiO1xuICAgICAgaW1wb3J0IGRvbUFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0Rm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzXCI7XG4gICAgICBpbXBvcnQgc2V0QXR0cmlidXRlcyBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydFN0eWxlRWxlbWVudCBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qc1wiO1xuICAgICAgaW1wb3J0IHN0eWxlVGFnVHJhbnNmb3JtRm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qc1wiO1xuICAgICAgaW1wb3J0IGNvbnRlbnQsICogYXMgbmFtZWRFeHBvcnQgZnJvbSBcIiEhLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9zdHlsZS5jc3NcIjtcbiAgICAgIFxuICAgICAgXG5cbnZhciBvcHRpb25zID0ge307XG5cbm9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0gPSBzdHlsZVRhZ1RyYW5zZm9ybUZuO1xub3B0aW9ucy5zZXRBdHRyaWJ1dGVzID0gc2V0QXR0cmlidXRlcztcblxuICAgICAgb3B0aW9ucy5pbnNlcnQgPSBpbnNlcnRGbi5iaW5kKG51bGwsIFwiaGVhZFwiKTtcbiAgICBcbm9wdGlvbnMuZG9tQVBJID0gZG9tQVBJO1xub3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7XG5cbnZhciB1cGRhdGUgPSBBUEkoY29udGVudCwgb3B0aW9ucyk7XG5cblxuXG5leHBvcnQgKiBmcm9tIFwiISEuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3N0eWxlLmNzc1wiO1xuICAgICAgIGV4cG9ydCBkZWZhdWx0IGNvbnRlbnQgJiYgY29udGVudC5sb2NhbHMgPyBjb250ZW50LmxvY2FscyA6IHVuZGVmaW5lZDtcbiIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgc3R5bGVzSW5ET00gPSBbXTtcblxuZnVuY3Rpb24gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcikge1xuICB2YXIgcmVzdWx0ID0gLTE7XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHlsZXNJbkRPTS5sZW5ndGg7IGkrKykge1xuICAgIGlmIChzdHlsZXNJbkRPTVtpXS5pZGVudGlmaWVyID09PSBpZGVudGlmaWVyKSB7XG4gICAgICByZXN1bHQgPSBpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuZnVuY3Rpb24gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpIHtcbiAgdmFyIGlkQ291bnRNYXAgPSB7fTtcbiAgdmFyIGlkZW50aWZpZXJzID0gW107XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGl0ZW0gPSBsaXN0W2ldO1xuICAgIHZhciBpZCA9IG9wdGlvbnMuYmFzZSA/IGl0ZW1bMF0gKyBvcHRpb25zLmJhc2UgOiBpdGVtWzBdO1xuICAgIHZhciBjb3VudCA9IGlkQ291bnRNYXBbaWRdIHx8IDA7XG4gICAgdmFyIGlkZW50aWZpZXIgPSBcIlwiLmNvbmNhdChpZCwgXCIgXCIpLmNvbmNhdChjb3VudCk7XG4gICAgaWRDb3VudE1hcFtpZF0gPSBjb3VudCArIDE7XG4gICAgdmFyIGluZGV4QnlJZGVudGlmaWVyID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgdmFyIG9iaiA9IHtcbiAgICAgIGNzczogaXRlbVsxXSxcbiAgICAgIG1lZGlhOiBpdGVtWzJdLFxuICAgICAgc291cmNlTWFwOiBpdGVtWzNdLFxuICAgICAgc3VwcG9ydHM6IGl0ZW1bNF0sXG4gICAgICBsYXllcjogaXRlbVs1XVxuICAgIH07XG5cbiAgICBpZiAoaW5kZXhCeUlkZW50aWZpZXIgIT09IC0xKSB7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0ucmVmZXJlbmNlcysrO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnVwZGF0ZXIob2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmFyIHVwZGF0ZXIgPSBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKTtcbiAgICAgIG9wdGlvbnMuYnlJbmRleCA9IGk7XG4gICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoaSwgMCwge1xuICAgICAgICBpZGVudGlmaWVyOiBpZGVudGlmaWVyLFxuICAgICAgICB1cGRhdGVyOiB1cGRhdGVyLFxuICAgICAgICByZWZlcmVuY2VzOiAxXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZGVudGlmaWVycy5wdXNoKGlkZW50aWZpZXIpO1xuICB9XG5cbiAgcmV0dXJuIGlkZW50aWZpZXJzO1xufVxuXG5mdW5jdGlvbiBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKSB7XG4gIHZhciBhcGkgPSBvcHRpb25zLmRvbUFQSShvcHRpb25zKTtcbiAgYXBpLnVwZGF0ZShvYmopO1xuXG4gIHZhciB1cGRhdGVyID0gZnVuY3Rpb24gdXBkYXRlcihuZXdPYmopIHtcbiAgICBpZiAobmV3T2JqKSB7XG4gICAgICBpZiAobmV3T2JqLmNzcyA9PT0gb2JqLmNzcyAmJiBuZXdPYmoubWVkaWEgPT09IG9iai5tZWRpYSAmJiBuZXdPYmouc291cmNlTWFwID09PSBvYmouc291cmNlTWFwICYmIG5ld09iai5zdXBwb3J0cyA9PT0gb2JqLnN1cHBvcnRzICYmIG5ld09iai5sYXllciA9PT0gb2JqLmxheWVyKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgYXBpLnVwZGF0ZShvYmogPSBuZXdPYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICBhcGkucmVtb3ZlKCk7XG4gICAgfVxuICB9O1xuXG4gIHJldHVybiB1cGRhdGVyO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChsaXN0LCBvcHRpb25zKSB7XG4gIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICBsaXN0ID0gbGlzdCB8fCBbXTtcbiAgdmFyIGxhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKTtcbiAgcmV0dXJuIGZ1bmN0aW9uIHVwZGF0ZShuZXdMaXN0KSB7XG4gICAgbmV3TGlzdCA9IG5ld0xpc3QgfHwgW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgdmFyIGlkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbaV07XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4XS5yZWZlcmVuY2VzLS07XG4gICAgfVxuXG4gICAgdmFyIG5ld0xhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShuZXdMaXN0LCBvcHRpb25zKTtcblxuICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICB2YXIgX2lkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbX2ldO1xuXG4gICAgICB2YXIgX2luZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoX2lkZW50aWZpZXIpO1xuXG4gICAgICBpZiAoc3R5bGVzSW5ET01bX2luZGV4XS5yZWZlcmVuY2VzID09PSAwKSB7XG4gICAgICAgIHN0eWxlc0luRE9NW19pbmRleF0udXBkYXRlcigpO1xuXG4gICAgICAgIHN0eWxlc0luRE9NLnNwbGljZShfaW5kZXgsIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGxhc3RJZGVudGlmaWVycyA9IG5ld0xhc3RJZGVudGlmaWVycztcbiAgfTtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBtZW1vID0ge307XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cblxuZnVuY3Rpb24gZ2V0VGFyZ2V0KHRhcmdldCkge1xuICBpZiAodHlwZW9mIG1lbW9bdGFyZ2V0XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHZhciBzdHlsZVRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGFyZ2V0KTsgLy8gU3BlY2lhbCBjYXNlIHRvIHJldHVybiBoZWFkIG9mIGlmcmFtZSBpbnN0ZWFkIG9mIGlmcmFtZSBpdHNlbGZcblxuICAgIGlmICh3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQgJiYgc3R5bGVUYXJnZXQgaW5zdGFuY2VvZiB3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIFRoaXMgd2lsbCB0aHJvdyBhbiBleGNlcHRpb24gaWYgYWNjZXNzIHRvIGlmcmFtZSBpcyBibG9ja2VkXG4gICAgICAgIC8vIGR1ZSB0byBjcm9zcy1vcmlnaW4gcmVzdHJpY3Rpb25zXG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gc3R5bGVUYXJnZXQuY29udGVudERvY3VtZW50LmhlYWQ7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIC8vIGlzdGFuYnVsIGlnbm9yZSBuZXh0XG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBtZW1vW3RhcmdldF0gPSBzdHlsZVRhcmdldDtcbiAgfVxuXG4gIHJldHVybiBtZW1vW3RhcmdldF07XG59XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cblxuXG5mdW5jdGlvbiBpbnNlcnRCeVNlbGVjdG9yKGluc2VydCwgc3R5bGUpIHtcbiAgdmFyIHRhcmdldCA9IGdldFRhcmdldChpbnNlcnQpO1xuXG4gIGlmICghdGFyZ2V0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGRuJ3QgZmluZCBhIHN0eWxlIHRhcmdldC4gVGhpcyBwcm9iYWJseSBtZWFucyB0aGF0IHRoZSB2YWx1ZSBmb3IgdGhlICdpbnNlcnQnIHBhcmFtZXRlciBpcyBpbnZhbGlkLlwiKTtcbiAgfVxuXG4gIHRhcmdldC5hcHBlbmRDaGlsZChzdHlsZSk7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0QnlTZWxlY3RvcjsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucykge1xuICB2YXIgZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKTtcbiAgb3B0aW9ucy5zZXRBdHRyaWJ1dGVzKGVsZW1lbnQsIG9wdGlvbnMuYXR0cmlidXRlcyk7XG4gIG9wdGlvbnMuaW5zZXJ0KGVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG4gIHJldHVybiBlbGVtZW50O1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydFN0eWxlRWxlbWVudDsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMoc3R5bGVFbGVtZW50KSB7XG4gIHZhciBub25jZSA9IHR5cGVvZiBfX3dlYnBhY2tfbm9uY2VfXyAhPT0gXCJ1bmRlZmluZWRcIiA/IF9fd2VicGFja19ub25jZV9fIDogbnVsbDtcblxuICBpZiAobm9uY2UpIHtcbiAgICBzdHlsZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwibm9uY2VcIiwgbm9uY2UpO1xuICB9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKSB7XG4gIHZhciBjc3MgPSBcIlwiO1xuXG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChvYmouc3VwcG9ydHMsIFwiKSB7XCIpO1xuICB9XG5cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIkBtZWRpYSBcIi5jb25jYXQob2JqLm1lZGlhLCBcIiB7XCIpO1xuICB9XG5cbiAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBvYmoubGF5ZXIgIT09IFwidW5kZWZpbmVkXCI7XG5cbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIkBsYXllclwiLmNvbmNhdChvYmoubGF5ZXIubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChvYmoubGF5ZXIpIDogXCJcIiwgXCIge1wiKTtcbiAgfVxuXG4gIGNzcyArPSBvYmouY3NzO1xuXG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cblxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG5cbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuXG4gIHZhciBzb3VyY2VNYXAgPSBvYmouc291cmNlTWFwO1xuXG4gIGlmIChzb3VyY2VNYXAgJiYgdHlwZW9mIGJ0b2EgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjc3MgKz0gXCJcXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LFwiLmNvbmNhdChidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShzb3VyY2VNYXApKSkpLCBcIiAqL1wiKTtcbiAgfSAvLyBGb3Igb2xkIElFXG5cbiAgLyogaXN0YW5idWwgaWdub3JlIGlmICAqL1xuXG5cbiAgb3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCkge1xuICAvLyBpc3RhbmJ1bCBpZ25vcmUgaWZcbiAgaWYgKHN0eWxlRWxlbWVudC5wYXJlbnROb2RlID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgc3R5bGVFbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50KTtcbn1cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuXG5cbmZ1bmN0aW9uIGRvbUFQSShvcHRpb25zKSB7XG4gIHZhciBzdHlsZUVsZW1lbnQgPSBvcHRpb25zLmluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKTtcbiAgcmV0dXJuIHtcbiAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZShvYmopIHtcbiAgICAgIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKTtcbiAgICB9LFxuICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge1xuICAgICAgcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCk7XG4gICAgfVxuICB9O1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGRvbUFQSTsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCkge1xuICBpZiAoc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQpIHtcbiAgICBzdHlsZUVsZW1lbnQuc3R5bGVTaGVldC5jc3NUZXh0ID0gY3NzO1xuICB9IGVsc2Uge1xuICAgIHdoaWxlIChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCkge1xuICAgICAgc3R5bGVFbGVtZW50LnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKTtcbiAgICB9XG5cbiAgICBzdHlsZUVsZW1lbnQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoY3NzKSk7XG4gIH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSBzdHlsZVRhZ1RyYW5zZm9ybTsiLCJpbXBvcnQgJy4vc3R5bGUuY3NzJztcclxuaW1wb3J0IFBsYXlncm91bmQgZnJvbSAnLi9tb2R1bGVzL3BsYXlncm91bmQuanMnO1xyXG5pbXBvcnQgRHJhZ0l0ZW1zIGZyb20gJy4vbW9kdWxlcy9kcmFnSXRlbXMuanMnO1xyXG5pbXBvcnQgU3RvcmFnZSBmcm9tICcuL21vZHVsZXMvc3RvcmFnZS5qcyc7XHJcbmltcG9ydCBwb3B1bGF0ZSBmcm9tICcuL21vZHVsZXMvcG9wdWxhdGUuanMnO1xyXG5pbXBvcnQgY2FsY1BsYXlncm91bmQgZnJvbSAnLi9tb2R1bGVzL2xvZ2ljLmpzJztcclxuXHJcbmNvbnN0IHN0b3JhZ2UgPSBuZXcgU3RvcmFnZSgpO1xyXG5jb25zdCBERUZBVUxUX1BMQVlHUk9VTkRfU0laRSA9IDg7XHJcbmxldCBwbGF5Z3JvdW5kU2l6ZSA9IHN0b3JhZ2UubG9hZFNpemUoKTtcclxuaWYgKHBsYXlncm91bmRTaXplID09PSBudWxsKSB7XHJcbiAgcGxheWdyb3VuZFNpemUgPSBERUZBVUxUX1BMQVlHUk9VTkRfU0laRTtcclxufVxyXG5sZXQgcmVmcmVzaEludGVydmFsSWQ7XHJcbmxldCBzdGVwQ291bnQgPSAwO1xyXG5sZXQgZ2FtZVN0YXJ0ZWQgPSBzdG9yYWdlLmlzR2FtZVN0YXJ0ZWQoKTtcclxuXHJcbmNvbnN0IHN5bmNCb2FyZFNpemluZyA9ICgpID0+IHtcclxuICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkoJy0tcGxheWdyb3VuZC1zaXplJywgU3RyaW5nKHBsYXlncm91bmRTaXplKSk7XHJcbiAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KCctLXNpemUtd2l0aC10cmF5cycsIFN0cmluZyhwbGF5Z3JvdW5kU2l6ZSArIDQpKTtcclxufTtcclxuXHJcbnN5bmNCb2FyZFNpemluZygpO1xyXG5cclxuY29uc3QgcGxheWdyb3VuZCA9IG5ldyBQbGF5Z3JvdW5kKHBsYXlncm91bmRTaXplLCBwbGF5Z3JvdW5kU2l6ZSk7XHJcblxyXG5jb25zdCBzdGVwQ291bnRET00gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjc3RlcC1jb3VudCcpO1xyXG5cclxuY29uc3QgZGF0YSA9IHN0b3JhZ2UubG9hZCgpO1xyXG5wbGF5Z3JvdW5kLmxvYWQoZGF0YSk7XHJcbnBsYXlncm91bmQuc2hvd0dyaWQoKTtcclxuXHJcbmNvbnN0IGRyYWdJdGVtcyA9IG5ldyBEcmFnSXRlbXMoKTtcclxuXHJcbnBvcHVsYXRlKHBsYXlncm91bmQsIGRyYWdJdGVtcyk7XHJcblxyXG5jb25zdCBzeW5jVGVhbUNlbGxzID0gKCkgPT4ge1xyXG4gIFsxLCAyXS5mb3JFYWNoKCh2YWx1ZSkgPT4ge1xyXG4gICAgbGV0IHRyYXlDb3VudCA9IGRyYWdJdGVtcy5pdGVtcy5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0ueCA9PT0gLTFcclxuICAgICAgJiYgaXRlbS55ID09PSAtMSAmJiBpdGVtLnZhbHVlID09PSB2YWx1ZSkubGVuZ3RoO1xyXG4gICAgY29uc3QgcmVxdWlyZWRUcmF5Q291bnQgPSBNYXRoLm1heCgwLCBwbGF5Z3JvdW5kU2l6ZSAtIHBsYXlncm91bmQuZ2V0Q291bnQodmFsdWUpKTtcclxuXHJcbiAgICB3aGlsZSAodHJheUNvdW50ID4gcmVxdWlyZWRUcmF5Q291bnQpIHtcclxuICAgICAgZHJhZ0l0ZW1zLmhpZGUodmFsdWUsIC0xLCAtMSk7XHJcbiAgICAgIHRyYXlDb3VudCAtPSAxO1xyXG4gICAgfVxyXG5cclxuICAgIHdoaWxlICh0cmF5Q291bnQgPCByZXF1aXJlZFRyYXlDb3VudCkge1xyXG4gICAgICBjb25zdCBpZCA9IGRyYWdJdGVtcy5hZGQoLTEsIC0xLCB2YWx1ZSk7XHJcbiAgICAgIGRyYWdJdGVtcy5zaG93KGlkLCAtMSwgLTEpO1xyXG4gICAgICB0cmF5Q291bnQgKz0gMTtcclxuICAgIH1cclxuICB9KTtcclxufTtcclxuXHJcbnN5bmNUZWFtQ2VsbHMoKTtcclxuXHJcbmNvbnN0IHBsYXlncm91bmRTaXplSW5wdXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjcGxheWdyb3VuZFNpemUnKTtcclxuY29uc3QgcGxheWdyb3VuZFNpemVOb3RlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3BsYXlncm91bmQtc2l6ZS1ub3RlJyk7XHJcbmNvbnN0IHBsYXlncm91bmRTaXplRXJyb3IgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjcGxheWdyb3VuZC1zaXplLWVycm9yJyk7XHJcbmNvbnN0IHNldHRpbmdzU2F2ZUJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wb3B1cC1zZXR0aW5ncy1zYXZlJyk7XHJcbmNvbnN0IHBvcHVwU2V0dGluZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucG9wdXAtc2V0dGluZ3MnKTtcclxuXHJcbmNvbnN0IHVwZGF0ZVNldHRpbmdzRm9ybSA9ICgpID0+IHtcclxuICBwbGF5Z3JvdW5kU2l6ZUlucHV0LnZhbHVlID0gU3RyaW5nKHBsYXlncm91bmRTaXplKTtcclxuICBwbGF5Z3JvdW5kU2l6ZUlucHV0LmRpc2FibGVkID0gZ2FtZVN0YXJ0ZWQ7XHJcbiAgc2V0dGluZ3NTYXZlQnRuLmRpc2FibGVkID0gZ2FtZVN0YXJ0ZWQ7XHJcbiAgcGxheWdyb3VuZFNpemVOb3RlLnRleHRDb250ZW50ID0gZ2FtZVN0YXJ0ZWRcclxuICAgID8gJ1RoZSBnYW1lIGhhcyBzdGFydGVkLiBSZXNldCB0byBjaG9vc2UgYSBuZXcgYm9hcmQgc2l6ZS4nXHJcbiAgICA6ICdDaG9vc2UgYSBzcXVhcmUgYm9hcmQgZnJvbSA4IHRvIDE2IGJlZm9yZSBzdGFydGluZyB0aGUgZ2FtZS4nO1xyXG4gIHBsYXlncm91bmRTaXplRXJyb3IudGV4dENvbnRlbnQgPSAnJztcclxufTtcclxuXHJcbmNvbnN0IG1hcmtHYW1lU3RhcnRlZCA9ICgpID0+IHtcclxuICBpZiAoIWdhbWVTdGFydGVkKSB7XHJcbiAgICBnYW1lU3RhcnRlZCA9IHRydWU7XHJcbiAgICBzdG9yYWdlLm1hcmtHYW1lU3RhcnRlZCgpO1xyXG4gICAgdXBkYXRlU2V0dGluZ3NGb3JtKCk7XHJcbiAgfVxyXG59O1xyXG5cclxudXBkYXRlU2V0dGluZ3NGb3JtKCk7XHJcblxyXG5mdW5jdGlvbiBhbGxvd0Ryb3AoZXYpIHtcclxuICBldi5wcmV2ZW50RGVmYXVsdCgpO1xyXG59XHJcblxyXG5mdW5jdGlvbiBkcmFnKGV2KSB7XHJcbiAgZXYuZGF0YVRyYW5zZmVyLnNldERhdGEoJ3RleHQnLCBldi50YXJnZXQuaWQpO1xyXG59XHJcblxyXG5mdW5jdGlvbiBkcm9wKGV2KSB7XHJcbiAgZXYucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgY29uc3QgaWQgPSBldi5kYXRhVHJhbnNmZXIuZ2V0RGF0YSgndGV4dCcpO1xyXG4gIGNvbnN0IGl0ZW0gPSBkcmFnSXRlbXMuZ2V0SXRlbUJ5SWQoaWQpO1xyXG4gIGNvbnN0IHRhcmdldCA9IGV2LnRhcmdldC5jbG9zZXN0KCcuZHJvcC10YXJnZXQnKTtcclxuICBpZiAoIWl0ZW0gfHwgIXRhcmdldCkge1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgZnJvbVggPSBpdGVtLng7XHJcbiAgY29uc3QgZnJvbVkgPSBpdGVtLnk7XHJcbiAgY29uc3QgeyB2YWx1ZSB9ID0gaXRlbTtcclxuICBjb25zdCB0b1hZID0gdGFyZ2V0LmlkLnNwbGl0KCcgJyk7IC8vIFwiY2VsbCAxIDJcIlxyXG4gIGlmICh0b1hZWzBdID09PSAnY2VsbCcpIHtcclxuICAgIGNvbnN0IHRvWCA9IHBhcnNlSW50KHRvWFlbMV0sIDEwKTtcclxuICAgIGNvbnN0IHRvWSA9IHBhcnNlSW50KHRvWFlbMl0sIDEwKTtcclxuXHJcbiAgICBpZiAocGxheWdyb3VuZC5hcnJbdG9ZXVt0b1hdID4gMCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgcGxheWdyb3VuZC5zZXQoZnJvbVksIGZyb21YLCAwKTtcclxuICAgIHBsYXlncm91bmQuc2V0KHRvWSwgdG9YLCB2YWx1ZSk7XHJcblxyXG4gICAgY29uc3QgbmV3SWQgPSBkcmFnSXRlbXMuYWRkKHRvWSwgdG9YLCB2YWx1ZSk7XHJcbiAgICBkcmFnSXRlbXMuc2hvdyhuZXdJZCwgdG9ZLCB0b1gpO1xyXG4gICAgZHJhZ0l0ZW1zLmhpZGUodmFsdWUsIGZyb21ZLCBmcm9tWCk7XHJcblxyXG4gICAgc3RvcmFnZS5zYXZlKHBsYXlncm91bmQuYXJyKTtcclxuICB9XHJcbn1cclxuXHJcbmNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnN0YXJ0LWJ0bicpO1xyXG5jb25zdCBzdG9wQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnN0b3AtYnRuJyk7XHJcbmNvbnN0IHN0b3BHYW1lID0gKCkgPT4ge1xyXG4gIGNsZWFySW50ZXJ2YWwocmVmcmVzaEludGVydmFsSWQpO1xyXG4gIHJlZnJlc2hJbnRlcnZhbElkID0gdW5kZWZpbmVkO1xyXG4gIHN0YXJ0QnRuLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2YXRlZCcpO1xyXG59O1xyXG5cclxuY29uc3QgcnVuID0gKCkgPT4ge1xyXG4gIGNvbnN0IHByZXZpb3VzQm9hcmQgPSBwbGF5Z3JvdW5kLmFyci5tYXAoKHJvdykgPT4gcm93LnNsaWNlKCkpO1xyXG4gIHBsYXlncm91bmQuYXJyID0gY2FsY1BsYXlncm91bmQocGxheWdyb3VuZCkuc2xpY2UoKTtcclxuICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG5cclxuICBwb3B1bGF0ZShwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpO1xyXG5cclxuICBzdGVwQ291bnQgKz0gMTtcclxuICBzdGVwQ291bnRET00uaW5uZXJIVE1MID0gYEdlbmVyYXRpb24gOiAke3N0ZXBDb3VudH1gO1xyXG5cclxuICBjb25zdCBpc1N0YWJsZSA9IHByZXZpb3VzQm9hcmQuZXZlcnkoKHJvdywgcm93SW5kZXgpID0+IHJvdy5ldmVyeSgoY2VsbCwgY2VsbEluZGV4KSA9PiAoXHJcbiAgICBjZWxsID09PSBwbGF5Z3JvdW5kLmFycltyb3dJbmRleF1bY2VsbEluZGV4XVxyXG4gICkpKTtcclxuICBpZiAoaXNTdGFibGUgJiYgcmVmcmVzaEludGVydmFsSWQgIT09IHVuZGVmaW5lZCkge1xyXG4gICAgc3RvcEdhbWUoKTtcclxuICB9XHJcbn07XHJcblxyXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdkcmFnc3RhcnQnLCAoZXZlbnQpID0+IHtcclxuICBpZiAoZXZlbnQudGFyZ2V0LmNsYXNzTGlzdC5jb250YWlucygnZHJhZycpKSB7XHJcbiAgICBkcmFnKGV2ZW50KTtcclxuICB9XHJcbn0pO1xyXG5cclxuY29uc3QgZHJvcENvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5jb250YWluZXItZ3JpZCcpO1xyXG5kcm9wQ29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoJ2Ryb3AnLCBkcm9wKTtcclxuZHJvcENvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKCdkcmFnb3ZlcicsIGFsbG93RHJvcCk7XHJcblxyXG5jb25zdCBzdGVwQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnN0ZXAtYnRuJyk7XHJcbnN0ZXBCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgbWFya0dhbWVTdGFydGVkKCk7XHJcbiAgcnVuKCk7XHJcbiAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xyXG59KTtcclxuXHJcbnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIGlmIChyZWZyZXNoSW50ZXJ2YWxJZCAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBtYXJrR2FtZVN0YXJ0ZWQoKTtcclxuICByZWZyZXNoSW50ZXJ2YWxJZCA9IHNldEludGVydmFsKHJ1biwgNTAwKTtcclxuICBzdGFydEJ0bi5jbGFzc0xpc3QuYWRkKCdhY3RpdmF0ZWQnKTtcclxufSk7XHJcblxyXG5zdG9wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgc3RvcEdhbWUpO1xyXG5cclxuY29uc3QgcmVzZXRCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucmVzZXQtYnRuJyk7XHJcbnJlc2V0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIHN0b3JhZ2UucmVtb3ZlKCk7XHJcbiAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xyXG59KTtcclxuXHJcbmNvbnN0IHNldHRpbmdzT3BlbkJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5oZWFkZXItc2V0dGluZ3Mtb3BlbicpO1xyXG5zZXR0aW5nc09wZW5CdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcclxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gIHVwZGF0ZVNldHRpbmdzRm9ybSgpO1xyXG4gIHBvcHVwU2V0dGluZ3MuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZScpO1xyXG59KTtcclxuXHJcbmNvbnN0IHNldHRpbmdzQ2xvc2VCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucG9wdXAtc2V0dGluZ3MtY2xvc2UnKTtcclxuc2V0dGluZ3NDbG9zZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChldmVudCkgPT4ge1xyXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgcG9wdXBTZXR0aW5ncy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRlJyk7XHJcbn0pO1xyXG5cclxucGxheWdyb3VuZFNpemVJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcclxuICBwbGF5Z3JvdW5kU2l6ZUVycm9yLnRleHRDb250ZW50ID0gJyc7XHJcbn0pO1xyXG5cclxuc2V0dGluZ3NTYXZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIGlmIChnYW1lU3RhcnRlZCkge1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgcGxheWdyb3VuZFNpemVJbnB1dC5zZXRDdXN0b21WYWxpZGl0eSgnJyk7XHJcbiAgaWYgKCFwbGF5Z3JvdW5kU2l6ZUlucHV0LnJlcG9ydFZhbGlkaXR5KCkpIHtcclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIGNvbnN0IG5ld1NpemUgPSBwbGF5Z3JvdW5kU2l6ZUlucHV0LnZhbHVlQXNOdW1iZXI7XHJcbiAgY29uc3QgdGVhbUNvdW50cyA9IFtwbGF5Z3JvdW5kLmdldENvdW50KDEpLCBwbGF5Z3JvdW5kLmdldENvdW50KDIpXTtcclxuICBjb25zdCBoYXNDZWxsc091dHNpZGVOZXdTaXplID0gZHJhZ0l0ZW1zLml0ZW1zLnNvbWUoKGl0ZW0pID0+IChcclxuICAgIGl0ZW0ueCA+PSBuZXdTaXplIHx8IGl0ZW0ueSA+PSBuZXdTaXplXHJcbiAgKSk7XHJcbiAgaWYgKGhhc0NlbGxzT3V0c2lkZU5ld1NpemUgfHwgdGVhbUNvdW50cy5zb21lKChjb3VudCkgPT4gY291bnQgPiBuZXdTaXplKSkge1xyXG4gICAgcGxheWdyb3VuZFNpemVFcnJvci50ZXh0Q29udGVudCA9ICdSZXNldCB0aGUgYm9hcmQgYmVmb3JlIHJlZHVjaW5nIGl0IGJlbG93IHRoZSBjdXJyZW50IGNlbGwgcG9zaXRpb25zLic7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBpZiAobmV3U2l6ZSAhPT0gcGxheWdyb3VuZFNpemUpIHtcclxuICAgIHBsYXlncm91bmRTaXplID0gbmV3U2l6ZTtcclxuICAgIHN5bmNCb2FyZFNpemluZygpO1xyXG4gICAgcGxheWdyb3VuZC5yZXNpemUocGxheWdyb3VuZFNpemUpO1xyXG4gICAgcGxheWdyb3VuZC5zaG93R3JpZCgpO1xyXG4gICAgZHJhZ0l0ZW1zLml0ZW1zXHJcbiAgICAgIC5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0ueCA+PSAwICYmIGl0ZW0ueSA+PSAwKVxyXG4gICAgICAuZm9yRWFjaCgoaXRlbSkgPT4gZHJhZ0l0ZW1zLnNob3coaXRlbS5pZCwgaXRlbS55LCBpdGVtLngpKTtcclxuICAgIHN5bmNUZWFtQ2VsbHMoKTtcclxuICAgIHN0b3JhZ2Uuc2F2ZVNpemUocGxheWdyb3VuZFNpemUpO1xyXG4gICAgc3RvcmFnZS5zYXZlKHBsYXlncm91bmQuYXJyKTtcclxuICB9XHJcblxyXG4gIHBsYXlncm91bmRTaXplRXJyb3IudGV4dENvbnRlbnQgPSAnJztcclxuICBwb3B1cFNldHRpbmdzLmNsYXNzTGlzdC5hZGQoJ2hpZGUnKTtcclxufSk7XHJcbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIERyYWdJdGVtcyB7XHJcbiAgY29uc3RydWN0b3IoKSB7XHJcbiAgICB0aGlzLml0ZW1zID0gW107XHJcbiAgICB0aGlzLm5leHRJZCA9IDA7XHJcbiAgfVxyXG5cclxuICBnZXRJdGVtQnlJZCA9IChpZCkgPT4ge1xyXG4gICAgY29uc3QgaXRlbSA9IHRoaXMuaXRlbXMuZmluZCgoZSkgPT4gZS5pZCA9PT0gaWQpO1xyXG4gICAgcmV0dXJuIGl0ZW07XHJcbiAgfVxyXG5cclxuICBzaG93ID0gKGlkLCB5LCB4KSA9PiB7XHJcbiAgICBsZXQgdGVhbUNvbnRhaW5lciA9ICcnO1xyXG4gICAgY29uc3QgZHJhZ0l0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgIGRyYWdJdGVtLmNsYXNzTGlzdC5hZGQoJ2RyYWcnKTtcclxuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLmdldEl0ZW1CeUlkKGlkKTtcclxuICAgIGlmIChpdGVtLnZhbHVlID09PSAxKSB7XHJcbiAgICAgIHRlYW1Db250YWluZXIgPSAnLnRlYW0xJztcclxuICAgICAgZHJhZ0l0ZW0uY2xhc3NMaXN0LmFkZCgnY29sb3JUZWFtMScpO1xyXG4gICAgfSBlbHNlIGlmIChpdGVtLnZhbHVlID09PSAyKSB7XHJcbiAgICAgIHRlYW1Db250YWluZXIgPSAnLnRlYW0yJztcclxuICAgICAgZHJhZ0l0ZW0uY2xhc3NMaXN0LmFkZCgnY29sb3JUZWFtMicpO1xyXG4gICAgfVxyXG5cclxuICAgIGRyYWdJdGVtLnNldEF0dHJpYnV0ZSgnZHJhZ2dhYmxlJywgdHJ1ZSk7XHJcbiAgICBkcmFnSXRlbS5pZCA9IGlkO1xyXG4gICAgaWYgKHggPT09IC0xICYmIHkgPT09IC0xKSB7XHJcbiAgICAgIGNvbnN0IGRyYWdDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRlYW1Db250YWluZXIpO1xyXG4gICAgICBkcmFnQ29udGFpbmVyLmFwcGVuZENoaWxkKGRyYWdJdGVtKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGNvbnN0IGRyYWdDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgY2VsbCAke3h9ICR7eX1gKTtcclxuICAgICAgZHJhZ0NvbnRhaW5lci5hcHBlbmRDaGlsZChkcmFnSXRlbSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBoaWRlID0gKHZhbHVlLCB5LCB4KSA9PiB7XHJcbiAgICBsZXQgdGVhbUNvbnRhaW5lciA9ICcnO1xyXG4gICAgbGV0IGl0ZW07XHJcbiAgICBpZiAodmFsdWUgPT09IDApIHtcclxuICAgICAgaXRlbSA9IHRoaXMuaXRlbXMuZmluZCgoZSkgPT4gZS54ID09PSB4ICYmIGUueSA9PT0geSk7XHJcbiAgICB9IGVsc2UgeyAvLyByZW1vdmUgZnJvbSBpbmN1YmF0b3JcclxuICAgICAgaXRlbSA9IHRoaXMuaXRlbXMuZmluZCgoZSkgPT4gZS54ID09PSB4ICYmIGUueSA9PT0geSAmJiBlLnZhbHVlID09PSB2YWx1ZSk7XHJcbiAgICB9XHJcbiAgICBpZiAoaXRlbSkge1xyXG4gICAgICBpZiAoaXRlbS52YWx1ZSA9PT0gMSkge1xyXG4gICAgICAgIHRlYW1Db250YWluZXIgPSAnLnRlYW0xJztcclxuICAgICAgfSBlbHNlIGlmIChpdGVtLnZhbHVlID09PSAyKSB7XHJcbiAgICAgICAgdGVhbUNvbnRhaW5lciA9ICcudGVhbTInO1xyXG4gICAgICB9XHJcbiAgICAgIGxldCBkcmFnQ29udGFpbmVyO1xyXG4gICAgICBpZiAoeCA9PT0gLTEgJiYgeSA9PT0gLTEpIHtcclxuICAgICAgICBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0ZWFtQ29udGFpbmVyKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGNlbGwgJHt4fSAke3l9YCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmICghZHJhZ0NvbnRhaW5lcikge1xyXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZpbmQgY29udGFpbmVyIGZvciBkcmFnIGl0ZW0gXCIke2l0ZW0uaWR9XCIuYCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IGRyYWdJdGVtID0gQXJyYXkuZnJvbShkcmFnQ29udGFpbmVyLmNoaWxkcmVuKS5maW5kKChlbGVtZW50KSA9PiBlbGVtZW50LmlkID09PSBpdGVtLmlkKTtcclxuICAgICAgaWYgKCFkcmFnSXRlbSkge1xyXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZpbmQgZHJhZyBpdGVtIFwiJHtpdGVtLmlkfVwiIGluIGl0cyBjb250YWluZXIuYCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGRyYWdDb250YWluZXIucmVtb3ZlQ2hpbGQoZHJhZ0l0ZW0pO1xyXG4gICAgICB0aGlzLml0ZW1zID0gdGhpcy5pdGVtcy5maWx0ZXIoKGUpID0+IGUuaWQgIT09IGl0ZW0uaWQpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgYWRkID0gKHksIHgsIHZhbHVlKSA9PiB7XHJcbiAgICBjb25zdCBpZCA9IGBkcmFnLSR7dGhpcy5uZXh0SWR9YDtcclxuICAgIHRoaXMubmV4dElkICs9IDE7XHJcblxyXG4gICAgY29uc3QgaXRlbSA9IHtcclxuICAgICAgaWQsXHJcbiAgICAgIHgsXHJcbiAgICAgIHksXHJcbiAgICAgIHZhbHVlLFxyXG4gICAgfTtcclxuICAgIHRoaXMuaXRlbXMucHVzaChpdGVtKTtcclxuXHJcbiAgICByZXR1cm4gaWQ7XHJcbiAgfTtcclxufVxyXG4iLCJjb25zdCBjYWxjUGxheWdyb3VuZCA9IChwbGF5R3JvdW5kKSA9PiB7XHJcbiAgY29uc3QgeyBzaXplWCB9ID0gcGxheUdyb3VuZDtcclxuICBjb25zdCB7IHNpemVZIH0gPSBwbGF5R3JvdW5kO1xyXG4gIGNvbnN0IHsgYXJyIH0gPSBwbGF5R3JvdW5kO1xyXG5cclxuICBjb25zdCB1c2luZ0JvdW5kcyA9ICh0ZWFtLCBhcnIsIGosIGkpID0+IHtcclxuICAgIGlmIChqIDwgMCB8fCBpIDwgMCkge1xyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH0gaWYgKGogPj0gc2l6ZVkpIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmIChpID49IHNpemVYKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfSBpZiAoYXJyW2pdW2ldID4gMCAmJiBhcnJbal1baV0gPT09IHRlYW0pIHtcclxuICAgICAgcmV0dXJuIDE7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gMDtcclxuICB9O1xyXG5cclxuICBjb25zdCBnZXROZWliID0gKHRlYW0pID0+IHtcclxuICAgIGNvbnN0IGFyck5laWIgPSBBcnJheS5mcm9tKEFycmF5KHNpemVZKSwgKCkgPT4gbmV3IEFycmF5KHNpemVYKSk7XHJcblxyXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCBzaXplWTsgaiArPSAxKSB7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2l6ZVg7IGkgKz0gMSkge1xyXG4gICAgICAgIGxldCBzdW0gPSAwO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogLSAxLCBpKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqIC0gMSwgaSAtIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGosIGkgLSAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqICsgMSwgaSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiArIDEsIGkgKyAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqLCBpICsgMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiAtIDEsIGkgKyAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqICsgMSwgaSAtIDEpO1xyXG5cclxuICAgICAgICBhcnJOZWliW2pdW2ldID0gc3VtO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICByZXR1cm4gYXJyTmVpYjtcclxuICB9O1xyXG5cclxuICBjb25zdCBnZXROZXdDZWxsID0gKHRlYW0sIGNlbGwsIG5laWIpID0+IHtcclxuICAgIGlmICgobmVpYiA8IDIpIHx8IChuZWliID4gMykpIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGNlbGwgPT09IDAgfHwgY2VsbCA9PT0gbnVsbCB8fCBjZWxsID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgaWYgKG5laWIgPT09IDMpIHtcclxuICAgICAgICByZXR1cm4gdGVhbTtcclxuICAgICAgfVxyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH0gaWYgKHRlYW0gPT09IGNlbGwpIHtcclxuICAgICAgcmV0dXJuIGNlbGw7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gMDtcclxuICB9O1xyXG5cclxuICBjb25zdCBhcnJOZWliMSA9IGdldE5laWIoMSk7XHJcbiAgY29uc3QgYXJyTmVpYjIgPSBnZXROZWliKDIpO1xyXG5cclxuICBmb3IgKGxldCBqID0gMDsgaiA8IHNpemVZOyBqICs9IDEpIHtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2l6ZVg7IGkgKz0gMSkge1xyXG4gICAgICBjb25zdCBjZWxsID0gYXJyW2pdW2ldO1xyXG4gICAgICBjb25zdCBuZWliMSA9IGFyck5laWIxW2pdW2ldO1xyXG4gICAgICBjb25zdCBuZWliMiA9IGFyck5laWIyW2pdW2ldO1xyXG5cclxuICAgICAgY29uc3QgbmV3Q2VsbDEgPSBnZXROZXdDZWxsKDEsIGNlbGwsIG5laWIxKTtcclxuICAgICAgY29uc3QgbmV3Q2VsbDIgPSBnZXROZXdDZWxsKDIsIGNlbGwsIG5laWIyKTtcclxuXHJcbiAgICAgIGxldCBmaW5hbENlbGwgPSAwO1xyXG5cclxuICAgICAgaWYgKG5ld0NlbGwxID09PSAwICYmIG5ld0NlbGwyICE9PSAwKSB7XHJcbiAgICAgICAgZmluYWxDZWxsID0gbmV3Q2VsbDI7XHJcbiAgICAgIH0gZWxzZSBpZiAobmV3Q2VsbDIgPT09IDAgJiYgbmV3Q2VsbDEgIT09IDApIHtcclxuICAgICAgICBmaW5hbENlbGwgPSBuZXdDZWxsMTtcclxuICAgICAgfSBlbHNlIGlmIChuZXdDZWxsMiAhPT0gMCAmJiBuZXdDZWxsMSAhPT0gMCkge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IDA7IC8vIG5vIG5ldyBib3JuIGlmIGNvbXBldGl0aW9uXHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZmluYWxDZWxsID0gMDtcclxuICAgICAgfVxyXG5cclxuICAgICAgLy8gdGhyZWUrIGNhbiBtdXJkZXIgY29tcGV0aXRvciAoYWdncmVzc2l2ZSBtb2RlKVxyXG4gICAgICBpZiAoY2VsbCA9PT0gMSAmJiBuZWliMiA+IDIpIHtcclxuICAgICAgICBpZiAobmVpYjIgPiBuZWliMSkge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gMjtcclxuICAgICAgICB9IGVsc2UgaWYgKG5laWIxID4gbmVpYjIpIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IDE7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IGNlbGw7XHJcbiAgICAgICAgfVxyXG4gICAgICB9IGVsc2UgaWYgKGNlbGwgPT09IDIgJiYgbmVpYjEgPiAyKSB7XHJcbiAgICAgICAgaWYgKG5laWIyID4gbmVpYjEpIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IDI7XHJcbiAgICAgICAgfSBlbHNlIGlmIChuZWliMSA+IG5laWIyKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAxO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSBjZWxsO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgYXJyW2pdW2ldID0gZmluYWxDZWxsO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcmV0dXJuIGFycjtcclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNhbGNQbGF5Z3JvdW5kOyIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFBsYXlncm91bmQge1xyXG4gIGNvbnN0cnVjdG9yKGNvbHMsIHJvd3MpIHtcclxuICAgIHRoaXMuc2l6ZVggPSBjb2xzO1xyXG4gICAgdGhpcy5zaXplWSA9IHJvd3M7XHJcbiAgICB0aGlzLmFyciA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHRoaXMuc2l6ZVkgfSwgKCkgPT4gbmV3IEFycmF5KHRoaXMuc2l6ZVgpLmZpbGwoMCkpO1xyXG4gIH1cclxuXHJcbiAgc2hvd0dyaWQgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBkcm9wQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNvbnRhaW5lci1ncmlkJyk7XHJcbiAgICBkcm9wQ29udGFpbmVyLnJlcGxhY2VDaGlsZHJlbigpO1xyXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLnNpemVZOyBqICs9IDEpIHtcclxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgIHJvdy5jbGFzc0xpc3QuYWRkKCdkcm9wLXRhcmdldC1yb3cnKTtcclxuICAgICAgZHJvcENvbnRhaW5lci5hcHBlbmRDaGlsZChyb3cpO1xyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2l6ZVg7IGkgKz0gMSkge1xyXG4gICAgICAgIGNvbnN0IGNlbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICBjZWxsLmNsYXNzTGlzdC5hZGQoJ2Ryb3AtdGFyZ2V0Jyk7XHJcbiAgICAgICAgY2VsbC5pZCA9IGBjZWxsICR7aX0gJHtqfWA7XHJcbiAgICAgICAgcm93LmFwcGVuZENoaWxkKGNlbGwpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgbG9hZCA9IChkYXRhKSA9PiB7XHJcbiAgICBpZiAoZGF0YSA9PT0gbnVsbCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcclxuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignU2F2ZWQgcGxheWdyb3VuZCBkYXRhIG11c3QgYmUgYSAyRCBhcnJheS4nKTtcclxuICAgIH1cclxuXHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IE1hdGgubWluKHRoaXMuc2l6ZVksIGRhdGEubGVuZ3RoKTsgaiArPSAxKSB7XHJcbiAgICAgIGlmICghQXJyYXkuaXNBcnJheShkYXRhW2pdKSkge1xyXG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYFNhdmVkIHBsYXlncm91bmQgcm93ICR7an0gbXVzdCBiZSBhbiBhcnJheS5gKTtcclxuICAgICAgfVxyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1hdGgubWluKHRoaXMuc2l6ZVgsIGRhdGFbal0ubGVuZ3RoKTsgaSArPSAxKSB7XHJcbiAgICAgICAgdGhpcy5hcnJbal1baV0gPSBkYXRhW2pdW2ldO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgcmVzaXplID0gKHNpemUpID0+IHtcclxuICAgIGlmICghTnVtYmVyLmlzSW50ZWdlcihzaXplKSB8fCBzaXplIDwgOCB8fCBzaXplID4gMTYpIHtcclxuICAgICAgdGhyb3cgbmV3IFJhbmdlRXJyb3IoYFBsYXlncm91bmQgc2l6ZSBtdXN0IGJlIGFuIGludGVnZXIgZnJvbSA4IHRvIDE2LiBSZWNlaXZlZDogJHtzaXplfWApO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHJlc2l6ZWQgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiBzaXplIH0sICgpID0+IG5ldyBBcnJheShzaXplKS5maWxsKDApKTtcclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgTWF0aC5taW4oc2l6ZSwgdGhpcy5zaXplWSk7IGogKz0gMSkge1xyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1hdGgubWluKHNpemUsIHRoaXMuc2l6ZVgpOyBpICs9IDEpIHtcclxuICAgICAgICByZXNpemVkW2pdW2ldID0gdGhpcy5hcnJbal1baV07XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICB0aGlzLnNpemVYID0gc2l6ZTtcclxuICAgIHRoaXMuc2l6ZVkgPSBzaXplO1xyXG4gICAgdGhpcy5hcnIgPSByZXNpemVkO1xyXG4gIH07XHJcblxyXG4gIHNldCA9IChqLCBpLCB2YWx1ZSkgPT4ge1xyXG4gICAgaWYgKGogPj0gMCAmJiBqIDwgdGhpcy5zaXplWSAmJiBpID49IDAgJiYgaSA8IHRoaXMuc2l6ZVgpIHtcclxuICAgICAgdGhpcy5hcnJbal1baV0gPSB2YWx1ZTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGdldENvdW50ID0gKHZhbHVlKSA9PiB7XHJcbiAgICBsZXQgY291bnQgPSAwO1xyXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLnNpemVZOyBqICs9IDEpIHtcclxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnNpemVYOyBpICs9IDEpIHtcclxuICAgICAgICBpZiAodGhpcy5hcnJbal1baV0gPT09IHZhbHVlKSB7XHJcbiAgICAgICAgICBjb3VudCArPSAxO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGNvdW50O1xyXG4gIH1cclxufVxyXG4iLCJjb25zdCBwb3B1bGF0ZSA9IChwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpID0+IHtcclxuICBmb3IgKGxldCBqID0gMDsgaiA8IHBsYXlncm91bmQuc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwbGF5Z3JvdW5kLnNpemVYOyBpICs9IDEpIHtcclxuICAgICAgY29uc3QgdmFsdWUgPSBwbGF5Z3JvdW5kLmFycltqXVtpXTtcclxuICAgICAgY29uc3QgaXRlbSA9IGRyYWdJdGVtcy5pdGVtcy5maW5kKChlKSA9PiBlLnkgPT09IGogJiYgZS54ID09PSBpKTtcclxuICAgICAgaWYgKHZhbHVlID4gMCkge1xyXG4gICAgICAgIGlmICghaXRlbSkge1xyXG4gICAgICAgICAgY29uc3QgaWQgPSBkcmFnSXRlbXMuYWRkKGosIGksIHZhbHVlKTtcclxuICAgICAgICAgIGRyYWdJdGVtcy5zaG93KGlkLCBqLCBpKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0gZWxzZSBpZiAoaXRlbSkge1xyXG4gICAgICAgIGRyYWdJdGVtcy5oaWRlKHZhbHVlLCBqLCBpKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IHBvcHVsYXRlOyIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JhZ2Uge1xyXG4gIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgdGhpcy5zdG9yYWdlS2V5ID0gJ2Jpb2NlbGxzJztcclxuICAgIHRoaXMuc2l6ZVN0b3JhZ2VLZXkgPSAnYmlvY2VsbHMtc2l6ZSc7XHJcbiAgICB0aGlzLnN0YXJ0ZWRTdG9yYWdlS2V5ID0gJ2Jpb2NlbGxzLXN0YXJ0ZWQnO1xyXG4gIH1cclxuXHJcbiAgc2F2ZSA9IChkYXRhKSA9PiB7XHJcbiAgICBpZiAodHlwZW9mIGRhdGEgIT09ICd1bmRlZmluZWQnKSB7XHJcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHRoaXMuc3RvcmFnZUtleSwgSlNPTi5zdHJpbmdpZnkoZGF0YSkpO1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIGxvYWQgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBqc29uID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5zdG9yYWdlS2V5KTtcclxuICAgIGlmIChqc29uID09PSBudWxsKSB7XHJcbiAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UoanNvbik7XHJcbiAgICByZXR1cm4gZGF0YTtcclxuICB9O1xyXG5cclxuICBsb2FkU2l6ZSA9ICgpID0+IHtcclxuICAgIGNvbnN0IHN0b3JlZFNpemUgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSh0aGlzLnNpemVTdG9yYWdlS2V5KTtcclxuICAgIGlmIChzdG9yZWRTaXplID09PSBudWxsKSB7XHJcbiAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHNpemUgPSBOdW1iZXIoc3RvcmVkU2l6ZSk7XHJcbiAgICBpZiAoIU51bWJlci5pc0ludGVnZXIoc2l6ZSkgfHwgc2l6ZSA8IDggfHwgc2l6ZSA+IDE2KSB7XHJcbiAgICAgIHRocm93IG5ldyBFcnJvcihgSW52YWxpZCBzYXZlZCBwbGF5Z3JvdW5kIHNpemU6ICR7c3RvcmVkU2l6ZX1gKTtcclxuICAgIH1cclxuICAgIHJldHVybiBzaXplO1xyXG4gIH07XHJcblxyXG4gIHNhdmVTaXplID0gKHNpemUpID0+IHtcclxuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHRoaXMuc2l6ZVN0b3JhZ2VLZXksIFN0cmluZyhzaXplKSk7XHJcbiAgfTtcclxuXHJcbiAgaXNHYW1lU3RhcnRlZCA9ICgpID0+IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMuc3RhcnRlZFN0b3JhZ2VLZXkpID09PSAndHJ1ZSc7XHJcblxyXG4gIG1hcmtHYW1lU3RhcnRlZCA9ICgpID0+IHtcclxuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHRoaXMuc3RhcnRlZFN0b3JhZ2VLZXksICd0cnVlJyk7XHJcbiAgfTtcclxuXHJcbiAgcmVtb3ZlID0gKCkgPT4ge1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0odGhpcy5zdG9yYWdlS2V5KTtcclxuICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMuc3RhcnRlZFN0b3JhZ2VLZXkpO1xyXG4gIH07XHJcbn1cclxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9