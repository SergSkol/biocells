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

const dropContainer = document.querySelector('.container-grid');
dropContainer.addEventListener('drop', drop);
dropContainer.addEventListener('dragover', allowDrop);

const stepBtn = document.querySelector('.step-btn');
stepBtn.addEventListener('click', () => {
  markGameStarted();
  run();
  window.location.reload();
});

const startBtn = document.querySelector('.start-btn');
startBtn.addEventListener('click', () => {
  markGameStarted();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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T0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxPQUFPLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFlBQVksYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVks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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsdUJBQXVCLDhEQUFVO0FBQ2pDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0JBQXNCLDZEQUFTO0FBQy9CO0FBQ0EsZ0VBQVE7QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVLFFBQVE7QUFDbEIscUNBQXFDO0FBQ3JDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUIsNkRBQWM7QUFDakM7QUFDQTtBQUNBLEVBQUUsZ0VBQVE7QUFDVjtBQUNBO0FBQ0EsMkNBQTJDLFVBQVU7QUFDckQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FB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QUNBO0FBQ0Esb0JBQW9CLHVDQUF1QztBQUMzRDtBQUNBLG9EQUFvRCxHQUFHO0FBQ3ZEO0FBQ0Esc0JBQXNCLDBDQUEwQztBQUNoRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHlGQUF5RixLQUFLO0FBQzlGO0FBQ0E7QUFDQSxpQ0FBaUMsY0FBYztBQUMvQyxvQkFBb0IsZ0NBQWdDO0FBQ3BELHNCQUFzQixnQ0FBZ0M7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9CQUFvQixnQkFBZ0I7QUFDcEMsc0JBQXNCLGdCQUFnQjtBQUN0QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUMzRUE7QUFDQSxrQkFBa0Isc0JBQXNCO0FBQ3hDLG9CQUFvQixzQkFBc0I7QUFDMUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUVBQWUsUUFBUTs7Ozs7Ozs7Ozs7Ozs7QUNqQlI7QUFDZjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0RBQXdELFdBQVc7QUFDbkU7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9zdHlsZS5jc3MiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvc3R5bGUuY3NzPzcxNjMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9pbmRleC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2RyYWdJdGVtcy5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2xvZ2ljLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvcGxheWdyb3VuZC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL3BvcHVsYXRlLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvc3RvcmFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBcIjpyb290IHtcXHJcXG4gIGNvbG9yLXNjaGVtZTogbGlnaHQ7XFxyXFxuXFxyXFxuICAtLXBhZ2UtYmc6ICNlZWYyZmY7XFxyXFxuICAtLXN1cmZhY2U6ICNmZmY7XFxyXFxuICAtLXN1cmZhY2UtbXV0ZWQ6ICNmOGZhZmM7XFxyXFxuICAtLXRleHQ6ICMxNzIwMzM7XFxyXFxuICAtLXRleHQtbXV0ZWQ6ICM2NDc0OGI7XFxyXFxuICAtLWJvcmRlcjogI2UyZThmMDtcXHJcXG4gIC0tYWNjZW50OiAjNGY0NmU1O1xcclxcbiAgLS10ZWFtLW9uZTogIzA1OTY2OTtcXHJcXG4gIC0tdGVhbS10d286ICMyNTYzZWI7XFxyXFxuICAtLXBsYXlncm91bmQtc2l6ZTogODtcXHJcXG4gIC0tc2l6ZS13aXRoLXRyYXlzOiAxMjtcXHJcXG4gIC0tY2VsbC1zaXplOiBjbGFtcCgxNnB4LCBjYWxjKCgxMDB2dyAtIDI4MHB4KSAvIHZhcigtLXNpemUtd2l0aC10cmF5cykpLCA0MnB4KTtcXHJcXG59XFxyXFxuXFxyXFxuKiB7XFxyXFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcclxcbn1cXHJcXG5cXHJcXG5ib2R5IHtcXHJcXG4gIG1pbi13aWR0aDogMjgwcHg7XFxyXFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDE2cHgsIDR2dywgNDhweCk7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LWZhbWlseTogSW50ZXIsIHVpLXNhbnMtc2VyaWYsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCBcXFwiU2Vnb2UgVUlcXFwiLCBzYW5zLXNlcmlmO1xcclxcbiAgYmFja2dyb3VuZDpcXHJcXG4gICAgcmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgMTIlIDAlLCByZ2IoMTk5IDIxMCAyNTQgLyA2NSUpLCB0cmFuc3BhcmVudCA0MiUpLFxcclxcbiAgICBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjZjhmYWZjLCB2YXIoLS1wYWdlLWJnKSk7XFxyXFxufVxcclxcblxcclxcbi5oaWRlIHtcXHJcXG4gIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSA+IC5tYWluIHtcXHJcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXHJcXG4gIHdpZHRoOiBtaW4oMTAwJSwgMTA0MHB4KTtcXHJcXG4gIG1hcmdpbjogMCBhdXRvO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYigyNTUgMjU1IDI1NSAvIDgwJSk7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyOHB4O1xcclxcbiAgYmFja2dyb3VuZDogcmdiKDI1NSAyNTUgMjU1IC8gODglKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMjRweCA3MHB4IHJnYigzMCA0MSA1OSAvIDEyJSk7XFxyXFxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXIge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxyXFxuICBnYXA6IDIwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLWRlc2NyIHtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMnJlbSwgNXZ3LCAzcmVtKTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDZlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCA0NnB4O1xcclxcbiAgd2lkdGg6IDQ2cHg7XFxyXFxuICBoZWlnaHQ6IDQ2cHg7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE1cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgM3B4IDhweCByZ2IoMTUgMjMgNDIgLyA1JSk7XFxyXFxuICBmb250LXNpemU6IDE4cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBib3JkZXItY29sb3IgMTYwbXMgZWFzZSwgdHJhbnNmb3JtIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3Blbjpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3JkZXItY29sb3I6ICNjN2QyZmU7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIHtcXHJcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXHJcXG4gIHotaW5kZXg6IDU7XFxyXFxuICB0b3A6IDk4cHg7XFxyXFxuICByaWdodDogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICB3aWR0aDogbWluKDM0MHB4LCBjYWxjKDEwMCUgLSA0NHB4KSk7XFxyXFxuICBnYXA6IDE2cHg7XFxyXFxuICBwYWRkaW5nOiAyMHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMThweCA1MHB4IHJnYigxNSAyMyA0MiAvIDE4JSk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZ3JpZDtcXHJcXG4gIHdpZHRoOiAzOHB4O1xcclxcbiAgaGVpZ2h0OiAzOHB4O1xcclxcbiAgbWluLWhlaWdodDogMzhweDtcXHJcXG4gIHBhZGRpbmc6IDA7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMTZweDtcXHJcXG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IGNvbG9yIDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLWNsb3NlIHtcXHJcXG4gIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLWFjY2VudCk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1zYXZlOmRpc2FibGVkIHtcXHJcXG4gIG9wYWNpdHk6IDAuNTU7XFxyXFxuICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xcclxcbiAgdHJhbnNmb3JtOiBub25lO1xcclxcbiAgYm94LXNoYWRvdzogbm9uZTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIFtoZWFkZXItc2V0dGluZ3MtaW5wdXRzXSB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgYXV0bztcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBnYXA6IDEycHg7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3MtaW5wdXQtbGFiZWwge1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3Mtbm90ZSxcXHJcXG4uc2V0dGluZ3MtZXJyb3Ige1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogMC43OHJlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxLjU7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1ub3RlIHtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLWVycm9yIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemUge1xcclxcbiAgd2lkdGg6IDEwMCU7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxMnB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQ6IGluaGVyaXQ7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZTpkaXNhYmxlZCB7XFxyXFxuICBvcGFjaXR5OiAwLjY1O1xcclxcbiAgY3Vyc29yOiBub3QtYWxsb3dlZDtcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gMjUlKTtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuW2NvbnRhaW5lci1zdGF0XSB7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4jc3RlcC1jb3VudCB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM0cHg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgcGFkZGluZzogMCAxM3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuODVyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbiAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1idG4ge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGZsZXgtd3JhcDogd3JhcDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTBweDtcXHJcXG4gIG1hcmdpbjogMCAwIDI4cHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbiB7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxN3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEzcHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMnB4IDVweCByZ2IoMTUgMjMgNDIgLyA0JSk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbiAgZm9udC1zaXplOiAwLjgycmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjA0NWVtO1xcclxcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE2MG1zIGVhc2UsIGJveC1zaGFkb3cgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246Zm9jdXMtdmlzaWJsZSxcXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46Zm9jdXMtdmlzaWJsZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3MgYTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA3cHggMTZweCByZ2IoMTUgMjMgNDIgLyAxMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246YWN0aXZlIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0ZXAtYnRuIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0YXJ0LWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6ICMwNTk2Njk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6ICMwNTk2Njk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4uYWN0aXZhdGVkIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2VhNTgwYztcXHJcXG4gIGJhY2tncm91bmQ6ICNlYTU4MGM7XFxyXFxuICBib3gtc2hhZG93OiAwIDAgMCA0cHggcmdiKDIzNCA4OCAxMiAvIDE1JSk7XFxyXFxufVxcclxcblxcclxcbi5zdG9wLWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNjYmQ1ZTE7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuOmhvdmVyIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2ZlY2FjYTtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZWYyZjI7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItbWFpbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMCwgMWZyKSBtYXgtY29udGVudCBtaW5tYXgoMCwgMWZyKTtcXHJcXG4gIGFsaWduLWl0ZW1zOiBzdGFydDtcXHJcXG4gIGdhcDogY2xhbXAoMTJweCwgM3Z3LCAzMnB4KTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDQwcHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZyB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgdmFyKC0tY2VsbC1zaXplKSk7XFxyXFxuICBncmlkLWF1dG8tcm93czogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGFsaWduLWNvbnRlbnQ6IHN0YXJ0O1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDhweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnOjpiZWZvcmUge1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC43cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxO1xcclxcbiAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMTo6YmVmb3JlIHtcXHJcXG4gIGNvbnRlbnQ6IFxcXCJURUFNIDFcXFwiO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWdyaWQge1xcclxcbiAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgd2lkdGg6IG1heC1jb250ZW50O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDExcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMwcHggcmdiKDE1IDIzIDQyIC8gOSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQtcm93IHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldCB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICB3aWR0aDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGhlaWdodDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2UyZThmMDtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZmY7XFxyXFxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldDpob3ZlciB7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWVmMmZmO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgZ3JpZC1jb2x1bW46IDM7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTI6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAyXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWcge1xcclxcbiAgZGlzcGxheTogYmxvY2s7XFxyXFxuICB3aWR0aDogNzQlO1xcclxcbiAgaGVpZ2h0OiA3NCU7XFxyXFxuICBwYWRkaW5nOiAwO1xcclxcbiAgYm9yZGVyOiAwO1xcclxcbiAgYm9yZGVyLXJhZGl1czogN3B4O1xcclxcbiAgYW5pbWF0aW9uOiBhcHBlYXIgMTgwbXMgZWFzZS1vdXQ7XFxyXFxuICBjdXJzb3I6IGdyYWI7XFxyXFxuICB1c2VyLXNlbGVjdDogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNDBtcyBlYXNlLCBib3gtc2hhZG93IDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcmFnOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gNDUlKTtcXHJcXG4gIG91dGxpbmUtb2Zmc2V0OiAzcHg7XFxyXFxufVxcclxcblxcclxcbi5kcmFnOmhvdmVyIHtcXHJcXG4gIHotaW5kZXg6IDE7XFxyXFxuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA1cHggMTJweCByZ2IoMTUgMjMgNDIgLyAyMiUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzphY3RpdmUge1xcclxcbiAgY3Vyc29yOiBncmFiYmluZztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTEge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzM0ZDM5OSwgdmFyKC0tdGVhbS1vbmUpKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoNCAxMjAgODcgLyAyMCUpO1xcclxcbn1cXHJcXG5cXHJcXG4uY29sb3JUZWFtMiB7XFxyXFxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjNjBhNWZhLCB2YXIoLS10ZWFtLXR3bykpO1xcclxcbiAgYm94LXNoYWRvdzogaW5zZXQgMCAwIDAgMXB4IHJnYigyOSA3OCAyMTYgLyAyMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5Aa2V5ZnJhbWVzIGFwcGVhciB7XFxyXFxuICBmcm9tIHtcXHJcXG4gICAgb3BhY2l0eTogMC40O1xcclxcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuODIpO1xcclxcbiAgfVxcclxcblxcclxcbiAgdG8ge1xcclxcbiAgICBvcGFjaXR5OiAxO1xcclxcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEpO1xcclxcbiAgfVxcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIHtcXHJcXG4gIHBhZGRpbmctdG9wOiAyNnB4O1xcclxcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgaDIge1xcclxcbiAgbWFyZ2luOiAwIDAgMTBweDtcXHJcXG4gIGZvbnQtc2l6ZTogMS4wNXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciBwIHtcXHJcXG4gIG1hcmdpbjogMCAwIDI0cHg7XFxyXFxuICBwYWRkaW5nOiAxNnB4IDE4cHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS43NTtcXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChtYXgtd2lkdGg6IDY4MHB4KSB7XFxyXFxuICA6cm9vdCB7XFxyXFxuICAgIC0tY2VsbC1zaXplOiBtaW4oNDJweCwgY2FsYygoMTAwdncgLSA3MnB4KSAvIHZhcigtLXBsYXlncm91bmQtc2l6ZSkpKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIGJvZHkge1xcclxcbiAgICBwYWRkaW5nOiAxMnB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgYm9keSA+IC5tYWluIHtcXHJcXG4gICAgcGFkZGluZzogMjJweCAxNnB4O1xcclxcbiAgICBib3JkZXItcmFkaXVzOiAyMnB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1tYWluIHtcXHJcXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgbWlubWF4KDAsIDFmcikpO1xcclxcbiAgICBnYXA6IDI0cHggMTBweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZ3JpZCB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICAgIGdyaWQtcm93OiAxO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IGNlbnRlcjtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZHJhZy50ZWFtMSB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAxO1xcclxcbiAgICBncmlkLXJvdzogMjtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgICBncmlkLWNvbHVtbjogMjtcXHJcXG4gICAgZ3JpZC1yb3c6IDI7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogc3RhcnQ7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuZm9vdGVyIHAge1xcclxcbiAgICBwYWRkaW5nOiAxNHB4O1xcclxcbiAgICBmb250LXNpemU6IDAuODRyZW07XFxyXFxuICB9XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjogcmVkdWNlKSB7XFxyXFxuICAqLFxcclxcbiAgKjo6YmVmb3JlLFxcclxcbiAgKjo6YWZ0ZXIge1xcclxcbiAgICBzY3JvbGwtYmVoYXZpb3I6IGF1dG8gIWltcG9ydGFudDtcXHJcXG4gICAgYW5pbWF0aW9uLWR1cmF0aW9uOiAwLjAxbXMgIWltcG9ydGFudDtcXHJcXG4gICAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogMSAhaW1wb3J0YW50O1xcclxcbiAgICB0cmFuc2l0aW9uLWR1cmF0aW9uOiAwLjAxbXMgIWltcG9ydGFudDtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXCIsIFwiXCIse1widmVyc2lvblwiOjMsXCJzb3VyY2VzXCI6W1wid2VicGFjazovLy4vc3JjL3N0eWxlLmNzc1wiXSxcIm5hbWVzXCI6W10sXCJtYXBwaW5nc1wiOlwiQUFBQTtFQUNFLG1CQUFtQjs7RUFFbkIsa0JBQWtCO0VBQ2xCLGVBQWU7RUFDZix3QkFBd0I7RUFDeEIsZUFBZTtFQUNmLHFCQUFxQjtFQUNyQixpQkFBaUI7RUFDakIsaUJBQWlCO0VBQ2pCLG1CQUFtQjtFQUNuQixtQkFBbUI7RUFDbkIsb0JBQW9CO0VBQ3BCLHFCQUFxQjtFQUNyQiw4RUFBOEU7QUFDaEY7O0FBRUE7RUFDRSxzQkFBc0I7QUFDeEI7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsaUJBQWlCO0VBQ2pCLFNBQVM7RUFDVCwrQkFBK0I7RUFDL0Isa0JBQWtCO0VBQ2xCLHVHQUF1RztFQUN2Rzs7b0RBRWtEO0FBQ3BEOztBQUVBO0VBQ0Usd0JBQXdCO0FBQzFCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLHdCQUF3QjtFQUN4QixjQUFjO0VBQ2QsK0JBQStCO0VBQy9CLHdDQUF3QztFQUN4QyxtQkFBbUI7RUFDbkIsa0NBQWtDO0VBQ2xDLDJDQUEyQztFQUMzQywyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLDhCQUE4QjtFQUM5QixTQUFTO0VBQ1QsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsU0FBUztFQUNULGlDQUFpQztFQUNqQyxnQkFBZ0I7RUFDaEIsdUJBQXVCO0VBQ3ZCLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsY0FBYztFQUNkLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLFNBQVM7RUFDVCwrQkFBK0I7RUFDL0IsbUJBQW1CO0VBQ25CLHdCQUF3QjtFQUN4QiwwQkFBMEI7RUFDMUIsd0NBQXdDO0VBQ3hDLGVBQWU7RUFDZixxQkFBcUI7RUFDckIsMkVBQTJFO0FBQzdFOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCLHFCQUFxQjtFQUNyQixvQkFBb0I7QUFDdEI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsVUFBVTtFQUNWLFNBQVM7RUFDVCw2QkFBNkI7RUFDN0IsYUFBYTtFQUNiLG9DQUFvQztFQUNwQyxTQUFTO0VBQ1QsYUFBYTtFQUNiLCtCQUErQjtFQUMvQixtQkFBbUI7RUFDbkIsMEJBQTBCO0VBQzFCLDJDQUEyQztBQUM3Qzs7QUFFQTs7RUFFRSxvQkFBb0I7RUFDcEIsV0FBVztFQUNYLFlBQVk7RUFDWixnQkFBZ0I7RUFDaEIsVUFBVTtFQUNWLG1CQUFtQjtFQUNuQiwrQkFBK0I7RUFDL0IsbUJBQW1CO0VBQ25CLHdCQUF3QjtFQUN4QixnQ0FBZ0M7RUFDaEMsZUFBZTtFQUNmLHFCQUFxQjtFQUNyQixtREFBbUQ7QUFDckQ7O0FBRUE7RUFDRSxpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSxXQUFXO0VBQ1gseUJBQXlCO0VBQ3pCLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLGVBQWU7RUFDZixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsK0JBQStCO0VBQy9CLG1CQUFtQjtFQUNuQixTQUFTO0FBQ1g7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsaUJBQWlCO0VBQ2pCLGdCQUFnQjtBQUNsQjs7QUFFQTs7RUFFRSxtQkFBbUI7RUFDbkIsU0FBUztFQUNULGtCQUFrQjtFQUNsQixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSx3QkFBd0I7QUFDMUI7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixlQUFlO0VBQ2YsK0JBQStCO0VBQy9CLG1CQUFtQjtFQUNuQixrQkFBa0I7RUFDbEIsZ0NBQWdDO0VBQ2hDLGFBQWE7QUFDZjs7QUFFQTtFQUNFLGFBQWE7RUFDYixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSx3Q0FBd0M7RUFDeEMsMkJBQTJCO0FBQzdCOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0Usb0JBQW9CO0VBQ3BCLGdCQUFnQjtFQUNoQixtQkFBbUI7RUFDbkIsZUFBZTtFQUNmLCtCQUErQjtFQUMvQixvQkFBb0I7RUFDcEIsd0JBQXdCO0VBQ3hCLGdDQUFnQztFQUNoQyxrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLGtDQUFrQztBQUNwQzs7QUFFQTtFQUNFLGFBQWE7RUFDYixlQUFlO0VBQ2YsbUJBQW1CO0VBQ25CLHVCQUF1QjtFQUN2QixTQUFTO0VBQ1QsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsZ0JBQWdCO0VBQ2hCLGVBQWU7RUFDZiwrQkFBK0I7RUFDL0IsbUJBQW1CO0VBQ25CLGtCQUFrQjtFQUNsQiwwQkFBMEI7RUFDMUIsd0NBQXdDO0VBQ3hDLGVBQWU7RUFDZixhQUFhO0VBQ2Isa0JBQWtCO0VBQ2xCLGdCQUFnQjtFQUNoQix1QkFBdUI7RUFDdkIsOEVBQThFO0FBQ2hGOztBQUVBOzs7RUFHRSx3Q0FBd0M7RUFDeEMsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCLDBDQUEwQztBQUM1Qzs7QUFFQTtFQUNFLHdCQUF3QjtBQUMxQjs7QUFFQTtFQUNFLDJCQUEyQjtFQUMzQixXQUFXO0VBQ1gseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UscUJBQXFCO0VBQ3JCLFdBQVc7RUFDWCxtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxxQkFBcUI7RUFDckIsbUJBQW1CO0VBQ25CLDBDQUEwQztBQUM1Qzs7QUFFQTtFQUNFLHFCQUFxQjtFQUNyQixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UscUJBQXFCO0VBQ3JCLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGFBQWE7RUFDYixnRUFBZ0U7RUFDaEUsa0JBQWtCO0VBQ2xCLDJCQUEyQjtFQUMzQixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isa0RBQWtEO0VBQ2xELGdDQUFnQztFQUNoQyxvQkFBb0I7RUFDcEIsdUJBQXVCO0VBQ3ZCLFFBQVE7QUFDVjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixrQkFBa0I7RUFDbEIsd0JBQXdCO0VBQ3hCLGlCQUFpQjtFQUNqQixnQkFBZ0I7RUFDaEIscUJBQXFCO0FBQ3ZCOztBQUVBO0VBQ0UsY0FBYztFQUNkLGlCQUFpQjtBQUNuQjs7QUFFQTtFQUNFLGlCQUFpQjtBQUNuQjs7QUFFQTtFQUNFLGNBQWM7RUFDZCxnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLHlCQUF5QjtFQUN6QixtQkFBbUI7RUFDbkIsZ0JBQWdCO0VBQ2hCLDBDQUEwQztBQUM1Qzs7QUFFQTtFQUNFLGFBQWE7QUFDZjs7QUFFQTtFQUNFLGFBQWE7RUFDYiwwQkFBMEI7RUFDMUIsdUJBQXVCO0VBQ3ZCLHdCQUF3QjtFQUN4QixtQkFBbUI7RUFDbkIsZ0JBQWdCO0VBQ2hCLHlCQUF5QjtFQUN6QixnQkFBZ0I7RUFDaEIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsY0FBYztFQUNkLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGlCQUFpQjtBQUNuQjs7QUFFQTtFQUNFLGNBQWM7RUFDZCxVQUFVO0VBQ1YsV0FBVztFQUNYLFVBQVU7RUFDVixTQUFTO0VBQ1Qsa0JBQWtCO0VBQ2xCLGdDQUFnQztFQUNoQyxZQUFZO0VBQ1osaUJBQWlCO0VBQ2pCLHVEQUF1RDtBQUN6RDs7QUFFQTtFQUNFLHdDQUF3QztFQUN4QyxtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxVQUFVO0VBQ1Ysc0JBQXNCO0VBQ3RCLDBDQUEwQztBQUM1Qzs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLDZEQUE2RDtFQUM3RCwrQ0FBK0M7QUFDakQ7O0FBRUE7RUFDRSw2REFBNkQ7RUFDN0QsZ0RBQWdEO0FBQ2xEOztBQUVBO0VBQ0U7SUFDRSxZQUFZO0lBQ1osc0JBQXNCO0VBQ3hCOztFQUVBO0lBQ0UsVUFBVTtJQUNWLG1CQUFtQjtFQUNyQjtBQUNGOztBQUVBO0VBQ0UsaUJBQWlCO0VBQ2pCLG1DQUFtQztBQUNyQzs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsK0JBQStCO0VBQy9CLG1CQUFtQjtFQUNuQix3QkFBd0I7RUFDeEIsZ0NBQWdDO0VBQ2hDLGlCQUFpQjtFQUNqQixpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRTtJQUNFLHFFQUFxRTtFQUN2RTs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGtCQUFrQjtJQUNsQixtQkFBbUI7RUFDckI7O0VBRUE7SUFDRSxnREFBZ0Q7SUFDaEQsY0FBYztFQUNoQjs7RUFFQTtJQUNFLG1CQUFtQjtJQUNuQixXQUFXO0lBQ1gsb0JBQW9CO0VBQ3RCOztFQUVBO0lBQ0UsY0FBYztJQUNkLFdBQVc7SUFDWCxpQkFBaUI7RUFDbkI7O0VBRUE7SUFDRSxjQUFjO0lBQ2QsV0FBVztJQUNYLG1CQUFtQjtFQUNyQjs7RUFFQTtJQUNFLGFBQWE7SUFDYixrQkFBa0I7RUFDcEI7QUFDRjs7QUFFQTtFQUNFOzs7SUFHRSxnQ0FBZ0M7SUFDaEMscUNBQXFDO0lBQ3JDLHVDQUF1QztJQUN2QyxzQ0FBc0M7RUFDeEM7QUFDRlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCI6cm9vdCB7XFxyXFxuICBjb2xvci1zY2hlbWU6IGxpZ2h0O1xcclxcblxcclxcbiAgLS1wYWdlLWJnOiAjZWVmMmZmO1xcclxcbiAgLS1zdXJmYWNlOiAjZmZmO1xcclxcbiAgLS1zdXJmYWNlLW11dGVkOiAjZjhmYWZjO1xcclxcbiAgLS10ZXh0OiAjMTcyMDMzO1xcclxcbiAgLS10ZXh0LW11dGVkOiAjNjQ3NDhiO1xcclxcbiAgLS1ib3JkZXI6ICNlMmU4ZjA7XFxyXFxuICAtLWFjY2VudDogIzRmNDZlNTtcXHJcXG4gIC0tdGVhbS1vbmU6ICMwNTk2Njk7XFxyXFxuICAtLXRlYW0tdHdvOiAjMjU2M2ViO1xcclxcbiAgLS1wbGF5Z3JvdW5kLXNpemU6IDg7XFxyXFxuICAtLXNpemUtd2l0aC10cmF5czogMTI7XFxyXFxuICAtLWNlbGwtc2l6ZTogY2xhbXAoMTZweCwgY2FsYygoMTAwdncgLSAyODBweCkgLyB2YXIoLS1zaXplLXdpdGgtdHJheXMpKSwgNDJweCk7XFxyXFxufVxcclxcblxcclxcbioge1xcclxcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSB7XFxyXFxuICBtaW4td2lkdGg6IDI4MHB4O1xcclxcbiAgbWluLWhlaWdodDogMTAwdmg7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBwYWRkaW5nOiBjbGFtcCgxNnB4LCA0dncsIDQ4cHgpO1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgZm9udC1mYW1pbHk6IEludGVyLCB1aS1zYW5zLXNlcmlmLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgXFxcIlNlZ29lIFVJXFxcIiwgc2Fucy1zZXJpZjtcXHJcXG4gIGJhY2tncm91bmQ6XFxyXFxuICAgIHJhZGlhbC1ncmFkaWVudChlbGxpcHNlIGF0IDEyJSAwJSwgcmdiKDE5OSAyMTAgMjU0IC8gNjUlKSwgdHJhbnNwYXJlbnQgNDIlKSxcXHJcXG4gICAgbGluZWFyLWdyYWRpZW50KDE0NWRlZywgI2Y4ZmFmYywgdmFyKC0tcGFnZS1iZykpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGlkZSB7XFxyXFxuICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XFxyXFxufVxcclxcblxcclxcbmJvZHkgPiAubWFpbiB7XFxyXFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XFxyXFxuICB3aWR0aDogbWluKDEwMCUsIDEwNDBweCk7XFxyXFxuICBtYXJnaW46IDAgYXV0bztcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCByZ2IoMjU1IDI1NSAyNTUgLyA4MCUpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMjhweDtcXHJcXG4gIGJhY2tncm91bmQ6IHJnYigyNTUgMjU1IDI1NSAvIDg4JSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDI0cHggNzBweCByZ2IoMzAgNDEgNTkgLyAxMiUpO1xcclxcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE2cHgpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xcclxcbiAgZ2FwOiAyMHB4O1xcclxcbiAgbWFyZ2luOiAwIDAgMjRweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1kZXNjciB7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IGNsYW1wKDJyZW0sIDV2dywgM3JlbSk7XFxyXFxuICBmb250LXdlaWdodDogODAwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjA2ZW07XFxyXFxuICBsaW5lLWhlaWdodDogMTtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBmbGV4OiAwIDAgNDZweDtcXHJcXG4gIHdpZHRoOiA0NnB4O1xcclxcbiAgaGVpZ2h0OiA0NnB4O1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxNXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDNweCA4cHggcmdiKDE1IDIzIDQyIC8gNSUpO1xcclxcbiAgZm9udC1zaXplOiAxOHB4O1xcclxcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xcclxcbiAgdHJhbnNpdGlvbjogY29sb3IgMTYwbXMgZWFzZSwgYm9yZGVyLWNvbG9yIDE2MG1zIGVhc2UsIHRyYW5zZm9ybSAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjYzdkMmZlO1xcclxcbiAgY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyB7XFxyXFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxyXFxuICB6LWluZGV4OiA1O1xcclxcbiAgdG9wOiA5OHB4O1xcclxcbiAgcmlnaHQ6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgd2lkdGg6IG1pbigzNDBweCwgY2FsYygxMDAlIC0gNDRweCkpO1xcclxcbiAgZ2FwOiAxNnB4O1xcclxcbiAgcGFkZGluZzogMjBweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDE4cHggNTBweCByZ2IoMTUgMjMgNDIgLyAxOCUpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MtY2xvc2UsXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWdyaWQ7XFxyXFxuICB3aWR0aDogMzhweDtcXHJcXG4gIGhlaWdodDogMzhweDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM4cHg7XFxyXFxuICBwYWRkaW5nOiAwO1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDE2cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSB7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZTpkaXNhYmxlZCB7XFxyXFxuICBvcGFjaXR5OiAwLjU1O1xcclxcbiAgY3Vyc29yOiBub3QtYWxsb3dlZDtcXHJcXG4gIHRyYW5zZm9ybTogbm9uZTtcXHJcXG4gIGJveC1zaGFkb3c6IG5vbmU7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyBbaGVhZGVyLXNldHRpbmdzLWlucHV0c10ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIGF1dG87XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgZ2FwOiAxMnB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLWlucHV0LWxhYmVsIHtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLW5vdGUsXFxyXFxuLnNldHRpbmdzLWVycm9yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IDAuNzhyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS41O1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3Mtbm90ZSB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1lcnJvciB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplIHtcXHJcXG4gIHdpZHRoOiAxMDAlO1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTJweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemU6ZGlzYWJsZWQge1xcclxcbiAgb3BhY2l0eTogMC42NTtcXHJcXG4gIGN1cnNvcjogbm90LWFsbG93ZWQ7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDI1JSk7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbltjb250YWluZXItc3RhdF0ge1xcclxcbiAgbWFyZ2luLWJvdHRvbTogMTRweDtcXHJcXG59XFxyXFxuXFxyXFxuI3N0ZXAtY291bnQge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XFxyXFxuICBtaW4taGVpZ2h0OiAzNHB4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIHBhZGRpbmc6IDAgMTNweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiA5OTlweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjg1cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG4gIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItYnRuIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBmbGV4LXdyYXA6IHdyYXA7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDEwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyOHB4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b24ge1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTdweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxM3B4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDJweCA1cHggcmdiKDE1IDIzIDQyIC8gNCUpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG4gIGZvbnQtc2l6ZTogMC44MnJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4wNDVlbTtcXHJcXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNjBtcyBlYXNlLCBib3gtc2hhZG93IDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmZvY3VzLXZpc2libGUsXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuOmZvY3VzLXZpc2libGUsXFxyXFxuLnBvcHVwLXNldHRpbmdzIGE6Zm9jdXMtdmlzaWJsZSB7XFxyXFxuICBvdXRsaW5lOiAzcHggc29saWQgcmdiKDk5IDEwMiAyNDEgLyA0NSUpO1xcclxcbiAgb3V0bGluZS1vZmZzZXQ6IDNweDtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmhvdmVyIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgN3B4IDE2cHggcmdiKDE1IDIzIDQyIC8gMTAlKTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmFjdGl2ZSB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XFxyXFxufVxcclxcblxcclxcbi5zdGVwLWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4ge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjMDU5NjY5O1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiAjMDU5NjY5O1xcclxcbn1cXHJcXG5cXHJcXG4uc3RhcnQtYnRuLmFjdGl2YXRlZCB7XFxyXFxuICBib3JkZXItY29sb3I6ICNlYTU4MGM7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWE1ODBjO1xcclxcbiAgYm94LXNoYWRvdzogMCAwIDAgNHB4IHJnYigyMzQgODggMTIgLyAxNSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uc3RvcC1idG46aG92ZXIge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjY2JkNWUxO1xcclxcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0biB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNmZWNhY2E7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLW1haW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogbWlubWF4KDAsIDFmcikgbWF4LWNvbnRlbnQgbWlubWF4KDAsIDFmcik7XFxyXFxuICBhbGlnbi1pdGVtczogc3RhcnQ7XFxyXFxuICBnYXA6IGNsYW1wKDEycHgsIDN2dywgMzJweCk7XFxyXFxuICBtYXJnaW4tYm90dG9tOiA0MHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIHZhcigtLWNlbGwtc2l6ZSkpO1xcclxcbiAgZ3JpZC1hdXRvLXJvd3M6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBhbGlnbi1jb250ZW50OiBzdGFydDtcXHJcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcclxcbiAgZ2FwOiA4cHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZzo6YmVmb3JlIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuN3JlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4xZW07XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMSB7XFxyXFxuICBncmlkLWNvbHVtbjogMTtcXHJcXG4gIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTE6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAxXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIHdpZHRoOiBtYXgtY29udGVudDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMXB4O1xcclxcbiAgYmFja2dyb3VuZDogI2ZmZjtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMTJweCAzMHB4IHJnYigxNSAyMyA0MiAvIDklKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyb3AtdGFyZ2V0LXJvdyB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgd2lkdGg6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBoZWlnaHQ6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQ6aG92ZXIge1xcclxcbiAgYmFja2dyb3VuZDogI2VlZjJmZjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAzO1xcclxcbiAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yOjpiZWZvcmUge1xcclxcbiAgY29udGVudDogXFxcIlRFQU0gMlxcXCI7XFxyXFxufVxcclxcblxcclxcbi5kcmFnIHtcXHJcXG4gIGRpc3BsYXk6IGJsb2NrO1xcclxcbiAgd2lkdGg6IDc0JTtcXHJcXG4gIGhlaWdodDogNzQlO1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIGJvcmRlcjogMDtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXHJcXG4gIGFuaW1hdGlvbjogYXBwZWFyIDE4MG1zIGVhc2Utb3V0O1xcclxcbiAgY3Vyc29yOiBncmFiO1xcclxcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTQwbXMgZWFzZSwgYm94LXNoYWRvdyAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpob3ZlciB7XFxyXFxuICB6LWluZGV4OiAxO1xcclxcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgNXB4IDEycHggcmdiKDE1IDIzIDQyIC8gMjIlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6YWN0aXZlIHtcXHJcXG4gIGN1cnNvcjogZ3JhYmJpbmc7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0xIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICMzNGQzOTksIHZhcigtLXRlYW0tb25lKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDQgMTIwIDg3IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTIge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzYwYTVmYSwgdmFyKC0tdGVhbS10d28pKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoMjkgNzggMjE2IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuQGtleWZyYW1lcyBhcHBlYXIge1xcclxcbiAgZnJvbSB7XFxyXFxuICAgIG9wYWNpdHk6IDAuNDtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgwLjgyKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIHRvIHtcXHJcXG4gICAgb3BhY2l0eTogMTtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxKTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciB7XFxyXFxuICBwYWRkaW5nLXRvcDogMjZweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIGgyIHtcXHJcXG4gIG1hcmdpbjogMCAwIDEwcHg7XFxyXFxuICBmb250LXNpemU6IDEuMDVyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgcCB7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbiAgcGFkZGluZzogMTZweCAxOHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNzU7XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAobWF4LXdpZHRoOiA2ODBweCkge1xcclxcbiAgOnJvb3Qge1xcclxcbiAgICAtLWNlbGwtc2l6ZTogbWluKDQycHgsIGNhbGMoKDEwMHZ3IC0gNzJweCkgLyB2YXIoLS1wbGF5Z3JvdW5kLXNpemUpKSk7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5IHtcXHJcXG4gICAgcGFkZGluZzogMTJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIGJvZHkgPiAubWFpbiB7XFxyXFxuICAgIHBhZGRpbmc6IDIycHggMTZweDtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogMjJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItbWFpbiB7XFxyXFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcXHJcXG4gICAgZ2FwOiAyNHB4IDEwcHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWdyaWQge1xcclxcbiAgICBncmlkLWNvbHVtbjogMSAvIC0xO1xcclxcbiAgICBncmlkLXJvdzogMTtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBjZW50ZXI7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWRyYWcudGVhbTEge1xcclxcbiAgICBncmlkLWNvbHVtbjogMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDI7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmZvb3RlciBwIHtcXHJcXG4gICAgcGFkZGluZzogMTRweDtcXHJcXG4gICAgZm9udC1zaXplOiAwLjg0cmVtO1xcclxcbiAgfVxcclxcbn1cXHJcXG5cXHJcXG5AbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246IHJlZHVjZSkge1xcclxcbiAgKixcXHJcXG4gICo6OmJlZm9yZSxcXHJcXG4gICo6OmFmdGVyIHtcXHJcXG4gICAgc2Nyb2xsLWJlaGF2aW9yOiBhdXRvICFpbXBvcnRhbnQ7XFxyXFxuICAgIGFuaW1hdGlvbi1kdXJhdGlvbjogMC4wMW1zICFpbXBvcnRhbnQ7XFxyXFxuICAgIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IDEgIWltcG9ydGFudDtcXHJcXG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4wMW1zICFpbXBvcnRhbnQ7XFxyXFxuICB9XFxyXFxufVxcclxcblwiXSxcInNvdXJjZVJvb3RcIjpcIlwifV0pO1xuLy8gRXhwb3J0c1xuZXhwb3J0IGRlZmF1bHQgX19fQ1NTX0xPQURFUl9FWFBPUlRfX187XG4iLCJcInVzZSBzdHJpY3RcIjtcblxuLypcbiAgTUlUIExpY2Vuc2UgaHR0cDovL3d3dy5vcGVuc291cmNlLm9yZy9saWNlbnNlcy9taXQtbGljZW5zZS5waHBcbiAgQXV0aG9yIFRvYmlhcyBLb3BwZXJzIEBzb2tyYVxuKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcpIHtcbiAgdmFyIGxpc3QgPSBbXTtcblxuICAvLyByZXR1cm4gdGhlIGxpc3Qgb2YgbW9kdWxlcyBhcyBjc3Mgc3RyaW5nXG4gIGxpc3QudG9TdHJpbmcgPSBmdW5jdGlvbiB0b1N0cmluZygpIHtcbiAgICByZXR1cm4gdGhpcy5tYXAoZnVuY3Rpb24gKGl0ZW0pIHtcbiAgICAgIHZhciBjb250ZW50ID0gXCJcIjtcbiAgICAgIHZhciBuZWVkTGF5ZXIgPSB0eXBlb2YgaXRlbVs1XSAhPT0gXCJ1bmRlZmluZWRcIjtcbiAgICAgIGlmIChpdGVtWzRdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChpdGVtWzRdLCBcIikge1wiKTtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzJdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJAbWVkaWEgXCIuY29uY2F0KGl0ZW1bMl0sIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJAbGF5ZXJcIi5jb25jYXQoaXRlbVs1XS5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KGl0ZW1bNV0pIDogXCJcIiwgXCIge1wiKTtcbiAgICAgIH1cbiAgICAgIGNvbnRlbnQgKz0gY3NzV2l0aE1hcHBpbmdUb1N0cmluZyhpdGVtKTtcbiAgICAgIGlmIChuZWVkTGF5ZXIpIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzJdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGNvbnRlbnQ7XG4gICAgfSkuam9pbihcIlwiKTtcbiAgfTtcblxuICAvLyBpbXBvcnQgYSBsaXN0IG9mIG1vZHVsZXMgaW50byB0aGUgbGlzdFxuICBsaXN0LmkgPSBmdW5jdGlvbiBpKG1vZHVsZXMsIG1lZGlhLCBkZWR1cGUsIHN1cHBvcnRzLCBsYXllcikge1xuICAgIGlmICh0eXBlb2YgbW9kdWxlcyA9PT0gXCJzdHJpbmdcIikge1xuICAgICAgbW9kdWxlcyA9IFtbbnVsbCwgbW9kdWxlcywgdW5kZWZpbmVkXV07XG4gICAgfVxuICAgIHZhciBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzID0ge307XG4gICAgaWYgKGRlZHVwZSkge1xuICAgICAgZm9yICh2YXIgayA9IDA7IGsgPCB0aGlzLmxlbmd0aDsgaysrKSB7XG4gICAgICAgIHZhciBpZCA9IHRoaXNba11bMF07XG4gICAgICAgIGlmIChpZCAhPSBudWxsKSB7XG4gICAgICAgICAgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpZF0gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAodmFyIF9rID0gMDsgX2sgPCBtb2R1bGVzLmxlbmd0aDsgX2srKykge1xuICAgICAgdmFyIGl0ZW0gPSBbXS5jb25jYXQobW9kdWxlc1tfa10pO1xuICAgICAgaWYgKGRlZHVwZSAmJiBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzW2l0ZW1bMF1dKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKHR5cGVvZiBsYXllciAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICBpZiAodHlwZW9mIGl0ZW1bNV0gPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICBpdGVtWzVdID0gbGF5ZXI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzVdID0gbGF5ZXI7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChtZWRpYSkge1xuICAgICAgICBpZiAoIWl0ZW1bMl0pIHtcbiAgICAgICAgICBpdGVtWzJdID0gbWVkaWE7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoc3VwcG9ydHMpIHtcbiAgICAgICAgaWYgKCFpdGVtWzRdKSB7XG4gICAgICAgICAgaXRlbVs0XSA9IFwiXCIuY29uY2F0KHN1cHBvcnRzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChpdGVtWzRdLCBcIikge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bNF0gPSBzdXBwb3J0cztcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgbGlzdC5wdXNoKGl0ZW0pO1xuICAgIH1cbiAgfTtcbiAgcmV0dXJuIGxpc3Q7XG59OyIsIlwidXNlIHN0cmljdFwiO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdGVtKSB7XG4gIHZhciBjb250ZW50ID0gaXRlbVsxXTtcbiAgdmFyIGNzc01hcHBpbmcgPSBpdGVtWzNdO1xuICBpZiAoIWNzc01hcHBpbmcpIHtcbiAgICByZXR1cm4gY29udGVudDtcbiAgfVxuICBpZiAodHlwZW9mIGJ0b2EgPT09IFwiZnVuY3Rpb25cIikge1xuICAgIHZhciBiYXNlNjQgPSBidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShjc3NNYXBwaW5nKSkpKTtcbiAgICB2YXIgZGF0YSA9IFwic291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247Y2hhcnNldD11dGYtODtiYXNlNjQsXCIuY29uY2F0KGJhc2U2NCk7XG4gICAgdmFyIHNvdXJjZU1hcHBpbmcgPSBcIi8qIyBcIi5jb25jYXQoZGF0YSwgXCIgKi9cIik7XG4gICAgdmFyIHNvdXJjZVVSTHMgPSBjc3NNYXBwaW5nLnNvdXJjZXMubWFwKGZ1bmN0aW9uIChzb3VyY2UpIHtcbiAgICAgIHJldHVybiBcIi8qIyBzb3VyY2VVUkw9XCIuY29uY2F0KGNzc01hcHBpbmcuc291cmNlUm9vdCB8fCBcIlwiKS5jb25jYXQoc291cmNlLCBcIiAqL1wiKTtcbiAgICB9KTtcbiAgICByZXR1cm4gW2NvbnRlbnRdLmNvbmNhdChzb3VyY2VVUkxzKS5jb25jYXQoW3NvdXJjZU1hcHBpbmddKS5qb2luKFwiXFxuXCIpO1xuICB9XG4gIHJldHVybiBbY29udGVudF0uam9pbihcIlxcblwiKTtcbn07IiwiXG4gICAgICBpbXBvcnQgQVBJIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5qZWN0U3R5bGVzSW50b1N0eWxlVGFnLmpzXCI7XG4gICAgICBpbXBvcnQgZG9tQVBJIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRGbiBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydEJ5U2VsZWN0b3IuanNcIjtcbiAgICAgIGltcG9ydCBzZXRBdHRyaWJ1dGVzIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0U3R5bGVFbGVtZW50IGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzXCI7XG4gICAgICBpbXBvcnQgc3R5bGVUYWdUcmFuc2Zvcm1GbiBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlVGFnVHJhbnNmb3JtLmpzXCI7XG4gICAgICBpbXBvcnQgY29udGVudCwgKiBhcyBuYW1lZEV4cG9ydCBmcm9tIFwiISEuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3N0eWxlLmNzc1wiO1xuICAgICAgXG4gICAgICBcblxudmFyIG9wdGlvbnMgPSB7fTtcblxub3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybSA9IHN0eWxlVGFnVHJhbnNmb3JtRm47XG5vcHRpb25zLnNldEF0dHJpYnV0ZXMgPSBzZXRBdHRyaWJ1dGVzO1xuXG4gICAgICBvcHRpb25zLmluc2VydCA9IGluc2VydEZuLmJpbmQobnVsbCwgXCJoZWFkXCIpO1xuICAgIFxub3B0aW9ucy5kb21BUEkgPSBkb21BUEk7XG5vcHRpb25zLmluc2VydFN0eWxlRWxlbWVudCA9IGluc2VydFN0eWxlRWxlbWVudDtcblxudmFyIHVwZGF0ZSA9IEFQSShjb250ZW50LCBvcHRpb25zKTtcblxuXG5cbmV4cG9ydCAqIGZyb20gXCIhIS4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGUuY3NzXCI7XG4gICAgICAgZXhwb3J0IGRlZmF1bHQgY29udGVudCAmJiBjb250ZW50LmxvY2FscyA/IGNvbnRlbnQubG9jYWxzIDogdW5kZWZpbmVkO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBzdHlsZXNJbkRPTSA9IFtdO1xuXG5mdW5jdGlvbiBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKSB7XG4gIHZhciByZXN1bHQgPSAtMTtcblxuICBmb3IgKHZhciBpID0gMDsgaSA8IHN0eWxlc0luRE9NLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHN0eWxlc0luRE9NW2ldLmlkZW50aWZpZXIgPT09IGlkZW50aWZpZXIpIHtcbiAgICAgIHJlc3VsdCA9IGk7XG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG5mdW5jdGlvbiBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucykge1xuICB2YXIgaWRDb3VudE1hcCA9IHt9O1xuICB2YXIgaWRlbnRpZmllcnMgPSBbXTtcblxuICBmb3IgKHZhciBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICB2YXIgaXRlbSA9IGxpc3RbaV07XG4gICAgdmFyIGlkID0gb3B0aW9ucy5iYXNlID8gaXRlbVswXSArIG9wdGlvbnMuYmFzZSA6IGl0ZW1bMF07XG4gICAgdmFyIGNvdW50ID0gaWRDb3VudE1hcFtpZF0gfHwgMDtcbiAgICB2YXIgaWRlbnRpZmllciA9IFwiXCIuY29uY2F0KGlkLCBcIiBcIikuY29uY2F0KGNvdW50KTtcbiAgICBpZENvdW50TWFwW2lkXSA9IGNvdW50ICsgMTtcbiAgICB2YXIgaW5kZXhCeUlkZW50aWZpZXIgPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICB2YXIgb2JqID0ge1xuICAgICAgY3NzOiBpdGVtWzFdLFxuICAgICAgbWVkaWE6IGl0ZW1bMl0sXG4gICAgICBzb3VyY2VNYXA6IGl0ZW1bM10sXG4gICAgICBzdXBwb3J0czogaXRlbVs0XSxcbiAgICAgIGxheWVyOiBpdGVtWzVdXG4gICAgfTtcblxuICAgIGlmIChpbmRleEJ5SWRlbnRpZmllciAhPT0gLTEpIHtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS5yZWZlcmVuY2VzKys7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0udXBkYXRlcihvYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICB2YXIgdXBkYXRlciA9IGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpO1xuICAgICAgb3B0aW9ucy5ieUluZGV4ID0gaTtcbiAgICAgIHN0eWxlc0luRE9NLnNwbGljZShpLCAwLCB7XG4gICAgICAgIGlkZW50aWZpZXI6IGlkZW50aWZpZXIsXG4gICAgICAgIHVwZGF0ZXI6IHVwZGF0ZXIsXG4gICAgICAgIHJlZmVyZW5jZXM6IDFcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlkZW50aWZpZXJzLnB1c2goaWRlbnRpZmllcik7XG4gIH1cblxuICByZXR1cm4gaWRlbnRpZmllcnM7XG59XG5cbmZ1bmN0aW9uIGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpIHtcbiAgdmFyIGFwaSA9IG9wdGlvbnMuZG9tQVBJKG9wdGlvbnMpO1xuICBhcGkudXBkYXRlKG9iaik7XG5cbiAgdmFyIHVwZGF0ZXIgPSBmdW5jdGlvbiB1cGRhdGVyKG5ld09iaikge1xuICAgIGlmIChuZXdPYmopIHtcbiAgICAgIGlmIChuZXdPYmouY3NzID09PSBvYmouY3NzICYmIG5ld09iai5tZWRpYSA9PT0gb2JqLm1lZGlhICYmIG5ld09iai5zb3VyY2VNYXAgPT09IG9iai5zb3VyY2VNYXAgJiYgbmV3T2JqLnN1cHBvcnRzID09PSBvYmouc3VwcG9ydHMgJiYgbmV3T2JqLmxheWVyID09PSBvYmoubGF5ZXIpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBhcGkudXBkYXRlKG9iaiA9IG5ld09iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFwaS5yZW1vdmUoKTtcbiAgICB9XG4gIH07XG5cbiAgcmV0dXJuIHVwZGF0ZXI7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGxpc3QsIG9wdGlvbnMpIHtcbiAgb3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG4gIGxpc3QgPSBsaXN0IHx8IFtdO1xuICB2YXIgbGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpO1xuICByZXR1cm4gZnVuY3Rpb24gdXBkYXRlKG5ld0xpc3QpIHtcbiAgICBuZXdMaXN0ID0gbmV3TGlzdCB8fCBbXTtcblxuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB2YXIgaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tpXTtcbiAgICAgIHZhciBpbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhdLnJlZmVyZW5jZXMtLTtcbiAgICB9XG5cbiAgICB2YXIgbmV3TGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKG5ld0xpc3QsIG9wdGlvbnMpO1xuXG4gICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IF9pKyspIHtcbiAgICAgIHZhciBfaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tfaV07XG5cbiAgICAgIHZhciBfaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihfaWRlbnRpZmllcik7XG5cbiAgICAgIGlmIChzdHlsZXNJbkRPTVtfaW5kZXhdLnJlZmVyZW5jZXMgPT09IDApIHtcbiAgICAgICAgc3R5bGVzSW5ET01bX2luZGV4XS51cGRhdGVyKCk7XG5cbiAgICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKF9pbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgbGFzdElkZW50aWZpZXJzID0gbmV3TGFzdElkZW50aWZpZXJzO1xuICB9O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIG1lbW8gPSB7fTtcbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuXG5mdW5jdGlvbiBnZXRUYXJnZXQodGFyZ2V0KSB7XG4gIGlmICh0eXBlb2YgbWVtb1t0YXJnZXRdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgdmFyIHN0eWxlVGFyZ2V0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0YXJnZXQpOyAvLyBTcGVjaWFsIGNhc2UgdG8gcmV0dXJuIGhlYWQgb2YgaWZyYW1lIGluc3RlYWQgb2YgaWZyYW1lIGl0c2VsZlxuXG4gICAgaWYgKHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCAmJiBzdHlsZVRhcmdldCBpbnN0YW5jZW9mIHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gVGhpcyB3aWxsIHRocm93IGFuIGV4Y2VwdGlvbiBpZiBhY2Nlc3MgdG8gaWZyYW1lIGlzIGJsb2NrZWRcbiAgICAgICAgLy8gZHVlIHRvIGNyb3NzLW9yaWdpbiByZXN0cmljdGlvbnNcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBzdHlsZVRhcmdldC5jb250ZW50RG9jdW1lbnQuaGVhZDtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gaXN0YW5idWwgaWdub3JlIG5leHRcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cblxuICAgIG1lbW9bdGFyZ2V0XSA9IHN0eWxlVGFyZ2V0O1xuICB9XG5cbiAgcmV0dXJuIG1lbW9bdGFyZ2V0XTtcbn1cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuXG5cbmZ1bmN0aW9uIGluc2VydEJ5U2VsZWN0b3IoaW5zZXJ0LCBzdHlsZSkge1xuICB2YXIgdGFyZ2V0ID0gZ2V0VGFyZ2V0KGluc2VydCk7XG5cbiAgaWYgKCF0YXJnZXQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJDb3VsZG4ndCBmaW5kIGEgc3R5bGUgdGFyZ2V0LiBUaGlzIHByb2JhYmx5IG1lYW5zIHRoYXQgdGhlIHZhbHVlIGZvciB0aGUgJ2luc2VydCcgcGFyYW1ldGVyIGlzIGludmFsaWQuXCIpO1xuICB9XG5cbiAgdGFyZ2V0LmFwcGVuZENoaWxkKHN0eWxlKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRCeVNlbGVjdG9yOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKSB7XG4gIHZhciBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuICBvcHRpb25zLnNldEF0dHJpYnV0ZXMoZWxlbWVudCwgb3B0aW9ucy5hdHRyaWJ1dGVzKTtcbiAgb3B0aW9ucy5pbnNlcnQoZWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0U3R5bGVFbGVtZW50OyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcyhzdHlsZUVsZW1lbnQpIHtcbiAgdmFyIG5vbmNlID0gdHlwZW9mIF9fd2VicGFja19ub25jZV9fICE9PSBcInVuZGVmaW5lZFwiID8gX193ZWJwYWNrX25vbmNlX18gOiBudWxsO1xuXG4gIGlmIChub25jZSkge1xuICAgIHN0eWxlRWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJub25jZVwiLCBub25jZSk7XG4gIH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXM7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopIHtcbiAgdmFyIGNzcyA9IFwiXCI7XG5cbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KG9iai5zdXBwb3J0cywgXCIpIHtcIik7XG4gIH1cblxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwiQG1lZGlhIFwiLmNvbmNhdChvYmoubWVkaWEsIFwiIHtcIik7XG4gIH1cblxuICB2YXIgbmVlZExheWVyID0gdHlwZW9mIG9iai5sYXllciAhPT0gXCJ1bmRlZmluZWRcIjtcblxuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwiQGxheWVyXCIuY29uY2F0KG9iai5sYXllci5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KG9iai5sYXllcikgOiBcIlwiLCBcIiB7XCIpO1xuICB9XG5cbiAgY3NzICs9IG9iai5jc3M7XG5cbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuXG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cblxuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG5cbiAgdmFyIHNvdXJjZU1hcCA9IG9iai5zb3VyY2VNYXA7XG5cbiAgaWYgKHNvdXJjZU1hcCAmJiB0eXBlb2YgYnRvYSAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgIGNzcyArPSBcIlxcbi8qIyBzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtiYXNlNjQsXCIuY29uY2F0KGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KHNvdXJjZU1hcCkpKSksIFwiICovXCIpO1xuICB9IC8vIEZvciBvbGQgSUVcblxuICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgICovXG5cblxuICBvcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xufVxuXG5mdW5jdGlvbiByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KSB7XG4gIC8vIGlzdGFuYnVsIGlnbm9yZSBpZlxuICBpZiAoc3R5bGVFbGVtZW50LnBhcmVudE5vZGUgPT09IG51bGwpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBzdHlsZUVsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQpO1xufVxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5cblxuZnVuY3Rpb24gZG9tQVBJKG9wdGlvbnMpIHtcbiAgdmFyIHN0eWxlRWxlbWVudCA9IG9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpO1xuICByZXR1cm4ge1xuICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKG9iaikge1xuICAgICAgYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopO1xuICAgIH0sXG4gICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7XG4gICAgICByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KTtcbiAgICB9XG4gIH07XG59XG5cbm1vZHVsZS5leHBvcnRzID0gZG9tQVBJOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50KSB7XG4gIGlmIChzdHlsZUVsZW1lbnQuc3R5bGVTaGVldCkge1xuICAgIHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0LmNzc1RleHQgPSBjc3M7XG4gIH0gZWxzZSB7XG4gICAgd2hpbGUgKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKSB7XG4gICAgICBzdHlsZUVsZW1lbnQucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpO1xuICAgIH1cblxuICAgIHN0eWxlRWxlbWVudC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShjc3MpKTtcbiAgfVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHN0eWxlVGFnVHJhbnNmb3JtOyIsImltcG9ydCAnLi9zdHlsZS5jc3MnO1xyXG5pbXBvcnQgUGxheWdyb3VuZCBmcm9tICcuL21vZHVsZXMvcGxheWdyb3VuZC5qcyc7XHJcbmltcG9ydCBEcmFnSXRlbXMgZnJvbSAnLi9tb2R1bGVzL2RyYWdJdGVtcy5qcyc7XHJcbmltcG9ydCBTdG9yYWdlIGZyb20gJy4vbW9kdWxlcy9zdG9yYWdlLmpzJztcclxuaW1wb3J0IHBvcHVsYXRlIGZyb20gJy4vbW9kdWxlcy9wb3B1bGF0ZS5qcyc7XHJcbmltcG9ydCBjYWxjUGxheWdyb3VuZCBmcm9tICcuL21vZHVsZXMvbG9naWMuanMnO1xyXG5cclxuY29uc3Qgc3RvcmFnZSA9IG5ldyBTdG9yYWdlKCk7XHJcbmNvbnN0IERFRkFVTFRfUExBWUdST1VORF9TSVpFID0gODtcclxubGV0IHBsYXlncm91bmRTaXplID0gc3RvcmFnZS5sb2FkU2l6ZSgpO1xyXG5pZiAocGxheWdyb3VuZFNpemUgPT09IG51bGwpIHtcclxuICBwbGF5Z3JvdW5kU2l6ZSA9IERFRkFVTFRfUExBWUdST1VORF9TSVpFO1xyXG59XHJcbmxldCByZWZyZXNoSW50ZXJ2YWxJZDtcclxubGV0IHN0ZXBDb3VudCA9IDA7XHJcbmxldCBnYW1lU3RhcnRlZCA9IHN0b3JhZ2UuaXNHYW1lU3RhcnRlZCgpO1xyXG5cclxuY29uc3Qgc3luY0JvYXJkU2l6aW5nID0gKCkgPT4ge1xyXG4gIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1wbGF5Z3JvdW5kLXNpemUnLCBTdHJpbmcocGxheWdyb3VuZFNpemUpKTtcclxuICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkoJy0tc2l6ZS13aXRoLXRyYXlzJywgU3RyaW5nKHBsYXlncm91bmRTaXplICsgNCkpO1xyXG59O1xyXG5cclxuc3luY0JvYXJkU2l6aW5nKCk7XHJcblxyXG5jb25zdCBwbGF5Z3JvdW5kID0gbmV3IFBsYXlncm91bmQocGxheWdyb3VuZFNpemUsIHBsYXlncm91bmRTaXplKTtcclxuXHJcbmNvbnN0IHN0ZXBDb3VudERPTSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNzdGVwLWNvdW50Jyk7XHJcblxyXG5jb25zdCBkYXRhID0gc3RvcmFnZS5sb2FkKCk7XHJcbnBsYXlncm91bmQubG9hZChkYXRhKTtcclxucGxheWdyb3VuZC5zaG93R3JpZCgpO1xyXG5cclxuY29uc3QgZHJhZ0l0ZW1zID0gbmV3IERyYWdJdGVtcygpO1xyXG5cclxucG9wdWxhdGUocGxheWdyb3VuZCwgZHJhZ0l0ZW1zKTtcclxuXHJcbmNvbnN0IHN5bmNUZWFtQ2VsbHMgPSAoKSA9PiB7XHJcbiAgWzEsIDJdLmZvckVhY2goKHZhbHVlKSA9PiB7XHJcbiAgICBsZXQgdHJheUNvdW50ID0gZHJhZ0l0ZW1zLml0ZW1zLmZpbHRlcigoaXRlbSkgPT4gaXRlbS54ID09PSAtMVxyXG4gICAgICAmJiBpdGVtLnkgPT09IC0xICYmIGl0ZW0udmFsdWUgPT09IHZhbHVlKS5sZW5ndGg7XHJcbiAgICBjb25zdCByZXF1aXJlZFRyYXlDb3VudCA9IE1hdGgubWF4KDAsIHBsYXlncm91bmRTaXplIC0gcGxheWdyb3VuZC5nZXRDb3VudCh2YWx1ZSkpO1xyXG5cclxuICAgIHdoaWxlICh0cmF5Q291bnQgPiByZXF1aXJlZFRyYXlDb3VudCkge1xyXG4gICAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgLTEsIC0xKTtcclxuICAgICAgdHJheUNvdW50IC09IDE7XHJcbiAgICB9XHJcblxyXG4gICAgd2hpbGUgKHRyYXlDb3VudCA8IHJlcXVpcmVkVHJheUNvdW50KSB7XHJcbiAgICAgIGNvbnN0IGlkID0gZHJhZ0l0ZW1zLmFkZCgtMSwgLTEsIHZhbHVlKTtcclxuICAgICAgZHJhZ0l0ZW1zLnNob3coaWQsIC0xLCAtMSk7XHJcbiAgICAgIHRyYXlDb3VudCArPSAxO1xyXG4gICAgfVxyXG4gIH0pO1xyXG59O1xyXG5cclxuc3luY1RlYW1DZWxscygpO1xyXG5cclxuY29uc3QgcGxheWdyb3VuZFNpemVJbnB1dCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwbGF5Z3JvdW5kU2l6ZScpO1xyXG5jb25zdCBwbGF5Z3JvdW5kU2l6ZU5vdGUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjcGxheWdyb3VuZC1zaXplLW5vdGUnKTtcclxuY29uc3QgcGxheWdyb3VuZFNpemVFcnJvciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwbGF5Z3JvdW5kLXNpemUtZXJyb3InKTtcclxuY29uc3Qgc2V0dGluZ3NTYXZlQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLXNldHRpbmdzLXNhdmUnKTtcclxuY29uc3QgcG9wdXBTZXR0aW5ncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wb3B1cC1zZXR0aW5ncycpO1xyXG5cclxuY29uc3QgdXBkYXRlU2V0dGluZ3NGb3JtID0gKCkgPT4ge1xyXG4gIHBsYXlncm91bmRTaXplSW5wdXQudmFsdWUgPSBTdHJpbmcocGxheWdyb3VuZFNpemUpO1xyXG4gIHBsYXlncm91bmRTaXplSW5wdXQuZGlzYWJsZWQgPSBnYW1lU3RhcnRlZDtcclxuICBzZXR0aW5nc1NhdmVCdG4uZGlzYWJsZWQgPSBnYW1lU3RhcnRlZDtcclxuICBwbGF5Z3JvdW5kU2l6ZU5vdGUudGV4dENvbnRlbnQgPSBnYW1lU3RhcnRlZFxyXG4gICAgPyAnVGhlIGdhbWUgaGFzIHN0YXJ0ZWQuIFJlc2V0IHRvIGNob29zZSBhIG5ldyBib2FyZCBzaXplLidcclxuICAgIDogJ0Nob29zZSBhIHNxdWFyZSBib2FyZCBmcm9tIDggdG8gMTYgYmVmb3JlIHN0YXJ0aW5nIHRoZSBnYW1lLic7XHJcbiAgcGxheWdyb3VuZFNpemVFcnJvci50ZXh0Q29udGVudCA9ICcnO1xyXG59O1xyXG5cclxuY29uc3QgbWFya0dhbWVTdGFydGVkID0gKCkgPT4ge1xyXG4gIGlmICghZ2FtZVN0YXJ0ZWQpIHtcclxuICAgIGdhbWVTdGFydGVkID0gdHJ1ZTtcclxuICAgIHN0b3JhZ2UubWFya0dhbWVTdGFydGVkKCk7XHJcbiAgICB1cGRhdGVTZXR0aW5nc0Zvcm0oKTtcclxuICB9XHJcbn07XHJcblxyXG51cGRhdGVTZXR0aW5nc0Zvcm0oKTtcclxuXHJcbmZ1bmN0aW9uIGFsbG93RHJvcChldikge1xyXG4gIGV2LnByZXZlbnREZWZhdWx0KCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyYWcoZXYpIHtcclxuICBldi5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndGV4dCcsIGV2LnRhcmdldC5pZCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyb3AoZXYpIHtcclxuICBldi5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICBjb25zdCBpZCA9IGV2LmRhdGFUcmFuc2Zlci5nZXREYXRhKCd0ZXh0Jyk7XHJcbiAgY29uc3QgaXRlbSA9IGRyYWdJdGVtcy5nZXRJdGVtQnlJZChpZCk7XHJcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0LmNsb3Nlc3QoJy5kcm9wLXRhcmdldCcpO1xyXG4gIGlmICghaXRlbSB8fCAhdGFyZ2V0KSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBjb25zdCBmcm9tWCA9IGl0ZW0ueDtcclxuICBjb25zdCBmcm9tWSA9IGl0ZW0ueTtcclxuICBjb25zdCB7IHZhbHVlIH0gPSBpdGVtO1xyXG4gIGNvbnN0IHRvWFkgPSB0YXJnZXQuaWQuc3BsaXQoJyAnKTsgLy8gXCJjZWxsIDEgMlwiXHJcbiAgaWYgKHRvWFlbMF0gPT09ICdjZWxsJykge1xyXG4gICAgY29uc3QgdG9YID0gcGFyc2VJbnQodG9YWVsxXSwgMTApO1xyXG4gICAgY29uc3QgdG9ZID0gcGFyc2VJbnQodG9YWVsyXSwgMTApO1xyXG5cclxuICAgIGlmIChwbGF5Z3JvdW5kLmFyclt0b1ldW3RvWF0gPiAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBwbGF5Z3JvdW5kLnNldChmcm9tWSwgZnJvbVgsIDApO1xyXG4gICAgcGxheWdyb3VuZC5zZXQodG9ZLCB0b1gsIHZhbHVlKTtcclxuXHJcbiAgICBjb25zdCBuZXdJZCA9IGRyYWdJdGVtcy5hZGQodG9ZLCB0b1gsIHZhbHVlKTtcclxuICAgIGRyYWdJdGVtcy5zaG93KG5ld0lkLCB0b1ksIHRvWCk7XHJcbiAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgZnJvbVksIGZyb21YKTtcclxuXHJcbiAgICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG4gIH1cclxufVxyXG5cclxuY29uc3QgcnVuID0gKCkgPT4ge1xyXG4gIHBsYXlncm91bmQuYXJyID0gY2FsY1BsYXlncm91bmQocGxheWdyb3VuZCkuc2xpY2UoKTtcclxuICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG5cclxuICBwb3B1bGF0ZShwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpO1xyXG5cclxuICBzdGVwQ291bnQgKz0gMTtcclxuICBzdGVwQ291bnRET00uaW5uZXJIVE1MID0gYEdlbmVyYXRpb24gOiAke3N0ZXBDb3VudH1gO1xyXG59O1xyXG5cclxuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ3N0YXJ0JywgKGV2ZW50KSA9PiB7XHJcbiAgaWYgKGV2ZW50LnRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoJ2RyYWcnKSkge1xyXG4gICAgZHJhZyhldmVudCk7XHJcbiAgfVxyXG59KTtcclxuXHJcbmNvbnN0IGRyb3BDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuY29udGFpbmVyLWdyaWQnKTtcclxuZHJvcENvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKCdkcm9wJywgZHJvcCk7XHJcbmRyb3BDb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ292ZXInLCBhbGxvd0Ryb3ApO1xyXG5cclxuY29uc3Qgc3RlcEJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5zdGVwLWJ0bicpO1xyXG5zdGVwQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIG1hcmtHYW1lU3RhcnRlZCgpO1xyXG4gIHJ1bigpO1xyXG4gIHdpbmRvdy5sb2NhdGlvbi5yZWxvYWQoKTtcclxufSk7XHJcblxyXG5jb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5zdGFydC1idG4nKTtcclxuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgbWFya0dhbWVTdGFydGVkKCk7XHJcbiAgcmVmcmVzaEludGVydmFsSWQgPSBzZXRJbnRlcnZhbChydW4sIDUwMCk7XHJcbiAgc3RhcnRCdG4uY2xhc3NMaXN0LmFkZCgnYWN0aXZhdGVkJyk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc3RvcEJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5zdG9wLWJ0bicpO1xyXG5zdG9wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gIGNsZWFySW50ZXJ2YWwocmVmcmVzaEludGVydmFsSWQpO1xyXG4gIHN0YXJ0QnRuLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2YXRlZCcpO1xyXG59KTtcclxuXHJcbmNvbnN0IHJlc2V0QnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnJlc2V0LWJ0bicpO1xyXG5yZXNldEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBzdG9yYWdlLnJlbW92ZSgpO1xyXG4gIHdpbmRvdy5sb2NhdGlvbi5yZWxvYWQoKTtcclxufSk7XHJcblxyXG5jb25zdCBzZXR0aW5nc09wZW5CdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuaGVhZGVyLXNldHRpbmdzLW9wZW4nKTtcclxuc2V0dGluZ3NPcGVuQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XHJcbiAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICB1cGRhdGVTZXR0aW5nc0Zvcm0oKTtcclxuICBwb3B1cFNldHRpbmdzLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGUnKTtcclxufSk7XHJcblxyXG5jb25zdCBzZXR0aW5nc0Nsb3NlQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLXNldHRpbmdzLWNsb3NlJyk7XHJcbnNldHRpbmdzQ2xvc2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcclxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gIHBvcHVwU2V0dGluZ3MuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZScpO1xyXG59KTtcclxuXHJcbnBsYXlncm91bmRTaXplSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XHJcbiAgcGxheWdyb3VuZFNpemVFcnJvci50ZXh0Q29udGVudCA9ICcnO1xyXG59KTtcclxuXHJcbnNldHRpbmdzU2F2ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBpZiAoZ2FtZVN0YXJ0ZWQpIHtcclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIHBsYXlncm91bmRTaXplSW5wdXQuc2V0Q3VzdG9tVmFsaWRpdHkoJycpO1xyXG4gIGlmICghcGxheWdyb3VuZFNpemVJbnB1dC5yZXBvcnRWYWxpZGl0eSgpKSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBjb25zdCBuZXdTaXplID0gcGxheWdyb3VuZFNpemVJbnB1dC52YWx1ZUFzTnVtYmVyO1xyXG4gIGNvbnN0IHRlYW1Db3VudHMgPSBbcGxheWdyb3VuZC5nZXRDb3VudCgxKSwgcGxheWdyb3VuZC5nZXRDb3VudCgyKV07XHJcbiAgY29uc3QgaGFzQ2VsbHNPdXRzaWRlTmV3U2l6ZSA9IGRyYWdJdGVtcy5pdGVtcy5zb21lKChpdGVtKSA9PiAoXHJcbiAgICBpdGVtLnggPj0gbmV3U2l6ZSB8fCBpdGVtLnkgPj0gbmV3U2l6ZVxyXG4gICkpO1xyXG4gIGlmIChoYXNDZWxsc091dHNpZGVOZXdTaXplIHx8IHRlYW1Db3VudHMuc29tZSgoY291bnQpID0+IGNvdW50ID4gbmV3U2l6ZSkpIHtcclxuICAgIHBsYXlncm91bmRTaXplRXJyb3IudGV4dENvbnRlbnQgPSAnUmVzZXQgdGhlIGJvYXJkIGJlZm9yZSByZWR1Y2luZyBpdCBiZWxvdyB0aGUgY3VycmVudCBjZWxsIHBvc2l0aW9ucy4nO1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgaWYgKG5ld1NpemUgIT09IHBsYXlncm91bmRTaXplKSB7XHJcbiAgICBwbGF5Z3JvdW5kU2l6ZSA9IG5ld1NpemU7XHJcbiAgICBzeW5jQm9hcmRTaXppbmcoKTtcclxuICAgIHBsYXlncm91bmQucmVzaXplKHBsYXlncm91bmRTaXplKTtcclxuICAgIHBsYXlncm91bmQuc2hvd0dyaWQoKTtcclxuICAgIGRyYWdJdGVtcy5pdGVtc1xyXG4gICAgICAuZmlsdGVyKChpdGVtKSA9PiBpdGVtLnggPj0gMCAmJiBpdGVtLnkgPj0gMClcclxuICAgICAgLmZvckVhY2goKGl0ZW0pID0+IGRyYWdJdGVtcy5zaG93KGl0ZW0uaWQsIGl0ZW0ueSwgaXRlbS54KSk7XHJcbiAgICBzeW5jVGVhbUNlbGxzKCk7XHJcbiAgICBzdG9yYWdlLnNhdmVTaXplKHBsYXlncm91bmRTaXplKTtcclxuICAgIHN0b3JhZ2Uuc2F2ZShwbGF5Z3JvdW5kLmFycik7XHJcbiAgfVxyXG5cclxuICBwbGF5Z3JvdW5kU2l6ZUVycm9yLnRleHRDb250ZW50ID0gJyc7XHJcbiAgcG9wdXBTZXR0aW5ncy5jbGFzc0xpc3QuYWRkKCdoaWRlJyk7XHJcbn0pO1xyXG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBEcmFnSXRlbXMge1xyXG4gIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgdGhpcy5pdGVtcyA9IFtdO1xyXG4gICAgdGhpcy5uZXh0SWQgPSAwO1xyXG4gIH1cclxuXHJcbiAgZ2V0SXRlbUJ5SWQgPSAoaWQpID0+IHtcclxuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUuaWQgPT09IGlkKTtcclxuICAgIHJldHVybiBpdGVtO1xyXG4gIH1cclxuXHJcbiAgc2hvdyA9IChpZCwgeSwgeCkgPT4ge1xyXG4gICAgbGV0IHRlYW1Db250YWluZXIgPSAnJztcclxuICAgIGNvbnN0IGRyYWdJdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICBkcmFnSXRlbS5jbGFzc0xpc3QuYWRkKCdkcmFnJyk7XHJcbiAgICBjb25zdCBpdGVtID0gdGhpcy5nZXRJdGVtQnlJZChpZCk7XHJcbiAgICBpZiAoaXRlbS52YWx1ZSA9PT0gMSkge1xyXG4gICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMSc7XHJcbiAgICAgIGRyYWdJdGVtLmNsYXNzTGlzdC5hZGQoJ2NvbG9yVGVhbTEnKTtcclxuICAgIH0gZWxzZSBpZiAoaXRlbS52YWx1ZSA9PT0gMikge1xyXG4gICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMic7XHJcbiAgICAgIGRyYWdJdGVtLmNsYXNzTGlzdC5hZGQoJ2NvbG9yVGVhbTInKTtcclxuICAgIH1cclxuXHJcbiAgICBkcmFnSXRlbS5zZXRBdHRyaWJ1dGUoJ2RyYWdnYWJsZScsIHRydWUpO1xyXG4gICAgZHJhZ0l0ZW0uaWQgPSBpZDtcclxuICAgIGlmICh4ID09PSAtMSAmJiB5ID09PSAtMSkge1xyXG4gICAgICBjb25zdCBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0ZWFtQ29udGFpbmVyKTtcclxuICAgICAgZHJhZ0NvbnRhaW5lci5hcHBlbmRDaGlsZChkcmFnSXRlbSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBjb25zdCBkcmFnQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGNlbGwgJHt4fSAke3l9YCk7XHJcbiAgICAgIGRyYWdDb250YWluZXIuYXBwZW5kQ2hpbGQoZHJhZ0l0ZW0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgaGlkZSA9ICh2YWx1ZSwgeSwgeCkgPT4ge1xyXG4gICAgbGV0IHRlYW1Db250YWluZXIgPSAnJztcclxuICAgIGxldCBpdGVtO1xyXG4gICAgaWYgKHZhbHVlID09PSAwKSB7XHJcbiAgICAgIGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUueCA9PT0geCAmJiBlLnkgPT09IHkpO1xyXG4gICAgfSBlbHNlIHsgLy8gcmVtb3ZlIGZyb20gaW5jdWJhdG9yXHJcbiAgICAgIGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGUpID0+IGUueCA9PT0geCAmJiBlLnkgPT09IHkgJiYgZS52YWx1ZSA9PT0gdmFsdWUpO1xyXG4gICAgfVxyXG4gICAgaWYgKGl0ZW0pIHtcclxuICAgICAgaWYgKGl0ZW0udmFsdWUgPT09IDEpIHtcclxuICAgICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMSc7XHJcbiAgICAgIH0gZWxzZSBpZiAoaXRlbS52YWx1ZSA9PT0gMikge1xyXG4gICAgICAgIHRlYW1Db250YWluZXIgPSAnLnRlYW0yJztcclxuICAgICAgfVxyXG4gICAgICBsZXQgZHJhZ0NvbnRhaW5lcjtcclxuICAgICAgaWYgKHggPT09IC0xICYmIHkgPT09IC0xKSB7XHJcbiAgICAgICAgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGVhbUNvbnRhaW5lcik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjZWxsICR7eH0gJHt5fWApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoIWRyYWdDb250YWluZXIpIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCBmaW5kIGNvbnRhaW5lciBmb3IgZHJhZyBpdGVtIFwiJHtpdGVtLmlkfVwiLmApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCBkcmFnSXRlbSA9IEFycmF5LmZyb20oZHJhZ0NvbnRhaW5lci5jaGlsZHJlbikuZmluZCgoZWxlbWVudCkgPT4gZWxlbWVudC5pZCA9PT0gaXRlbS5pZCk7XHJcbiAgICAgIGlmICghZHJhZ0l0ZW0pIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCBmaW5kIGRyYWcgaXRlbSBcIiR7aXRlbS5pZH1cIiBpbiBpdHMgY29udGFpbmVyLmApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBkcmFnQ29udGFpbmVyLnJlbW92ZUNoaWxkKGRyYWdJdGVtKTtcclxuICAgICAgdGhpcy5pdGVtcyA9IHRoaXMuaXRlbXMuZmlsdGVyKChlKSA9PiBlLmlkICE9PSBpdGVtLmlkKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGFkZCA9ICh5LCB4LCB2YWx1ZSkgPT4ge1xyXG4gICAgY29uc3QgaWQgPSBgZHJhZy0ke3RoaXMubmV4dElkfWA7XHJcbiAgICB0aGlzLm5leHRJZCArPSAxO1xyXG5cclxuICAgIGNvbnN0IGl0ZW0gPSB7XHJcbiAgICAgIGlkLFxyXG4gICAgICB4LFxyXG4gICAgICB5LFxyXG4gICAgICB2YWx1ZSxcclxuICAgIH07XHJcbiAgICB0aGlzLml0ZW1zLnB1c2goaXRlbSk7XHJcblxyXG4gICAgcmV0dXJuIGlkO1xyXG4gIH07XHJcbn1cclxuIiwiY29uc3QgY2FsY1BsYXlncm91bmQgPSAocGxheUdyb3VuZCkgPT4ge1xyXG4gIGNvbnN0IHsgc2l6ZVggfSA9IHBsYXlHcm91bmQ7XHJcbiAgY29uc3QgeyBzaXplWSB9ID0gcGxheUdyb3VuZDtcclxuICBjb25zdCB7IGFyciB9ID0gcGxheUdyb3VuZDtcclxuXHJcbiAgY29uc3QgdXNpbmdCb3VuZHMgPSAodGVhbSwgYXJyLCBqLCBpKSA9PiB7XHJcbiAgICBpZiAoaiA8IDAgfHwgaSA8IDApIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmIChqID49IHNpemVZKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfSBpZiAoaSA+PSBzaXplWCkge1xyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH0gaWYgKGFycltqXVtpXSA+IDAgJiYgYXJyW2pdW2ldID09PSB0ZWFtKSB7XHJcbiAgICAgIHJldHVybiAxO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIDA7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgZ2V0TmVpYiA9ICh0ZWFtKSA9PiB7XHJcbiAgICBjb25zdCBhcnJOZWliID0gQXJyYXkuZnJvbShBcnJheShzaXplWSksICgpID0+IG5ldyBBcnJheShzaXplWCkpO1xyXG5cclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNpemVYOyBpICs9IDEpIHtcclxuICAgICAgICBsZXQgc3VtID0gMDtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqIC0gMSwgaSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiAtIDEsIGkgLSAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqLCBpIC0gMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiArIDEsIGkpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogKyAxLCBpICsgMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiwgaSArIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogLSAxLCBpICsgMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiArIDEsIGkgLSAxKTtcclxuXHJcbiAgICAgICAgYXJyTmVpYltqXVtpXSA9IHN1bTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGFyck5laWI7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgZ2V0TmV3Q2VsbCA9ICh0ZWFtLCBjZWxsLCBuZWliKSA9PiB7XHJcbiAgICBpZiAoKG5laWIgPCAyKSB8fCAobmVpYiA+IDMpKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChjZWxsID09PSAwIHx8IGNlbGwgPT09IG51bGwgfHwgY2VsbCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIGlmIChuZWliID09PSAzKSB7XHJcbiAgICAgICAgcmV0dXJuIHRlYW07XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmICh0ZWFtID09PSBjZWxsKSB7XHJcbiAgICAgIHJldHVybiBjZWxsO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIDA7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgYXJyTmVpYjEgPSBnZXROZWliKDEpO1xyXG4gIGNvbnN0IGFyck5laWIyID0gZ2V0TmVpYigyKTtcclxuXHJcbiAgZm9yIChsZXQgaiA9IDA7IGogPCBzaXplWTsgaiArPSAxKSB7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNpemVYOyBpICs9IDEpIHtcclxuICAgICAgY29uc3QgY2VsbCA9IGFycltqXVtpXTtcclxuICAgICAgY29uc3QgbmVpYjEgPSBhcnJOZWliMVtqXVtpXTtcclxuICAgICAgY29uc3QgbmVpYjIgPSBhcnJOZWliMltqXVtpXTtcclxuXHJcbiAgICAgIGNvbnN0IG5ld0NlbGwxID0gZ2V0TmV3Q2VsbCgxLCBjZWxsLCBuZWliMSk7XHJcbiAgICAgIGNvbnN0IG5ld0NlbGwyID0gZ2V0TmV3Q2VsbCgyLCBjZWxsLCBuZWliMik7XHJcblxyXG4gICAgICBsZXQgZmluYWxDZWxsID0gMDtcclxuXHJcbiAgICAgIGlmIChuZXdDZWxsMSA9PT0gMCAmJiBuZXdDZWxsMiAhPT0gMCkge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IG5ld0NlbGwyO1xyXG4gICAgICB9IGVsc2UgaWYgKG5ld0NlbGwyID09PSAwICYmIG5ld0NlbGwxICE9PSAwKSB7XHJcbiAgICAgICAgZmluYWxDZWxsID0gbmV3Q2VsbDE7XHJcbiAgICAgIH0gZWxzZSBpZiAobmV3Q2VsbDIgIT09IDAgJiYgbmV3Q2VsbDEgIT09IDApIHtcclxuICAgICAgICBmaW5hbENlbGwgPSAwOyAvLyBubyBuZXcgYm9ybiBpZiBjb21wZXRpdGlvblxyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IDA7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC8vIHRocmVlKyBjYW4gbXVyZGVyIGNvbXBldGl0b3IgKGFnZ3Jlc3NpdmUgbW9kZSlcclxuICAgICAgaWYgKGNlbGwgPT09IDEgJiYgbmVpYjIgPiAyKSB7XHJcbiAgICAgICAgaWYgKG5laWIyID4gbmVpYjEpIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IDI7XHJcbiAgICAgICAgfSBlbHNlIGlmIChuZWliMSA+IG5laWIyKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAxO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSBjZWxsO1xyXG4gICAgICAgIH1cclxuICAgICAgfSBlbHNlIGlmIChjZWxsID09PSAyICYmIG5laWIxID4gMikge1xyXG4gICAgICAgIGlmIChuZWliMiA+IG5laWIxKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAyO1xyXG4gICAgICAgIH0gZWxzZSBpZiAobmVpYjEgPiBuZWliMikge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gMTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gY2VsbDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGFycltqXVtpXSA9IGZpbmFsQ2VsbDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiBhcnI7XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjYWxjUGxheWdyb3VuZDsiLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBQbGF5Z3JvdW5kIHtcclxuICBjb25zdHJ1Y3Rvcihjb2xzLCByb3dzKSB7XHJcbiAgICB0aGlzLnNpemVYID0gY29scztcclxuICAgIHRoaXMuc2l6ZVkgPSByb3dzO1xyXG4gICAgdGhpcy5hcnIgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiB0aGlzLnNpemVZIH0sICgpID0+IG5ldyBBcnJheSh0aGlzLnNpemVYKS5maWxsKDApKTtcclxuICB9XHJcblxyXG4gIHNob3dHcmlkID0gKCkgPT4ge1xyXG4gICAgY29uc3QgZHJvcENvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5jb250YWluZXItZ3JpZCcpO1xyXG4gICAgZHJvcENvbnRhaW5lci5yZXBsYWNlQ2hpbGRyZW4oKTtcclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgdGhpcy5zaXplWTsgaiArPSAxKSB7XHJcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICByb3cuY2xhc3NMaXN0LmFkZCgnZHJvcC10YXJnZXQtcm93Jyk7XHJcbiAgICAgIGRyb3BDb250YWluZXIuYXBwZW5kQ2hpbGQocm93KTtcclxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnNpemVYOyBpICs9IDEpIHtcclxuICAgICAgICBjb25zdCBjZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgY2VsbC5jbGFzc0xpc3QuYWRkKCdkcm9wLXRhcmdldCcpO1xyXG4gICAgICAgIGNlbGwuaWQgPSBgY2VsbCAke2l9ICR7an1gO1xyXG4gICAgICAgIHJvdy5hcHBlbmRDaGlsZChjZWxsKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIGxvYWQgPSAoZGF0YSkgPT4ge1xyXG4gICAgaWYgKGRhdGEgPT09IG51bGwpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGRhdGEpKSB7XHJcbiAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1NhdmVkIHBsYXlncm91bmQgZGF0YSBtdXN0IGJlIGEgMkQgYXJyYXkuJyk7XHJcbiAgICB9XHJcblxyXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCBNYXRoLm1pbih0aGlzLnNpemVZLCBkYXRhLmxlbmd0aCk7IGogKz0gMSkge1xyXG4gICAgICBpZiAoIUFycmF5LmlzQXJyYXkoZGF0YVtqXSkpIHtcclxuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGBTYXZlZCBwbGF5Z3JvdW5kIHJvdyAke2p9IG11c3QgYmUgYW4gYXJyYXkuYCk7XHJcbiAgICAgIH1cclxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBNYXRoLm1pbih0aGlzLnNpemVYLCBkYXRhW2pdLmxlbmd0aCk7IGkgKz0gMSkge1xyXG4gICAgICAgIHRoaXMuYXJyW2pdW2ldID0gZGF0YVtqXVtpXTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIHJlc2l6ZSA9IChzaXplKSA9PiB7XHJcbiAgICBpZiAoIU51bWJlci5pc0ludGVnZXIoc2l6ZSkgfHwgc2l6ZSA8IDggfHwgc2l6ZSA+IDE2KSB7XHJcbiAgICAgIHRocm93IG5ldyBSYW5nZUVycm9yKGBQbGF5Z3JvdW5kIHNpemUgbXVzdCBiZSBhbiBpbnRlZ2VyIGZyb20gOCB0byAxNi4gUmVjZWl2ZWQ6ICR7c2l6ZX1gKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCByZXNpemVkID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogc2l6ZSB9LCAoKSA9PiBuZXcgQXJyYXkoc2l6ZSkuZmlsbCgwKSk7XHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IE1hdGgubWluKHNpemUsIHRoaXMuc2l6ZVkpOyBqICs9IDEpIHtcclxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBNYXRoLm1pbihzaXplLCB0aGlzLnNpemVYKTsgaSArPSAxKSB7XHJcbiAgICAgICAgcmVzaXplZFtqXVtpXSA9IHRoaXMuYXJyW2pdW2ldO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5zaXplWCA9IHNpemU7XHJcbiAgICB0aGlzLnNpemVZID0gc2l6ZTtcclxuICAgIHRoaXMuYXJyID0gcmVzaXplZDtcclxuICB9O1xyXG5cclxuICBzZXQgPSAoaiwgaSwgdmFsdWUpID0+IHtcclxuICAgIGlmIChqID49IDAgJiYgaiA8IHRoaXMuc2l6ZVkgJiYgaSA+PSAwICYmIGkgPCB0aGlzLnNpemVYKSB7XHJcbiAgICAgIHRoaXMuYXJyW2pdW2ldID0gdmFsdWU7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBnZXRDb3VudCA9ICh2YWx1ZSkgPT4ge1xyXG4gICAgbGV0IGNvdW50ID0gMDtcclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgdGhpcy5zaXplWTsgaiArPSAxKSB7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuYXJyW2pdW2ldID09PSB2YWx1ZSkge1xyXG4gICAgICAgICAgY291bnQgKz0gMTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHJldHVybiBjb3VudDtcclxuICB9XHJcbn1cclxuIiwiY29uc3QgcG9wdWxhdGUgPSAocGxheWdyb3VuZCwgZHJhZ0l0ZW1zKSA9PiB7XHJcbiAgZm9yIChsZXQgaiA9IDA7IGogPCBwbGF5Z3JvdW5kLnNpemVZOyBqICs9IDEpIHtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGxheWdyb3VuZC5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgIGNvbnN0IHZhbHVlID0gcGxheWdyb3VuZC5hcnJbal1baV07XHJcbiAgICAgIGNvbnN0IGl0ZW0gPSBkcmFnSXRlbXMuaXRlbXMuZmluZCgoZSkgPT4gZS55ID09PSBqICYmIGUueCA9PT0gaSk7XHJcbiAgICAgIGlmICh2YWx1ZSA+IDApIHtcclxuICAgICAgICBpZiAoIWl0ZW0pIHtcclxuICAgICAgICAgIGNvbnN0IGlkID0gZHJhZ0l0ZW1zLmFkZChqLCBpLCB2YWx1ZSk7XHJcbiAgICAgICAgICBkcmFnSXRlbXMuc2hvdyhpZCwgaiwgaSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9IGVsc2UgaWYgKGl0ZW0pIHtcclxuICAgICAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgaiwgaSk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBwb3B1bGF0ZTsiLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yYWdlIHtcclxuICBjb25zdHJ1Y3RvcigpIHtcclxuICAgIHRoaXMuc3RvcmFnZUtleSA9ICdiaW9jZWxscyc7XHJcbiAgICB0aGlzLnNpemVTdG9yYWdlS2V5ID0gJ2Jpb2NlbGxzLXNpemUnO1xyXG4gICAgdGhpcy5zdGFydGVkU3RvcmFnZUtleSA9ICdiaW9jZWxscy1zdGFydGVkJztcclxuICB9XHJcblxyXG4gIHNhdmUgPSAoZGF0YSkgPT4ge1xyXG4gICAgaWYgKHR5cGVvZiBkYXRhICE9PSAndW5kZWZpbmVkJykge1xyXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLnN0b3JhZ2VLZXksIEpTT04uc3RyaW5naWZ5KGRhdGEpKTtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBsb2FkID0gKCkgPT4ge1xyXG4gICAgY29uc3QganNvbiA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMuc3RvcmFnZUtleSk7XHJcbiAgICBpZiAoanNvbiA9PT0gbnVsbCkge1xyXG4gICAgICByZXR1cm4gbnVsbDtcclxuICAgIH1cclxuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKGpzb24pO1xyXG4gICAgcmV0dXJuIGRhdGE7XHJcbiAgfTtcclxuXHJcbiAgbG9hZFNpemUgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBzdG9yZWRTaXplID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5zaXplU3RvcmFnZUtleSk7XHJcbiAgICBpZiAoc3RvcmVkU2l6ZSA9PT0gbnVsbCkge1xyXG4gICAgICByZXR1cm4gbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBzaXplID0gTnVtYmVyKHN0b3JlZFNpemUpO1xyXG4gICAgaWYgKCFOdW1iZXIuaXNJbnRlZ2VyKHNpemUpIHx8IHNpemUgPCA4IHx8IHNpemUgPiAxNikge1xyXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYEludmFsaWQgc2F2ZWQgcGxheWdyb3VuZCBzaXplOiAke3N0b3JlZFNpemV9YCk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gc2l6ZTtcclxuICB9O1xyXG5cclxuICBzYXZlU2l6ZSA9IChzaXplKSA9PiB7XHJcbiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLnNpemVTdG9yYWdlS2V5LCBTdHJpbmcoc2l6ZSkpO1xyXG4gIH07XHJcblxyXG4gIGlzR2FtZVN0YXJ0ZWQgPSAoKSA9PiBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSh0aGlzLnN0YXJ0ZWRTdG9yYWdlS2V5KSA9PT0gJ3RydWUnO1xyXG5cclxuICBtYXJrR2FtZVN0YXJ0ZWQgPSAoKSA9PiB7XHJcbiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLnN0YXJ0ZWRTdG9yYWdlS2V5LCAndHJ1ZScpO1xyXG4gIH07XHJcblxyXG4gIHJlbW92ZSA9ICgpID0+IHtcclxuICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMuc3RvcmFnZUtleSk7XHJcbiAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSh0aGlzLnN0YXJ0ZWRTdG9yYWdlS2V5KTtcclxuICB9O1xyXG59XHJcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==