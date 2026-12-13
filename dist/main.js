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
___CSS_LOADER_EXPORT___.push([module.id, ":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --playground-size: 8;\r\n  --size-with-trays: 12;\r\n  --cell-size: clamp(16px, calc((100vw - 280px) / var(--size-with-trays)), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open,\r\n.header-contact-open {\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  font-size: 18px;\r\n}\r\n\r\n.header-contact-open {\r\n  display: inline-flex;\r\n  min-height: 46px;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 0 14px;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.header-settings-open:hover,\r\n.header-contact-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-contact-backdrop {\r\n  position: fixed;\r\n  z-index: 20;\r\n  inset: 0;\r\n  display: grid;\r\n  place-items: center;\r\n  padding: 20px;\r\n  background: rgb(15 23 42 / 38%);\r\n  backdrop-filter: blur(8px);\r\n}\r\n\r\n.popup-contact {\r\n  position: relative;\r\n  width: min(620px, 100%);\r\n  max-height: calc(100vh - 40px);\r\n  overflow-y: auto;\r\n  padding: clamp(24px, 5vw, 44px);\r\n  border: 1px solid var(--border);\r\n  border-radius: 24px;\r\n  background: var(--surface);\r\n  box-shadow: 0 24px 70px rgb(15 23 42 / 24%);\r\n}\r\n\r\n.popup-contact-close {\r\n  position: absolute;\r\n  top: 16px;\r\n  right: 16px;\r\n  display: grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 15px;\r\n}\r\n\r\n.contact-eyebrow {\r\n  margin: 0 0 14px;\r\n  color: var(--accent);\r\n  font-size: 0.72rem;\r\n  font-weight: 850;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.popup-contact h2 {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 7vw, 3.2rem);\r\n  letter-spacing: -0.045em;\r\n  line-height: 1;\r\n}\r\n\r\n.contact-description {\r\n  margin: 18px 0 28px;\r\n  color: var(--text-muted);\r\n  line-height: 1.7;\r\n}\r\n\r\n.contact-links {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.contact-links a {\r\n  display: flex;\r\n  min-height: 86px;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  padding: 14px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  text-decoration: none;\r\n  transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.contact-links a:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  background: #fff;\r\n}\r\n\r\n.contact-links strong,\r\n.contact-links small {\r\n  display: block;\r\n}\r\n\r\n.contact-links strong {\r\n  font-size: 0.86rem;\r\n}\r\n\r\n.contact-links small {\r\n  margin-top: 5px;\r\n  color: var(--text-muted);\r\n  font-size: 0.68rem;\r\n  line-height: 1.35;\r\n}\r\n\r\n.contact-link-arrow {\r\n  align-self: flex-start;\r\n  color: var(--accent);\r\n  font-size: 1rem;\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n  cursor: pointer;\r\n}\r\n\r\n.popup-settings-save:disabled {\r\n  opacity: 0.55;\r\n  cursor: not-allowed;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n.settings-note,\r\n.settings-error {\r\n  grid-column: 1 / -1;\r\n  margin: 0;\r\n  font-size: 0.78rem;\r\n  line-height: 1.5;\r\n}\r\n\r\n.settings-note {\r\n  color: var(--text-muted);\r\n}\r\n\r\n.settings-error {\r\n  color: #b91c1c;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:disabled {\r\n  opacity: 0.65;\r\n  cursor: not-allowed;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: 74%;\r\n  height: 74%;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  :root {\r\n    --cell-size: min(42px, calc((100vw - 72px) / var(--playground-size)));\r\n  }\r\n\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n\r\n  .header-contact-open span {\r\n    display: none;\r\n  }\r\n\r\n  .header-contact-open {\r\n    width: 46px;\r\n    justify-content: center;\r\n    padding: 0;\r\n  }\r\n\r\n  .contact-links {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n", "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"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","sourcesContent":[":root {\r\n  color-scheme: light;\r\n\r\n  --page-bg: #eef2ff;\r\n  --surface: #fff;\r\n  --surface-muted: #f8fafc;\r\n  --text: #172033;\r\n  --text-muted: #64748b;\r\n  --border: #e2e8f0;\r\n  --accent: #4f46e5;\r\n  --team-one: #059669;\r\n  --team-two: #2563eb;\r\n  --playground-size: 8;\r\n  --size-with-trays: 12;\r\n  --cell-size: clamp(16px, calc((100vw - 280px) / var(--size-with-trays)), 42px);\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  min-width: 280px;\r\n  min-height: 100vh;\r\n  margin: 0;\r\n  padding: clamp(16px, 4vw, 48px);\r\n  color: var(--text);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background:\r\n    radial-gradient(ellipse at 12% 0%, rgb(199 210 254 / 65%), transparent 42%),\r\n    linear-gradient(145deg, #f8fafc, var(--page-bg));\r\n}\r\n\r\n.hide {\r\n  display: none !important;\r\n}\r\n\r\nbody > .main {\r\n  position: relative;\r\n  width: min(100%, 1040px);\r\n  margin: 0 auto;\r\n  padding: clamp(22px, 5vw, 48px);\r\n  border: 1px solid rgb(255 255 255 / 80%);\r\n  border-radius: 28px;\r\n  background: rgb(255 255 255 / 88%);\r\n  box-shadow: 0 24px 70px rgb(30 41 59 / 12%);\r\n  backdrop-filter: blur(16px);\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 20px;\r\n  margin: 0 0 24px;\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n}\r\n\r\n.header-descr {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n  font-weight: 800;\r\n  letter-spacing: -0.06em;\r\n  line-height: 1;\r\n}\r\n\r\n.header-settings-open,\r\n.header-contact-open {\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text-muted);\r\n  background: var(--surface);\r\n  box-shadow: 0 3px 8px rgb(15 23 42 / 5%);\r\n  text-decoration: none;\r\n  transition: color 160ms ease, border-color 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.header-settings-open {\r\n  display: grid;\r\n  flex: 0 0 46px;\r\n  width: 46px;\r\n  height: 46px;\r\n  place-items: center;\r\n  margin: 0;\r\n  font-size: 18px;\r\n}\r\n\r\n.header-contact-open {\r\n  display: inline-flex;\r\n  min-height: 46px;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 0 14px;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.header-settings-open:hover,\r\n.header-contact-open:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  color: var(--accent);\r\n}\r\n\r\n.popup-contact-backdrop {\r\n  position: fixed;\r\n  z-index: 20;\r\n  inset: 0;\r\n  display: grid;\r\n  place-items: center;\r\n  padding: 20px;\r\n  background: rgb(15 23 42 / 38%);\r\n  backdrop-filter: blur(8px);\r\n}\r\n\r\n.popup-contact {\r\n  position: relative;\r\n  width: min(620px, 100%);\r\n  max-height: calc(100vh - 40px);\r\n  overflow-y: auto;\r\n  padding: clamp(24px, 5vw, 44px);\r\n  border: 1px solid var(--border);\r\n  border-radius: 24px;\r\n  background: var(--surface);\r\n  box-shadow: 0 24px 70px rgb(15 23 42 / 24%);\r\n}\r\n\r\n.popup-contact-close {\r\n  position: absolute;\r\n  top: 16px;\r\n  right: 16px;\r\n  display: grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 15px;\r\n}\r\n\r\n.contact-eyebrow {\r\n  margin: 0 0 14px;\r\n  color: var(--accent);\r\n  font-size: 0.72rem;\r\n  font-weight: 850;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.popup-contact h2 {\r\n  margin: 0;\r\n  font-size: clamp(2rem, 7vw, 3.2rem);\r\n  letter-spacing: -0.045em;\r\n  line-height: 1;\r\n}\r\n\r\n.contact-description {\r\n  margin: 18px 0 28px;\r\n  color: var(--text-muted);\r\n  line-height: 1.7;\r\n}\r\n\r\n.contact-links {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.contact-links a {\r\n  display: flex;\r\n  min-height: 86px;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  padding: 14px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 15px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  text-decoration: none;\r\n  transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.contact-links a:hover {\r\n  transform: translateY(-2px);\r\n  border-color: #c7d2fe;\r\n  background: #fff;\r\n}\r\n\r\n.contact-links strong,\r\n.contact-links small {\r\n  display: block;\r\n}\r\n\r\n.contact-links strong {\r\n  font-size: 0.86rem;\r\n}\r\n\r\n.contact-links small {\r\n  margin-top: 5px;\r\n  color: var(--text-muted);\r\n  font-size: 0.68rem;\r\n  line-height: 1.35;\r\n}\r\n\r\n.contact-link-arrow {\r\n  align-self: flex-start;\r\n  color: var(--accent);\r\n  font-size: 1rem;\r\n}\r\n\r\n.popup-settings {\r\n  position: absolute;\r\n  z-index: 5;\r\n  top: 98px;\r\n  right: clamp(22px, 5vw, 48px);\r\n  display: grid;\r\n  width: min(340px, calc(100% - 44px));\r\n  gap: 16px;\r\n  padding: 20px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 20px;\r\n  background: var(--surface);\r\n  box-shadow: 0 18px 50px rgb(15 23 42 / 18%);\r\n}\r\n\r\n.popup-settings-close,\r\n.popup-settings-save {\r\n  display: inline-grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  min-height: 38px;\r\n  padding: 0;\r\n  place-items: center;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 16px;\r\n  text-decoration: none;\r\n  transition: color 160ms ease, background 160ms ease;\r\n}\r\n\r\n.popup-settings-close {\r\n  justify-self: end;\r\n}\r\n\r\n.popup-settings-save {\r\n  color: #fff;\r\n  background: var(--accent);\r\n  cursor: pointer;\r\n}\r\n\r\n.popup-settings-save:disabled {\r\n  opacity: 0.55;\r\n  cursor: not-allowed;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n\r\n.popup-settings [header-settings-inputs] {\r\n  display: grid;\r\n  grid-template-columns: 1fr auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.header-settings-input-label {\r\n  color: var(--text);\r\n  font-size: 0.9rem;\r\n  font-weight: 650;\r\n}\r\n\r\n.settings-note,\r\n.settings-error {\r\n  grid-column: 1 / -1;\r\n  margin: 0;\r\n  font-size: 0.78rem;\r\n  line-height: 1.5;\r\n}\r\n\r\n.settings-note {\r\n  color: var(--text-muted);\r\n}\r\n\r\n.settings-error {\r\n  color: #b91c1c;\r\n}\r\n\r\n#playgroundSize {\r\n  width: 100%;\r\n  min-height: 42px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 12px;\r\n  color: var(--text);\r\n  background: var(--surface-muted);\r\n  font: inherit;\r\n}\r\n\r\n#playgroundSize:disabled {\r\n  opacity: 0.65;\r\n  cursor: not-allowed;\r\n}\r\n\r\n#playgroundSize:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 25%);\r\n  border-color: var(--accent);\r\n}\r\n\r\n[container-stat] {\r\n  margin-bottom: 14px;\r\n}\r\n\r\n#step-count {\r\n  display: inline-flex;\r\n  min-height: 34px;\r\n  align-items: center;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.85rem;\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.container-btn {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 0 28px;\r\n}\r\n\r\nbutton {\r\n  min-height: 42px;\r\n  padding: 0 17px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 13px;\r\n  color: var(--text);\r\n  background: var(--surface);\r\n  box-shadow: 0 2px 5px rgb(15 23 42 / 4%);\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-size: 0.82rem;\r\n  font-weight: 750;\r\n  letter-spacing: 0.045em;\r\n  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;\r\n}\r\n\r\nbutton:focus-visible,\r\n.header-settings-open:focus-visible,\r\n.popup-settings a:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\nbutton:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow: 0 7px 16px rgb(15 23 42 / 10%);\r\n}\r\n\r\nbutton:active {\r\n  transform: translateY(0);\r\n}\r\n\r\n.step-btn {\r\n  border-color: var(--accent);\r\n  color: #fff;\r\n  background: var(--accent);\r\n}\r\n\r\n.start-btn {\r\n  border-color: #059669;\r\n  color: #fff;\r\n  background: #059669;\r\n}\r\n\r\n.start-btn.activated {\r\n  border-color: #ea580c;\r\n  background: #ea580c;\r\n  box-shadow: 0 0 0 4px rgb(234 88 12 / 15%);\r\n}\r\n\r\n.stop-btn:hover {\r\n  border-color: #cbd5e1;\r\n  background: #f8fafc;\r\n}\r\n\r\n.reset-btn {\r\n  color: #b91c1c;\r\n}\r\n\r\n.reset-btn:hover {\r\n  border-color: #fecaca;\r\n  background: #fef2f2;\r\n}\r\n\r\n.container-main {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\r\n  align-items: start;\r\n  gap: clamp(12px, 3vw, 32px);\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.container-drag {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, var(--cell-size));\r\n  grid-auto-rows: var(--cell-size);\r\n  align-content: start;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n\r\n.container-drag::before {\r\n  grid-column: 1 / -1;\r\n  margin-bottom: 2px;\r\n  color: var(--text-muted);\r\n  font-size: 0.7rem;\r\n  font-weight: 800;\r\n  letter-spacing: 0.1em;\r\n}\r\n\r\n.container-drag.team1 {\r\n  grid-column: 1;\r\n  justify-self: end;\r\n}\r\n\r\n.container-drag.team1::before {\r\n  content: \"TEAM 1\";\r\n}\r\n\r\n.container-grid {\r\n  grid-column: 2;\r\n  overflow: hidden;\r\n  width: max-content;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(15 23 42 / 9%);\r\n}\r\n\r\n.drop-target-row {\r\n  display: flex;\r\n}\r\n\r\n.drop-target {\r\n  display: grid;\r\n  flex: 0 0 var(--cell-size);\r\n  width: var(--cell-size);\r\n  height: var(--cell-size);\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid #e2e8f0;\r\n  background: #fff;\r\n  transition: background 140ms ease;\r\n}\r\n\r\n.drop-target:hover {\r\n  background: #eef2ff;\r\n}\r\n\r\n.container-drag.team2 {\r\n  grid-column: 3;\r\n  justify-self: start;\r\n}\r\n\r\n.container-drag.team2::before {\r\n  content: \"TEAM 2\";\r\n}\r\n\r\n.drag {\r\n  display: block;\r\n  width: 74%;\r\n  height: 74%;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  animation: appear 180ms ease-out;\r\n  cursor: grab;\r\n  user-select: none;\r\n  transition: transform 140ms ease, box-shadow 140ms ease;\r\n}\r\n\r\n.drag:focus-visible {\r\n  outline: 3px solid rgb(99 102 241 / 45%);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.drag:hover {\r\n  z-index: 1;\r\n  transform: scale(1.08);\r\n  box-shadow: 0 5px 12px rgb(15 23 42 / 22%);\r\n}\r\n\r\n.drag:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.colorTeam1 {\r\n  background: linear-gradient(145deg, #34d399, var(--team-one));\r\n  box-shadow: inset 0 0 0 1px rgb(4 120 87 / 20%);\r\n}\r\n\r\n.colorTeam2 {\r\n  background: linear-gradient(145deg, #60a5fa, var(--team-two));\r\n  box-shadow: inset 0 0 0 1px rgb(29 78 216 / 20%);\r\n}\r\n\r\n@keyframes appear {\r\n  from {\r\n    opacity: 0.4;\r\n    transform: scale(0.82);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.footer {\r\n  padding-top: 26px;\r\n  border-top: 1px solid var(--border);\r\n}\r\n\r\n.footer h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 1.05rem;\r\n  font-weight: 750;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\n.footer p {\r\n  margin: 0 0 24px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--border);\r\n  border-radius: 16px;\r\n  color: var(--text-muted);\r\n  background: var(--surface-muted);\r\n  font-size: 0.9rem;\r\n  line-height: 1.75;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  :root {\r\n    --cell-size: min(42px, calc((100vw - 72px) / var(--playground-size)));\r\n  }\r\n\r\n  body {\r\n    padding: 12px;\r\n  }\r\n\r\n  body > .main {\r\n    padding: 22px 16px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .container-main {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    gap: 24px 10px;\r\n  }\r\n\r\n  .container-grid {\r\n    grid-column: 1 / -1;\r\n    grid-row: 1;\r\n    justify-self: center;\r\n  }\r\n\r\n  .container-drag.team1 {\r\n    grid-column: 1;\r\n    grid-row: 2;\r\n    justify-self: end;\r\n  }\r\n\r\n  .container-drag.team2 {\r\n    grid-column: 2;\r\n    grid-row: 2;\r\n    justify-self: start;\r\n  }\r\n\r\n  .footer p {\r\n    padding: 14px;\r\n    font-size: 0.84rem;\r\n  }\r\n\r\n  .header-contact-open span {\r\n    display: none;\r\n  }\r\n\r\n  .header-contact-open {\r\n    width: 46px;\r\n    justify-content: center;\r\n    padding: 0;\r\n  }\r\n\r\n  .contact-links {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  *,\r\n  *::before,\r\n  *::after {\r\n    scroll-behavior: auto !important;\r\n    animation-duration: 0.01ms !important;\r\n    animation-iteration-count: 1 !important;\r\n    transition-duration: 0.01ms !important;\r\n  }\r\n}\r\n"],"sourceRoot":""}]);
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
const contactOpenBtn = document.querySelector('.header-contact-open');
const contactBackdrop = document.querySelector('.popup-contact-backdrop');
const contactCloseBtn = document.querySelector('.popup-contact-close');

const closeContactPopup = () => {
  contactBackdrop.classList.add('hide');
  contactBackdrop.setAttribute('aria-hidden', 'true');
  contactOpenBtn.focus();
};

contactOpenBtn.addEventListener('click', () => {
  contactBackdrop.classList.remove('hide');
  contactBackdrop.setAttribute('aria-hidden', 'false');
  contactCloseBtn.focus();
});

contactCloseBtn.addEventListener('click', closeContactPopup);

contactBackdrop.addEventListener('click', (event) => {
  if (event.target === contactBackdrop) {
    closeContactPopup();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !contactBackdrop.classList.contains('hide')) {
    closeContactPopup();
  }
});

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Z0RBQWdELCtDQUErQyxPQUFPLEtBQUssV0FBVyxnRkFBZ0YsYUFBYSxhQUFhLFdBQVcsWUFBWSxXQUFXLFlBQVksYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLFdBQVcsWUFBWSxhQUFhLGFBQWEsT0FBTyxPQUFPLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLGFBQWEsV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsV0FBVyxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksV0FBVyxNQUFNLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxXQUFXLE9BQU8sTUFBTSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFVBQVUsVUFBVSxVQUFVLFlBQVksV0FBVyxVQUFVLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxXQUFXLFVBQVUsWUFBWSxhQUFhLE9BQU8sTUFBTSxZQUFZLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxZQUFZLFdBQVcsWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssWUFBWSxXQUFXLFVBQVUsVUFBVSxVQUFVLFVBQVUsVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsV0FBVyxPQUFPLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLFdBQVcsT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksV0FBVyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxPQUFPLE1BQU0sVUFBVSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLFdBQVcsT0FBTyxLQUFLLFlBQVksV0FBVyxVQUFVLFlBQVksV0FBVyxZQUFZLFdBQVcsVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sTUFBTSxZQUFZLFdBQVcsVUFBVSxZQUFZLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksV0FBVyxPQUFPLEtBQUssVUFBVSxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxhQUFhLGFBQWEsT0FBTyxNQUFNLFlBQVksV0FBVyxZQUFZLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxPQUFPLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFlBQVksYUFBYSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxVQUFVLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksTUFBTSxNQUFNLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLFdBQVcsT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLE9BQU8sS0FBSyxVQUFVLFVBQVUsWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLFdBQVcsTUFBTSxLQUFLLFlBQVksTUFBTSxNQUFNLEtBQUssT0FBTyxZQUFZLGFBQWEsYUFBYSxhQUFhLE1BQU0sZ0NBQWdDLDBCQUEwQiw2QkFBNkIsc0JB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Q0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVUsUUFBUTtBQUNsQixxQ0FBcUM7QUFDckM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQiw2REFBYztBQUNqQztBQUNBO0FBQ0EsRUFBRSxnRUFBUTtBQUNWO0FBQ0E7QUFDQSwyQ0FBMkMsVUFBVTtBQUNyRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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QixnQ0FBZ0M7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9CQUFvQixnQkFBZ0I7QUFDcEMsc0JBQXNCLGdCQUFnQjtBQUN0QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUMzRUE7QUFDQSxrQkFBa0Isc0JBQXNCO0FBQ3hDLG9CQUFvQixzQkFBc0I7QUFDMUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUVBQWUsUUFBUTs7Ozs7Ozs7Ozs7Ozs7QUNqQlI7QUFDZjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0RBQXdELFdBQVc7QUFDbkU7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9zdHlsZS5jc3MiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9zcmMvc3R5bGUuY3NzPzcxNjMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanMiLCJ3ZWJwYWNrOi8vYmlvY2VsbHMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9pbmRleC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2RyYWdJdGVtcy5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL2xvZ2ljLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvcGxheWdyb3VuZC5qcyIsIndlYnBhY2s6Ly9iaW9jZWxscy8uL3NyYy9tb2R1bGVzL3BvcHVsYXRlLmpzIiwid2VicGFjazovL2Jpb2NlbGxzLy4vc3JjL21vZHVsZXMvc3RvcmFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBcIjpyb290IHtcXHJcXG4gIGNvbG9yLXNjaGVtZTogbGlnaHQ7XFxyXFxuXFxyXFxuICAtLXBhZ2UtYmc6ICNlZWYyZmY7XFxyXFxuICAtLXN1cmZhY2U6ICNmZmY7XFxyXFxuICAtLXN1cmZhY2UtbXV0ZWQ6ICNmOGZhZmM7XFxyXFxuICAtLXRleHQ6ICMxNzIwMzM7XFxyXFxuICAtLXRleHQtbXV0ZWQ6ICM2NDc0OGI7XFxyXFxuICAtLWJvcmRlcjogI2UyZThmMDtcXHJcXG4gIC0tYWNjZW50OiAjNGY0NmU1O1xcclxcbiAgLS10ZWFtLW9uZTogIzA1OTY2OTtcXHJcXG4gIC0tdGVhbS10d286ICMyNTYzZWI7XFxyXFxuICAtLXBsYXlncm91bmQtc2l6ZTogODtcXHJcXG4gIC0tc2l6ZS13aXRoLXRyYXlzOiAxMjtcXHJcXG4gIC0tY2VsbC1zaXplOiBjbGFtcCgxNnB4LCBjYWxjKCgxMDB2dyAtIDI4MHB4KSAvIHZhcigtLXNpemUtd2l0aC10cmF5cykpLCA0MnB4KTtcXHJcXG59XFxyXFxuXFxyXFxuKiB7XFxyXFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcclxcbn1cXHJcXG5cXHJcXG5ib2R5IHtcXHJcXG4gIG1pbi13aWR0aDogMjgwcHg7XFxyXFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDE2cHgsIDR2dywgNDhweCk7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBmb250LWZhbWlseTogSW50ZXIsIHVpLXNhbnMtc2VyaWYsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCBcXFwiU2Vnb2UgVUlcXFwiLCBzYW5zLXNlcmlmO1xcclxcbiAgYmFja2dyb3VuZDpcXHJcXG4gICAgcmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgMTIlIDAlLCByZ2IoMTk5IDIxMCAyNTQgLyA2NSUpLCB0cmFuc3BhcmVudCA0MiUpLFxcclxcbiAgICBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjZjhmYWZjLCB2YXIoLS1wYWdlLWJnKSk7XFxyXFxufVxcclxcblxcclxcbi5oaWRlIHtcXHJcXG4gIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSA+IC5tYWluIHtcXHJcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXHJcXG4gIHdpZHRoOiBtaW4oMTAwJSwgMTA0MHB4KTtcXHJcXG4gIG1hcmdpbjogMCBhdXRvO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYigyNTUgMjU1IDI1NSAvIDgwJSk7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyOHB4O1xcclxcbiAgYmFja2dyb3VuZDogcmdiKDI1NSAyNTUgMjU1IC8gODglKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMjRweCA3MHB4IHJnYigzMCA0MSA1OSAvIDEyJSk7XFxyXFxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXIge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxyXFxuICBnYXA6IDIwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLWFjdGlvbnMge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBnYXA6IDEwcHg7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItZGVzY3Ige1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgZm9udC1zaXplOiBjbGFtcCgycmVtLCA1dncsIDNyZW0pO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAtMC4wNmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDE7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3BlbixcXHJcXG4uaGVhZGVyLWNvbnRhY3Qtb3BlbiB7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTVweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xcclxcbiAgYm94LXNoYWRvdzogMCAzcHggOHB4IHJnYigxNSAyMyA0MiAvIDUlKTtcXHJcXG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IGNvbG9yIDE2MG1zIGVhc2UsIGJvcmRlci1jb2xvciAxNjBtcyBlYXNlLCB0cmFuc2Zvcm0gMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBmbGV4OiAwIDAgNDZweDtcXHJcXG4gIHdpZHRoOiA0NnB4O1xcclxcbiAgaGVpZ2h0OiA0NnB4O1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogMThweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1jb250YWN0LW9wZW4ge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XFxyXFxuICBtaW4taGVpZ2h0OiA0NnB4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGdhcDogOXB4O1xcclxcbiAgcGFkZGluZzogMCAxNHB4O1xcclxcbiAgZm9udC1zaXplOiAwLjgycmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuOmhvdmVyLFxcclxcbi5oZWFkZXItY29udGFjdC1vcGVuOmhvdmVyIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2M3ZDJmZTtcXHJcXG4gIGNvbG9yOiB2YXIoLS1hY2NlbnQpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtY29udGFjdC1iYWNrZHJvcCB7XFxyXFxuICBwb3NpdGlvbjogZml4ZWQ7XFxyXFxuICB6LWluZGV4OiAyMDtcXHJcXG4gIGluc2V0OiAwO1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBwYWRkaW5nOiAyMHB4O1xcclxcbiAgYmFja2dyb3VuZDogcmdiKDE1IDIzIDQyIC8gMzglKTtcXHJcXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cig4cHgpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtY29udGFjdCB7XFxyXFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XFxyXFxuICB3aWR0aDogbWluKDYyMHB4LCAxMDAlKTtcXHJcXG4gIG1heC1oZWlnaHQ6IGNhbGMoMTAwdmggLSA0MHB4KTtcXHJcXG4gIG92ZXJmbG93LXk6IGF1dG87XFxyXFxuICBwYWRkaW5nOiBjbGFtcCgyNHB4LCA1dncsIDQ0cHgpO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMjRweCA3MHB4IHJnYigxNSAyMyA0MiAvIDI0JSk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1jb250YWN0LWNsb3NlIHtcXHJcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXHJcXG4gIHRvcDogMTZweDtcXHJcXG4gIHJpZ2h0OiAxNnB4O1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIHdpZHRoOiAzOHB4O1xcclxcbiAgaGVpZ2h0OiAzOHB4O1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAxNXB4O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1leWVicm93IHtcXHJcXG4gIG1hcmdpbjogMCAwIDE0cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGZvbnQtc2l6ZTogMC43MnJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4xNGVtO1xcclxcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLWNvbnRhY3QgaDIge1xcclxcbiAgbWFyZ2luOiAwO1xcclxcbiAgZm9udC1zaXplOiBjbGFtcCgycmVtLCA3dncsIDMuMnJlbSk7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDQ1ZW07XFxyXFxuICBsaW5lLWhlaWdodDogMTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtZGVzY3JpcHRpb24ge1xcclxcbiAgbWFyZ2luOiAxOHB4IDAgMjhweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxLjc7XFxyXFxufVxcclxcblxcclxcbi5jb250YWN0LWxpbmtzIHtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCBtaW5tYXgoMCwgMWZyKSk7XFxyXFxuICBnYXA6IDEwcHg7XFxyXFxuICBwYWRkaW5nLXRvcDogMjRweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rcyBhIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBtaW4taGVpZ2h0OiA4NnB4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcXHJcXG4gIGdhcDogOHB4O1xcclxcbiAgcGFkZGluZzogMTRweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxNXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBib3JkZXItY29sb3IgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlLCB0cmFuc2Zvcm0gMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtbGlua3MgYTpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3JkZXItY29sb3I6ICNjN2QyZmU7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rcyBzdHJvbmcsXFxyXFxuLmNvbnRhY3QtbGlua3Mgc21hbGwge1xcclxcbiAgZGlzcGxheTogYmxvY2s7XFxyXFxufVxcclxcblxcclxcbi5jb250YWN0LWxpbmtzIHN0cm9uZyB7XFxyXFxuICBmb250LXNpemU6IDAuODZyZW07XFxyXFxufVxcclxcblxcclxcbi5jb250YWN0LWxpbmtzIHNtYWxsIHtcXHJcXG4gIG1hcmdpbi10b3A6IDVweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC42OHJlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxLjM1O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rLWFycm93IHtcXHJcXG4gIGFsaWduLXNlbGY6IGZsZXgtc3RhcnQ7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGZvbnQtc2l6ZTogMXJlbTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIHtcXHJcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXHJcXG4gIHotaW5kZXg6IDU7XFxyXFxuICB0b3A6IDk4cHg7XFxyXFxuICByaWdodDogY2xhbXAoMjJweCwgNXZ3LCA0OHB4KTtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICB3aWR0aDogbWluKDM0MHB4LCBjYWxjKDEwMCUgLSA0NHB4KSk7XFxyXFxuICBnYXA6IDE2cHg7XFxyXFxuICBwYWRkaW5nOiAyMHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMThweCA1MHB4IHJnYigxNSAyMyA0MiAvIDE4JSk7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZ3JpZDtcXHJcXG4gIHdpZHRoOiAzOHB4O1xcclxcbiAgaGVpZ2h0OiAzOHB4O1xcclxcbiAgbWluLWhlaWdodDogMzhweDtcXHJcXG4gIHBhZGRpbmc6IDA7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMTZweDtcXHJcXG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IGNvbG9yIDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLWNsb3NlIHtcXHJcXG4gIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZSB7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLWFjY2VudCk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1zYXZlOmRpc2FibGVkIHtcXHJcXG4gIG9wYWNpdHk6IDAuNTU7XFxyXFxuICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xcclxcbiAgdHJhbnNmb3JtOiBub25lO1xcclxcbiAgYm94LXNoYWRvdzogbm9uZTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzIFtoZWFkZXItc2V0dGluZ3MtaW5wdXRzXSB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgYXV0bztcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBnYXA6IDEycHg7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3MtaW5wdXQtbGFiZWwge1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3Mtbm90ZSxcXHJcXG4uc2V0dGluZ3MtZXJyb3Ige1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogMC43OHJlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxLjU7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1ub3RlIHtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLWVycm9yIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemUge1xcclxcbiAgd2lkdGg6IDEwMCU7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxMnB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQ6IGluaGVyaXQ7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZTpkaXNhYmxlZCB7XFxyXFxuICBvcGFjaXR5OiAwLjY1O1xcclxcbiAgY3Vyc29yOiBub3QtYWxsb3dlZDtcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gMjUlKTtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuW2NvbnRhaW5lci1zdGF0XSB7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xcclxcbn1cXHJcXG5cXHJcXG4jc3RlcC1jb3VudCB7XFxyXFxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM0cHg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgcGFkZGluZzogMCAxM3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuODVyZW07XFxyXFxuICBmb250LXdlaWdodDogNjUwO1xcclxcbiAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1idG4ge1xcclxcbiAgZGlzcGxheTogZmxleDtcXHJcXG4gIGZsZXgtd3JhcDogd3JhcDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gIGdhcDogMTBweDtcXHJcXG4gIG1hcmdpbjogMCAwIDI4cHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbiB7XFxyXFxuICBtaW4taGVpZ2h0OiA0MnB4O1xcclxcbiAgcGFkZGluZzogMCAxN3B4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEzcHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMnB4IDVweCByZ2IoMTUgMjMgNDIgLyA0JSk7XFxyXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbiAgZm9udC1zaXplOiAwLjgycmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDc1MDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjA0NWVtO1xcclxcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE2MG1zIGVhc2UsIGJveC1zaGFkb3cgMTYwbXMgZWFzZSwgYmFja2dyb3VuZCAxNjBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246Zm9jdXMtdmlzaWJsZSxcXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW46Zm9jdXMtdmlzaWJsZSxcXHJcXG4ucG9wdXAtc2V0dGluZ3MgYTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA3cHggMTZweCByZ2IoMTUgMjMgNDIgLyAxMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b246YWN0aXZlIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0ZXAtYnRuIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG4gIGNvbG9yOiAjZmZmO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnN0YXJ0LWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6ICMwNTk2Njk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6ICMwNTk2Njk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4uYWN0aXZhdGVkIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2VhNTgwYztcXHJcXG4gIGJhY2tncm91bmQ6ICNlYTU4MGM7XFxyXFxuICBib3gtc2hhZG93OiAwIDAgMCA0cHggcmdiKDIzNCA4OCAxMiAvIDE1JSk7XFxyXFxufVxcclxcblxcclxcbi5zdG9wLWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNjYmQ1ZTE7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuIHtcXHJcXG4gIGNvbG9yOiAjYjkxYzFjO1xcclxcbn1cXHJcXG5cXHJcXG4ucmVzZXQtYnRuOmhvdmVyIHtcXHJcXG4gIGJvcmRlci1jb2xvcjogI2ZlY2FjYTtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZWYyZjI7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItbWFpbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMCwgMWZyKSBtYXgtY29udGVudCBtaW5tYXgoMCwgMWZyKTtcXHJcXG4gIGFsaWduLWl0ZW1zOiBzdGFydDtcXHJcXG4gIGdhcDogY2xhbXAoMTJweCwgM3Z3LCAzMnB4KTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDQwcHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZyB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgdmFyKC0tY2VsbC1zaXplKSk7XFxyXFxuICBncmlkLWF1dG8tcm93czogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGFsaWduLWNvbnRlbnQ6IHN0YXJ0O1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDhweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnOjpiZWZvcmUge1xcclxcbiAgZ3JpZC1jb2x1bW46IDEgLyAtMTtcXHJcXG4gIG1hcmdpbi1ib3R0b206IDJweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC43cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDgwMDtcXHJcXG4gIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0xIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxO1xcclxcbiAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMTo6YmVmb3JlIHtcXHJcXG4gIGNvbnRlbnQ6IFxcXCJURUFNIDFcXFwiO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWdyaWQge1xcclxcbiAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgd2lkdGg6IG1heC1jb250ZW50O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDExcHg7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMwcHggcmdiKDE1IDIzIDQyIC8gOSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQtcm93IHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldCB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICB3aWR0aDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIGhlaWdodDogdmFyKC0tY2VsbC1zaXplKTtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBvdmVyZmxvdzogaGlkZGVuO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgI2UyZThmMDtcXHJcXG4gIGJhY2tncm91bmQ6ICNmZmY7XFxyXFxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcm9wLXRhcmdldDpob3ZlciB7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWVmMmZmO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgZ3JpZC1jb2x1bW46IDM7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTI6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAyXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWcge1xcclxcbiAgZGlzcGxheTogYmxvY2s7XFxyXFxuICB3aWR0aDogNzQlO1xcclxcbiAgaGVpZ2h0OiA3NCU7XFxyXFxuICBwYWRkaW5nOiAwO1xcclxcbiAgYm9yZGVyOiAwO1xcclxcbiAgYm9yZGVyLXJhZGl1czogN3B4O1xcclxcbiAgYW5pbWF0aW9uOiBhcHBlYXIgMTgwbXMgZWFzZS1vdXQ7XFxyXFxuICBjdXJzb3I6IGdyYWI7XFxyXFxuICB1c2VyLXNlbGVjdDogbm9uZTtcXHJcXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNDBtcyBlYXNlLCBib3gtc2hhZG93IDE0MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5kcmFnOmZvY3VzLXZpc2libGUge1xcclxcbiAgb3V0bGluZTogM3B4IHNvbGlkIHJnYig5OSAxMDIgMjQxIC8gNDUlKTtcXHJcXG4gIG91dGxpbmUtb2Zmc2V0OiAzcHg7XFxyXFxufVxcclxcblxcclxcbi5kcmFnOmhvdmVyIHtcXHJcXG4gIHotaW5kZXg6IDE7XFxyXFxuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDgpO1xcclxcbiAgYm94LXNoYWRvdzogMCA1cHggMTJweCByZ2IoMTUgMjMgNDIgLyAyMiUpO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzphY3RpdmUge1xcclxcbiAgY3Vyc29yOiBncmFiYmluZztcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTEge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzM0ZDM5OSwgdmFyKC0tdGVhbS1vbmUpKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoNCAxMjAgODcgLyAyMCUpO1xcclxcbn1cXHJcXG5cXHJcXG4uY29sb3JUZWFtMiB7XFxyXFxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCAjNjBhNWZhLCB2YXIoLS10ZWFtLXR3bykpO1xcclxcbiAgYm94LXNoYWRvdzogaW5zZXQgMCAwIDAgMXB4IHJnYigyOSA3OCAyMTYgLyAyMCUpO1xcclxcbn1cXHJcXG5cXHJcXG5Aa2V5ZnJhbWVzIGFwcGVhciB7XFxyXFxuICBmcm9tIHtcXHJcXG4gICAgb3BhY2l0eTogMC40O1xcclxcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuODIpO1xcclxcbiAgfVxcclxcblxcclxcbiAgdG8ge1xcclxcbiAgICBvcGFjaXR5OiAxO1xcclxcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEpO1xcclxcbiAgfVxcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIHtcXHJcXG4gIHBhZGRpbmctdG9wOiAyNnB4O1xcclxcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgaDIge1xcclxcbiAgbWFyZ2luOiAwIDAgMTBweDtcXHJcXG4gIGZvbnQtc2l6ZTogMS4wNXJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciBwIHtcXHJcXG4gIG1hcmdpbjogMCAwIDI0cHg7XFxyXFxuICBwYWRkaW5nOiAxNnB4IDE4cHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS43NTtcXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChtYXgtd2lkdGg6IDY4MHB4KSB7XFxyXFxuICA6cm9vdCB7XFxyXFxuICAgIC0tY2VsbC1zaXplOiBtaW4oNDJweCwgY2FsYygoMTAwdncgLSA3MnB4KSAvIHZhcigtLXBsYXlncm91bmQtc2l6ZSkpKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIGJvZHkge1xcclxcbiAgICBwYWRkaW5nOiAxMnB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgYm9keSA+IC5tYWluIHtcXHJcXG4gICAgcGFkZGluZzogMjJweCAxNnB4O1xcclxcbiAgICBib3JkZXItcmFkaXVzOiAyMnB4O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1tYWluIHtcXHJcXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMiwgbWlubWF4KDAsIDFmcikpO1xcclxcbiAgICBnYXA6IDI0cHggMTBweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZ3JpZCB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICAgIGdyaWQtcm93OiAxO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IGNlbnRlcjtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItZHJhZy50ZWFtMSB7XFxyXFxuICAgIGdyaWQtY29sdW1uOiAxO1xcclxcbiAgICBncmlkLXJvdzogMjtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBlbmQ7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWRyYWcudGVhbTIge1xcclxcbiAgICBncmlkLWNvbHVtbjogMjtcXHJcXG4gICAgZ3JpZC1yb3c6IDI7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogc3RhcnQ7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuZm9vdGVyIHAge1xcclxcbiAgICBwYWRkaW5nOiAxNHB4O1xcclxcbiAgICBmb250LXNpemU6IDAuODRyZW07XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuaGVhZGVyLWNvbnRhY3Qtb3BlbiBzcGFuIHtcXHJcXG4gICAgZGlzcGxheTogbm9uZTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5oZWFkZXItY29udGFjdC1vcGVuIHtcXHJcXG4gICAgd2lkdGg6IDQ2cHg7XFxyXFxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcclxcbiAgICBwYWRkaW5nOiAwO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhY3QtbGlua3Mge1xcclxcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOiByZWR1Y2UpIHtcXHJcXG4gICosXFxyXFxuICAqOjpiZWZvcmUsXFxyXFxuICAqOjphZnRlciB7XFxyXFxuICAgIHNjcm9sbC1iZWhhdmlvcjogYXV0byAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiAxICFpbXBvcnRhbnQ7XFxyXFxuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuMDFtcyAhaW1wb3J0YW50O1xcclxcbiAgfVxcclxcbn1cXHJcXG5cIiwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGUuY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBO0VBQ0UsbUJBQW1COztFQUVuQixrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLHdCQUF3QjtFQUN4QixlQUFlO0VBQ2YscUJBQXFCO0VBQ3JCLGlCQUFpQjtFQUNqQixpQkFBaUI7RUFDakIsbUJBQW1CO0VBQ25CLG1CQUFtQjtFQUNuQixvQkFBb0I7RUFDcEIscUJBQXFCO0VBQ3JCLDhFQUE4RTtBQUNoRjs7QUFFQTtFQUNFLHNCQUFzQjtBQUN4Qjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixpQkFBaUI7RUFDakIsU0FBUztFQUNULCtCQUErQjtFQUMvQixrQkFBa0I7RUFDbEIsdUdBQXVHO0VBQ3ZHOztvREFFa0Q7QUFDcEQ7O0FBRUE7RUFDRSx3QkFBd0I7QUFDMUI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsd0JBQXdCO0VBQ3hCLGNBQWM7RUFDZCwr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RUE7SUFDRSxrQkFBa0I7SUFDbEIsbUJBQW1CO0VBQ3JCOztFQUVBO0lBQ0UsZ0RBQWdEO0lBQ2hELGNBQWM7RUFDaEI7O0VBRUE7SUFDRSxtQkFBbUI7SUFDbkIsV0FBVztJQUNYLG9CQUFvQjtFQUN0Qjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxXQUFXO0lBQ1gsaUJBQWlCO0VBQ25COztFQUVBO0lBQ0UsY0FBYztJQUNkLFdBQVc7SUFDWCxtQkFBbUI7RUFDckI7O0VBRUE7SUFDRSxhQUFhO0lBQ2Isa0JBQWtCO0VBQ3BCOztFQUVBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsV0FBVztJQUNYLHVCQUF1QjtJQUN2QixVQUFVO0VBQ1o7O0VBRUE7SUFDRSwwQkFBMEI7RUFDNUI7QUFDRjs7QUFFQTtFQUNFOzs7SUFHRSxnQ0FBZ0M7SUFDaEMscUNBQXFDO0lBQ3JDLHVDQUF1QztJQUN2QyxzQ0FBc0M7RUFDeEM7QUFDRlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCI6cm9vdCB7XFxyXFxuICBjb2xvci1zY2hlbWU6IGxpZ2h0O1xcclxcblxcclxcbiAgLS1wYWdlLWJnOiAjZWVmMmZmO1xcclxcbiAgLS1zdXJmYWNlOiAjZmZmO1xcclxcbiAgLS1zdXJmYWNlLW11dGVkOiAjZjhmYWZjO1xcclxcbiAgLS10ZXh0OiAjMTcyMDMzO1xcclxcbiAgLS10ZXh0LW11dGVkOiAjNjQ3NDhiO1xcclxcbiAgLS1ib3JkZXI6ICNlMmU4ZjA7XFxyXFxuICAtLWFjY2VudDogIzRmNDZlNTtcXHJcXG4gIC0tdGVhbS1vbmU6ICMwNTk2Njk7XFxyXFxuICAtLXRlYW0tdHdvOiAjMjU2M2ViO1xcclxcbiAgLS1wbGF5Z3JvdW5kLXNpemU6IDg7XFxyXFxuICAtLXNpemUtd2l0aC10cmF5czogMTI7XFxyXFxuICAtLWNlbGwtc2l6ZTogY2xhbXAoMTZweCwgY2FsYygoMTAwdncgLSAyODBweCkgLyB2YXIoLS1zaXplLXdpdGgtdHJheXMpKSwgNDJweCk7XFxyXFxufVxcclxcblxcclxcbioge1xcclxcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXHJcXG59XFxyXFxuXFxyXFxuYm9keSB7XFxyXFxuICBtaW4td2lkdGg6IDI4MHB4O1xcclxcbiAgbWluLWhlaWdodDogMTAwdmg7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBwYWRkaW5nOiBjbGFtcCgxNnB4LCA0dncsIDQ4cHgpO1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgZm9udC1mYW1pbHk6IEludGVyLCB1aS1zYW5zLXNlcmlmLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgXFxcIlNlZ29lIFVJXFxcIiwgc2Fucy1zZXJpZjtcXHJcXG4gIGJhY2tncm91bmQ6XFxyXFxuICAgIHJhZGlhbC1ncmFkaWVudChlbGxpcHNlIGF0IDEyJSAwJSwgcmdiKDE5OSAyMTAgMjU0IC8gNjUlKSwgdHJhbnNwYXJlbnQgNDIlKSxcXHJcXG4gICAgbGluZWFyLWdyYWRpZW50KDE0NWRlZywgI2Y4ZmFmYywgdmFyKC0tcGFnZS1iZykpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGlkZSB7XFxyXFxuICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XFxyXFxufVxcclxcblxcclxcbmJvZHkgPiAubWFpbiB7XFxyXFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XFxyXFxuICB3aWR0aDogbWluKDEwMCUsIDEwNDBweCk7XFxyXFxuICBtYXJnaW46IDAgYXV0bztcXHJcXG4gIHBhZGRpbmc6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCByZ2IoMjU1IDI1NSAyNTUgLyA4MCUpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMjhweDtcXHJcXG4gIGJhY2tncm91bmQ6IHJnYigyNTUgMjU1IDI1NSAvIDg4JSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDI0cHggNzBweCByZ2IoMzAgNDEgNTkgLyAxMiUpO1xcclxcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE2cHgpO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xcclxcbiAgZ2FwOiAyMHB4O1xcclxcbiAgbWFyZ2luOiAwIDAgMjRweDtcXHJcXG59XFxyXFxuXFxyXFxuLmhlYWRlci1hY3Rpb25zIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgZ2FwOiAxMHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLWRlc2NyIHtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMnJlbSwgNXZ3LCAzcmVtKTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDZlbTtcXHJcXG4gIGxpbmUtaGVpZ2h0OiAxO1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLW9wZW4sXFxyXFxuLmhlYWRlci1jb250YWN0LW9wZW4ge1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE1cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgM3B4IDhweCByZ2IoMTUgMjMgNDIgLyA1JSk7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBib3JkZXItY29sb3IgMTYwbXMgZWFzZSwgdHJhbnNmb3JtIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3BlbiB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZmxleDogMCAwIDQ2cHg7XFxyXFxuICB3aWR0aDogNDZweDtcXHJcXG4gIGhlaWdodDogNDZweDtcXHJcXG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IDE4cHg7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItY29udGFjdC1vcGVuIHtcXHJcXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xcclxcbiAgbWluLWhlaWdodDogNDZweDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBnYXA6IDlweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTRweDtcXHJcXG4gIGZvbnQtc2l6ZTogMC44MnJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxufVxcclxcblxcclxcbi5oZWFkZXItc2V0dGluZ3Mtb3Blbjpob3ZlcixcXHJcXG4uaGVhZGVyLWNvbnRhY3Qtb3Blbjpob3ZlciB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XFxyXFxuICBib3JkZXItY29sb3I6ICNjN2QyZmU7XFxyXFxuICBjb2xvcjogdmFyKC0tYWNjZW50KTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLWNvbnRhY3QtYmFja2Ryb3Age1xcclxcbiAgcG9zaXRpb246IGZpeGVkO1xcclxcbiAgei1pbmRleDogMjA7XFxyXFxuICBpbnNldDogMDtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgcGFkZGluZzogMjBweDtcXHJcXG4gIGJhY2tncm91bmQ6IHJnYigxNSAyMyA0MiAvIDM4JSk7XFxyXFxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoOHB4KTtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLWNvbnRhY3Qge1xcclxcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xcclxcbiAgd2lkdGg6IG1pbig2MjBweCwgMTAwJSk7XFxyXFxuICBtYXgtaGVpZ2h0OiBjYWxjKDEwMHZoIC0gNDBweCk7XFxyXFxuICBvdmVyZmxvdy15OiBhdXRvO1xcclxcbiAgcGFkZGluZzogY2xhbXAoMjRweCwgNXZ3LCA0NHB4KTtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyNHB4O1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDI0cHggNzBweCByZ2IoMTUgMjMgNDIgLyAyNCUpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtY29udGFjdC1jbG9zZSB7XFxyXFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxyXFxuICB0b3A6IDE2cHg7XFxyXFxuICByaWdodDogMTZweDtcXHJcXG4gIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICB3aWR0aDogMzhweDtcXHJcXG4gIGhlaWdodDogMzhweDtcXHJcXG4gIHBhZGRpbmc6IDA7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMTVweDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtZXllYnJvdyB7XFxyXFxuICBtYXJnaW46IDAgMCAxNHB4O1xcclxcbiAgY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxuICBmb250LXNpemU6IDAuNzJyZW07XFxyXFxuICBmb250LXdlaWdodDogODUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMTRlbTtcXHJcXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1jb250YWN0IGgyIHtcXHJcXG4gIG1hcmdpbjogMDtcXHJcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMnJlbSwgN3Z3LCAzLjJyZW0pO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjA0NWVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDE7XFxyXFxufVxcclxcblxcclxcbi5jb250YWN0LWRlc2NyaXB0aW9uIHtcXHJcXG4gIG1hcmdpbjogMThweCAwIDI4cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBsaW5lLWhlaWdodDogMS43O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rcyB7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMywgbWlubWF4KDAsIDFmcikpO1xcclxcbiAgZ2FwOiAxMHB4O1xcclxcbiAgcGFkZGluZy10b3A6IDI0cHg7XFxyXFxuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtbGlua3MgYSB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgbWluLWhlaWdodDogODZweDtcXHJcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxyXFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxyXFxuICBnYXA6IDhweDtcXHJcXG4gIHBhZGRpbmc6IDE0cHg7XFxyXFxuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbiAgYm9yZGVyLXJhZGl1czogMTVweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xcclxcbiAgdHJhbnNpdGlvbjogYm9yZGVyLWNvbG9yIDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZSwgdHJhbnNmb3JtIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5jb250YWN0LWxpbmtzIGE6aG92ZXIge1xcclxcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjYzdkMmZlO1xcclxcbiAgYmFja2dyb3VuZDogI2ZmZjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtbGlua3Mgc3Ryb25nLFxcclxcbi5jb250YWN0LWxpbmtzIHNtYWxsIHtcXHJcXG4gIGRpc3BsYXk6IGJsb2NrO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rcyBzdHJvbmcge1xcclxcbiAgZm9udC1zaXplOiAwLjg2cmVtO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFjdC1saW5rcyBzbWFsbCB7XFxyXFxuICBtYXJnaW4tdG9wOiA1cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuNjhyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS4zNTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhY3QtbGluay1hcnJvdyB7XFxyXFxuICBhbGlnbi1zZWxmOiBmbGV4LXN0YXJ0O1xcclxcbiAgY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxuICBmb250LXNpemU6IDFyZW07XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyB7XFxyXFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxyXFxuICB6LWluZGV4OiA1O1xcclxcbiAgdG9wOiA5OHB4O1xcclxcbiAgcmlnaHQ6IGNsYW1wKDIycHgsIDV2dywgNDhweCk7XFxyXFxuICBkaXNwbGF5OiBncmlkO1xcclxcbiAgd2lkdGg6IG1pbigzNDBweCwgY2FsYygxMDAlIC0gNDRweCkpO1xcclxcbiAgZ2FwOiAxNnB4O1xcclxcbiAgcGFkZGluZzogMjBweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDE4cHggNTBweCByZ2IoMTUgMjMgNDIgLyAxOCUpO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3MtY2xvc2UsXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWdyaWQ7XFxyXFxuICB3aWR0aDogMzhweDtcXHJcXG4gIGhlaWdodDogMzhweDtcXHJcXG4gIG1pbi1oZWlnaHQ6IDM4cHg7XFxyXFxuICBwYWRkaW5nOiAwO1xcclxcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDE2cHg7XFxyXFxuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiBjb2xvciAxNjBtcyBlYXNlLCBiYWNrZ3JvdW5kIDE2MG1zIGVhc2U7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncy1jbG9zZSB7XFxyXFxuICBqdXN0aWZ5LXNlbGY6IGVuZDtcXHJcXG59XFxyXFxuXFxyXFxuLnBvcHVwLXNldHRpbmdzLXNhdmUge1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1hY2NlbnQpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbn1cXHJcXG5cXHJcXG4ucG9wdXAtc2V0dGluZ3Mtc2F2ZTpkaXNhYmxlZCB7XFxyXFxuICBvcGFjaXR5OiAwLjU1O1xcclxcbiAgY3Vyc29yOiBub3QtYWxsb3dlZDtcXHJcXG4gIHRyYW5zZm9ybTogbm9uZTtcXHJcXG4gIGJveC1zaGFkb3c6IG5vbmU7XFxyXFxufVxcclxcblxcclxcbi5wb3B1cC1zZXR0aW5ncyBbaGVhZGVyLXNldHRpbmdzLWlucHV0c10ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIGF1dG87XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgZ2FwOiAxMnB4O1xcclxcbn1cXHJcXG5cXHJcXG4uaGVhZGVyLXNldHRpbmdzLWlucHV0LWxhYmVsIHtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG59XFxyXFxuXFxyXFxuLnNldHRpbmdzLW5vdGUsXFxyXFxuLnNldHRpbmdzLWVycm9yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW46IDA7XFxyXFxuICBmb250LXNpemU6IDAuNzhyZW07XFxyXFxuICBsaW5lLWhlaWdodDogMS41O1xcclxcbn1cXHJcXG5cXHJcXG4uc2V0dGluZ3Mtbm90ZSB7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxufVxcclxcblxcclxcbi5zZXR0aW5ncy1lcnJvciB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuI3BsYXlncm91bmRTaXplIHtcXHJcXG4gIHdpZHRoOiAxMDAlO1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTJweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1tdXRlZCk7XFxyXFxuICBmb250OiBpbmhlcml0O1xcclxcbn1cXHJcXG5cXHJcXG4jcGxheWdyb3VuZFNpemU6ZGlzYWJsZWQge1xcclxcbiAgb3BhY2l0eTogMC42NTtcXHJcXG4gIGN1cnNvcjogbm90LWFsbG93ZWQ7XFxyXFxufVxcclxcblxcclxcbiNwbGF5Z3JvdW5kU2l6ZTpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDI1JSk7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbltjb250YWluZXItc3RhdF0ge1xcclxcbiAgbWFyZ2luLWJvdHRvbTogMTRweDtcXHJcXG59XFxyXFxuXFxyXFxuI3N0ZXAtY291bnQge1xcclxcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XFxyXFxuICBtaW4taGVpZ2h0OiAzNHB4O1xcclxcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gIHBhZGRpbmc6IDAgMTNweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiA5OTlweDtcXHJcXG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtbXV0ZWQpO1xcclxcbiAgZm9udC1zaXplOiAwLjg1cmVtO1xcclxcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXHJcXG4gIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItYnRuIHtcXHJcXG4gIGRpc3BsYXk6IGZsZXg7XFxyXFxuICBmbGV4LXdyYXA6IHdyYXA7XFxyXFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICBnYXA6IDEwcHg7XFxyXFxuICBtYXJnaW46IDAgMCAyOHB4O1xcclxcbn1cXHJcXG5cXHJcXG5idXR0b24ge1xcclxcbiAgbWluLWhlaWdodDogNDJweDtcXHJcXG4gIHBhZGRpbmc6IDAgMTdweDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxM3B4O1xcclxcbiAgY29sb3I6IHZhcigtLXRleHQpO1xcclxcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XFxyXFxuICBib3gtc2hhZG93OiAwIDJweCA1cHggcmdiKDE1IDIzIDQyIC8gNCUpO1xcclxcbiAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgZm9udDogaW5oZXJpdDtcXHJcXG4gIGZvbnQtc2l6ZTogMC44MnJlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA3NTA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4wNDVlbTtcXHJcXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNjBtcyBlYXNlLCBib3gtc2hhZG93IDE2MG1zIGVhc2UsIGJhY2tncm91bmQgMTYwbXMgZWFzZTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmZvY3VzLXZpc2libGUsXFxyXFxuLmhlYWRlci1zZXR0aW5ncy1vcGVuOmZvY3VzLXZpc2libGUsXFxyXFxuLnBvcHVwLXNldHRpbmdzIGE6Zm9jdXMtdmlzaWJsZSB7XFxyXFxuICBvdXRsaW5lOiAzcHggc29saWQgcmdiKDk5IDEwMiAyNDEgLyA0NSUpO1xcclxcbiAgb3V0bGluZS1vZmZzZXQ6IDNweDtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmhvdmVyIHtcXHJcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgN3B4IDE2cHggcmdiKDE1IDIzIDQyIC8gMTAlKTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmFjdGl2ZSB7XFxyXFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XFxyXFxufVxcclxcblxcclxcbi5zdGVwLWJ0biB7XFxyXFxuICBib3JkZXItY29sb3I6IHZhcigtLWFjY2VudCk7XFxyXFxuICBjb2xvcjogI2ZmZjtcXHJcXG4gIGJhY2tncm91bmQ6IHZhcigtLWFjY2VudCk7XFxyXFxufVxcclxcblxcclxcbi5zdGFydC1idG4ge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjMDU5NjY5O1xcclxcbiAgY29sb3I6ICNmZmY7XFxyXFxuICBiYWNrZ3JvdW5kOiAjMDU5NjY5O1xcclxcbn1cXHJcXG5cXHJcXG4uc3RhcnQtYnRuLmFjdGl2YXRlZCB7XFxyXFxuICBib3JkZXItY29sb3I6ICNlYTU4MGM7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZWE1ODBjO1xcclxcbiAgYm94LXNoYWRvdzogMCAwIDAgNHB4IHJnYigyMzQgODggMTIgLyAxNSUpO1xcclxcbn1cXHJcXG5cXHJcXG4uc3RvcC1idG46aG92ZXIge1xcclxcbiAgYm9yZGVyLWNvbG9yOiAjY2JkNWUxO1xcclxcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0biB7XFxyXFxuICBjb2xvcjogI2I5MWMxYztcXHJcXG59XFxyXFxuXFxyXFxuLnJlc2V0LWJ0bjpob3ZlciB7XFxyXFxuICBib3JkZXItY29sb3I6ICNmZWNhY2E7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLW1haW4ge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogbWlubWF4KDAsIDFmcikgbWF4LWNvbnRlbnQgbWlubWF4KDAsIDFmcik7XFxyXFxuICBhbGlnbi1pdGVtczogc3RhcnQ7XFxyXFxuICBnYXA6IGNsYW1wKDEycHgsIDN2dywgMzJweCk7XFxyXFxuICBtYXJnaW4tYm90dG9tOiA0MHB4O1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIHZhcigtLWNlbGwtc2l6ZSkpO1xcclxcbiAgZ3JpZC1hdXRvLXJvd3M6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBhbGlnbi1jb250ZW50OiBzdGFydDtcXHJcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcclxcbiAgZ2FwOiA4cHg7XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZzo6YmVmb3JlIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAxIC8gLTE7XFxyXFxuICBtYXJnaW4tYm90dG9tOiAycHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBmb250LXNpemU6IDAuN3JlbTtcXHJcXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XFxyXFxuICBsZXR0ZXItc3BhY2luZzogMC4xZW07XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXItZHJhZy50ZWFtMSB7XFxyXFxuICBncmlkLWNvbHVtbjogMTtcXHJcXG4gIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udGFpbmVyLWRyYWcudGVhbTE6OmJlZm9yZSB7XFxyXFxuICBjb250ZW50OiBcXFwiVEVBTSAxXFxcIjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1ncmlkIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIHdpZHRoOiBtYXgtY29udGVudDtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XFxyXFxuICBib3JkZXItcmFkaXVzOiAxMXB4O1xcclxcbiAgYmFja2dyb3VuZDogI2ZmZjtcXHJcXG4gIGJveC1zaGFkb3c6IDAgMTJweCAzMHB4IHJnYigxNSAyMyA0MiAvIDklKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyb3AtdGFyZ2V0LXJvdyB7XFxyXFxuICBkaXNwbGF5OiBmbGV4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQge1xcclxcbiAgZGlzcGxheTogZ3JpZDtcXHJcXG4gIGZsZXg6IDAgMCB2YXIoLS1jZWxsLXNpemUpO1xcclxcbiAgd2lkdGg6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBoZWlnaHQ6IHZhcigtLWNlbGwtc2l6ZSk7XFxyXFxuICBwbGFjZS1pdGVtczogY2VudGVyO1xcclxcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcXHJcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XFxyXFxuICBiYWNrZ3JvdW5kOiAjZmZmO1xcclxcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJvcC10YXJnZXQ6aG92ZXIge1xcclxcbiAgYmFja2dyb3VuZDogI2VlZjJmZjtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gIGdyaWQtY29sdW1uOiAzO1xcclxcbiAganVzdGlmeS1zZWxmOiBzdGFydDtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbnRhaW5lci1kcmFnLnRlYW0yOjpiZWZvcmUge1xcclxcbiAgY29udGVudDogXFxcIlRFQU0gMlxcXCI7XFxyXFxufVxcclxcblxcclxcbi5kcmFnIHtcXHJcXG4gIGRpc3BsYXk6IGJsb2NrO1xcclxcbiAgd2lkdGg6IDc0JTtcXHJcXG4gIGhlaWdodDogNzQlO1xcclxcbiAgcGFkZGluZzogMDtcXHJcXG4gIGJvcmRlcjogMDtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXHJcXG4gIGFuaW1hdGlvbjogYXBwZWFyIDE4MG1zIGVhc2Utb3V0O1xcclxcbiAgY3Vyc29yOiBncmFiO1xcclxcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxyXFxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTQwbXMgZWFzZSwgYm94LXNoYWRvdyAxNDBtcyBlYXNlO1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpmb2N1cy12aXNpYmxlIHtcXHJcXG4gIG91dGxpbmU6IDNweCBzb2xpZCByZ2IoOTkgMTAyIDI0MSAvIDQ1JSk7XFxyXFxuICBvdXRsaW5lLW9mZnNldDogM3B4O1xcclxcbn1cXHJcXG5cXHJcXG4uZHJhZzpob3ZlciB7XFxyXFxuICB6LWluZGV4OiAxO1xcclxcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcXHJcXG4gIGJveC1zaGFkb3c6IDAgNXB4IDEycHggcmdiKDE1IDIzIDQyIC8gMjIlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmRyYWc6YWN0aXZlIHtcXHJcXG4gIGN1cnNvcjogZ3JhYmJpbmc7XFxyXFxufVxcclxcblxcclxcbi5jb2xvclRlYW0xIHtcXHJcXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxNDVkZWcsICMzNGQzOTksIHZhcigtLXRlYW0tb25lKSk7XFxyXFxuICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAxcHggcmdiKDQgMTIwIDg3IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuLmNvbG9yVGVhbTIge1xcclxcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE0NWRlZywgIzYwYTVmYSwgdmFyKC0tdGVhbS10d28pKTtcXHJcXG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDFweCByZ2IoMjkgNzggMjE2IC8gMjAlKTtcXHJcXG59XFxyXFxuXFxyXFxuQGtleWZyYW1lcyBhcHBlYXIge1xcclxcbiAgZnJvbSB7XFxyXFxuICAgIG9wYWNpdHk6IDAuNDtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgwLjgyKTtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIHRvIHtcXHJcXG4gICAgb3BhY2l0eTogMTtcXHJcXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxKTtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXFxyXFxuLmZvb3RlciB7XFxyXFxuICBwYWRkaW5nLXRvcDogMjZweDtcXHJcXG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xcclxcbn1cXHJcXG5cXHJcXG4uZm9vdGVyIGgyIHtcXHJcXG4gIG1hcmdpbjogMCAwIDEwcHg7XFxyXFxuICBmb250LXNpemU6IDEuMDVyZW07XFxyXFxuICBmb250LXdlaWdodDogNzUwO1xcclxcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XFxyXFxufVxcclxcblxcclxcbi5mb290ZXIgcCB7XFxyXFxuICBtYXJnaW46IDAgMCAyNHB4O1xcclxcbiAgcGFkZGluZzogMTZweCAxOHB4O1xcclxcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcXHJcXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XFxyXFxuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XFxyXFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLW11dGVkKTtcXHJcXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xcclxcbiAgbGluZS1oZWlnaHQ6IDEuNzU7XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAobWF4LXdpZHRoOiA2ODBweCkge1xcclxcbiAgOnJvb3Qge1xcclxcbiAgICAtLWNlbGwtc2l6ZTogbWluKDQycHgsIGNhbGMoKDEwMHZ3IC0gNzJweCkgLyB2YXIoLS1wbGF5Z3JvdW5kLXNpemUpKSk7XFxyXFxuICB9XFxyXFxuXFxyXFxuICBib2R5IHtcXHJcXG4gICAgcGFkZGluZzogMTJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIGJvZHkgPiAubWFpbiB7XFxyXFxuICAgIHBhZGRpbmc6IDIycHggMTZweDtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogMjJweDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWluZXItbWFpbiB7XFxyXFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcXHJcXG4gICAgZ2FwOiAyNHB4IDEwcHg7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWdyaWQge1xcclxcbiAgICBncmlkLWNvbHVtbjogMSAvIC0xO1xcclxcbiAgICBncmlkLXJvdzogMTtcXHJcXG4gICAganVzdGlmeS1zZWxmOiBjZW50ZXI7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuY29udGFpbmVyLWRyYWcudGVhbTEge1xcclxcbiAgICBncmlkLWNvbHVtbjogMTtcXHJcXG4gICAgZ3JpZC1yb3c6IDI7XFxyXFxuICAgIGp1c3RpZnktc2VsZjogZW5kO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmNvbnRhaW5lci1kcmFnLnRlYW0yIHtcXHJcXG4gICAgZ3JpZC1jb2x1bW46IDI7XFxyXFxuICAgIGdyaWQtcm93OiAyO1xcclxcbiAgICBqdXN0aWZ5LXNlbGY6IHN0YXJ0O1xcclxcbiAgfVxcclxcblxcclxcbiAgLmZvb3RlciBwIHtcXHJcXG4gICAgcGFkZGluZzogMTRweDtcXHJcXG4gICAgZm9udC1zaXplOiAwLjg0cmVtO1xcclxcbiAgfVxcclxcblxcclxcbiAgLmhlYWRlci1jb250YWN0LW9wZW4gc3BhbiB7XFxyXFxuICAgIGRpc3BsYXk6IG5vbmU7XFxyXFxuICB9XFxyXFxuXFxyXFxuICAuaGVhZGVyLWNvbnRhY3Qtb3BlbiB7XFxyXFxuICAgIHdpZHRoOiA0NnB4O1xcclxcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXHJcXG4gICAgcGFkZGluZzogMDtcXHJcXG4gIH1cXHJcXG5cXHJcXG4gIC5jb250YWN0LWxpbmtzIHtcXHJcXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XFxyXFxuICB9XFxyXFxufVxcclxcblxcclxcbkBtZWRpYSAocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjogcmVkdWNlKSB7XFxyXFxuICAqLFxcclxcbiAgKjo6YmVmb3JlLFxcclxcbiAgKjo6YWZ0ZXIge1xcclxcbiAgICBzY3JvbGwtYmVoYXZpb3I6IGF1dG8gIWltcG9ydGFudDtcXHJcXG4gICAgYW5pbWF0aW9uLWR1cmF0aW9uOiAwLjAxbXMgIWltcG9ydGFudDtcXHJcXG4gICAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogMSAhaW1wb3J0YW50O1xcclxcbiAgICB0cmFuc2l0aW9uLWR1cmF0aW9uOiAwLjAxbXMgIWltcG9ydGFudDtcXHJcXG4gIH1cXHJcXG59XFxyXFxuXCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiIsIlwidXNlIHN0cmljdFwiO1xuXG4vKlxuICBNSVQgTGljZW5zZSBodHRwOi8vd3d3Lm9wZW5zb3VyY2Uub3JnL2xpY2Vuc2VzL21pdC1saWNlbnNlLnBocFxuICBBdXRob3IgVG9iaWFzIEtvcHBlcnMgQHNva3JhXG4qL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoY3NzV2l0aE1hcHBpbmdUb1N0cmluZykge1xuICB2YXIgbGlzdCA9IFtdO1xuXG4gIC8vIHJldHVybiB0aGUgbGlzdCBvZiBtb2R1bGVzIGFzIGNzcyBzdHJpbmdcbiAgbGlzdC50b1N0cmluZyA9IGZ1bmN0aW9uIHRvU3RyaW5nKCkge1xuICAgIHJldHVybiB0aGlzLm1hcChmdW5jdGlvbiAoaXRlbSkge1xuICAgICAgdmFyIGNvbnRlbnQgPSBcIlwiO1xuICAgICAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBpdGVtWzVdICE9PSBcInVuZGVmaW5lZFwiO1xuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKTtcbiAgICAgIH1cbiAgICAgIGlmIChuZWVkTGF5ZXIpIHtcbiAgICAgICAgY29udGVudCArPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgY29udGVudCArPSBjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKGl0ZW0pO1xuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzRdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICByZXR1cm4gY29udGVudDtcbiAgICB9KS5qb2luKFwiXCIpO1xuICB9O1xuXG4gIC8vIGltcG9ydCBhIGxpc3Qgb2YgbW9kdWxlcyBpbnRvIHRoZSBsaXN0XG4gIGxpc3QuaSA9IGZ1bmN0aW9uIGkobW9kdWxlcywgbWVkaWEsIGRlZHVwZSwgc3VwcG9ydHMsIGxheWVyKSB7XG4gICAgaWYgKHR5cGVvZiBtb2R1bGVzID09PSBcInN0cmluZ1wiKSB7XG4gICAgICBtb2R1bGVzID0gW1tudWxsLCBtb2R1bGVzLCB1bmRlZmluZWRdXTtcbiAgICB9XG4gICAgdmFyIGFscmVhZHlJbXBvcnRlZE1vZHVsZXMgPSB7fTtcbiAgICBpZiAoZGVkdXBlKSB7XG4gICAgICBmb3IgKHZhciBrID0gMDsgayA8IHRoaXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgdmFyIGlkID0gdGhpc1trXVswXTtcbiAgICAgICAgaWYgKGlkICE9IG51bGwpIHtcbiAgICAgICAgICBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzW2lkXSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yICh2YXIgX2sgPSAwOyBfayA8IG1vZHVsZXMubGVuZ3RoOyBfaysrKSB7XG4gICAgICB2YXIgaXRlbSA9IFtdLmNvbmNhdChtb2R1bGVzW19rXSk7XG4gICAgICBpZiAoZGVkdXBlICYmIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaXRlbVswXV0pIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGxheWVyICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgaXRlbVs1XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbGF5ZXJcIi5jb25jYXQoaXRlbVs1XS5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KGl0ZW1bNV0pIDogXCJcIiwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG1lZGlhKSB7XG4gICAgICAgIGlmICghaXRlbVsyXSkge1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbWVkaWEgXCIuY29uY2F0KGl0ZW1bMl0sIFwiIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzJdID0gbWVkaWE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChzdXBwb3J0cykge1xuICAgICAgICBpZiAoIWl0ZW1bNF0pIHtcbiAgICAgICAgICBpdGVtWzRdID0gXCJcIi5jb25jYXQoc3VwcG9ydHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs0XSA9IHN1cHBvcnRzO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBsaXN0LnB1c2goaXRlbSk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gbGlzdDtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0ZW0pIHtcbiAgdmFyIGNvbnRlbnQgPSBpdGVtWzFdO1xuICB2YXIgY3NzTWFwcGluZyA9IGl0ZW1bM107XG4gIGlmICghY3NzTWFwcGluZykge1xuICAgIHJldHVybiBjb250ZW50O1xuICB9XG4gIGlmICh0eXBlb2YgYnRvYSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgdmFyIGJhc2U2NCA9IGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KGNzc01hcHBpbmcpKSkpO1xuICAgIHZhciBkYXRhID0gXCJzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtjaGFyc2V0PXV0Zi04O2Jhc2U2NCxcIi5jb25jYXQoYmFzZTY0KTtcbiAgICB2YXIgc291cmNlTWFwcGluZyA9IFwiLyojIFwiLmNvbmNhdChkYXRhLCBcIiAqL1wiKTtcbiAgICB2YXIgc291cmNlVVJMcyA9IGNzc01hcHBpbmcuc291cmNlcy5tYXAoZnVuY3Rpb24gKHNvdXJjZSkge1xuICAgICAgcmV0dXJuIFwiLyojIHNvdXJjZVVSTD1cIi5jb25jYXQoY3NzTWFwcGluZy5zb3VyY2VSb290IHx8IFwiXCIpLmNvbmNhdChzb3VyY2UsIFwiICovXCIpO1xuICAgIH0pO1xuICAgIHJldHVybiBbY29udGVudF0uY29uY2F0KHNvdXJjZVVSTHMpLmNvbmNhdChbc291cmNlTWFwcGluZ10pLmpvaW4oXCJcXG5cIik7XG4gIH1cbiAgcmV0dXJuIFtjb250ZW50XS5qb2luKFwiXFxuXCIpO1xufTsiLCJcbiAgICAgIGltcG9ydCBBUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanNcIjtcbiAgICAgIGltcG9ydCBkb21BUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydEZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qc1wiO1xuICAgICAgaW1wb3J0IHNldEF0dHJpYnV0ZXMgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRTdHlsZUVsZW1lbnQgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanNcIjtcbiAgICAgIGltcG9ydCBzdHlsZVRhZ1RyYW5zZm9ybUZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanNcIjtcbiAgICAgIGltcG9ydCBjb250ZW50LCAqIGFzIG5hbWVkRXhwb3J0IGZyb20gXCIhIS4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGUuY3NzXCI7XG4gICAgICBcbiAgICAgIFxuXG52YXIgb3B0aW9ucyA9IHt9O1xuXG5vcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtID0gc3R5bGVUYWdUcmFuc2Zvcm1Gbjtcbm9wdGlvbnMuc2V0QXR0cmlidXRlcyA9IHNldEF0dHJpYnV0ZXM7XG5cbiAgICAgIG9wdGlvbnMuaW5zZXJ0ID0gaW5zZXJ0Rm4uYmluZChudWxsLCBcImhlYWRcIik7XG4gICAgXG5vcHRpb25zLmRvbUFQSSA9IGRvbUFQSTtcbm9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50ID0gaW5zZXJ0U3R5bGVFbGVtZW50O1xuXG52YXIgdXBkYXRlID0gQVBJKGNvbnRlbnQsIG9wdGlvbnMpO1xuXG5cblxuZXhwb3J0ICogZnJvbSBcIiEhLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9zdHlsZS5jc3NcIjtcbiAgICAgICBleHBvcnQgZGVmYXVsdCBjb250ZW50ICYmIGNvbnRlbnQubG9jYWxzID8gY29udGVudC5sb2NhbHMgOiB1bmRlZmluZWQ7XG4iLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIHN0eWxlc0luRE9NID0gW107XG5cbmZ1bmN0aW9uIGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpIHtcbiAgdmFyIHJlc3VsdCA9IC0xO1xuXG4gIGZvciAodmFyIGkgPSAwOyBpIDwgc3R5bGVzSW5ET00ubGVuZ3RoOyBpKyspIHtcbiAgICBpZiAoc3R5bGVzSW5ET01baV0uaWRlbnRpZmllciA9PT0gaWRlbnRpZmllcikge1xuICAgICAgcmVzdWx0ID0gaTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiByZXN1bHQ7XG59XG5cbmZ1bmN0aW9uIG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKSB7XG4gIHZhciBpZENvdW50TWFwID0ge307XG4gIHZhciBpZGVudGlmaWVycyA9IFtdO1xuXG4gIGZvciAodmFyIGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgIHZhciBpdGVtID0gbGlzdFtpXTtcbiAgICB2YXIgaWQgPSBvcHRpb25zLmJhc2UgPyBpdGVtWzBdICsgb3B0aW9ucy5iYXNlIDogaXRlbVswXTtcbiAgICB2YXIgY291bnQgPSBpZENvdW50TWFwW2lkXSB8fCAwO1xuICAgIHZhciBpZGVudGlmaWVyID0gXCJcIi5jb25jYXQoaWQsIFwiIFwiKS5jb25jYXQoY291bnQpO1xuICAgIGlkQ291bnRNYXBbaWRdID0gY291bnQgKyAxO1xuICAgIHZhciBpbmRleEJ5SWRlbnRpZmllciA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgIHZhciBvYmogPSB7XG4gICAgICBjc3M6IGl0ZW1bMV0sXG4gICAgICBtZWRpYTogaXRlbVsyXSxcbiAgICAgIHNvdXJjZU1hcDogaXRlbVszXSxcbiAgICAgIHN1cHBvcnRzOiBpdGVtWzRdLFxuICAgICAgbGF5ZXI6IGl0ZW1bNV1cbiAgICB9O1xuXG4gICAgaWYgKGluZGV4QnlJZGVudGlmaWVyICE9PSAtMSkge1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnJlZmVyZW5jZXMrKztcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS51cGRhdGVyKG9iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZhciB1cGRhdGVyID0gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucyk7XG4gICAgICBvcHRpb25zLmJ5SW5kZXggPSBpO1xuICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKGksIDAsIHtcbiAgICAgICAgaWRlbnRpZmllcjogaWRlbnRpZmllcixcbiAgICAgICAgdXBkYXRlcjogdXBkYXRlcixcbiAgICAgICAgcmVmZXJlbmNlczogMVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWRlbnRpZmllcnMucHVzaChpZGVudGlmaWVyKTtcbiAgfVxuXG4gIHJldHVybiBpZGVudGlmaWVycztcbn1cblxuZnVuY3Rpb24gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucykge1xuICB2YXIgYXBpID0gb3B0aW9ucy5kb21BUEkob3B0aW9ucyk7XG4gIGFwaS51cGRhdGUob2JqKTtcblxuICB2YXIgdXBkYXRlciA9IGZ1bmN0aW9uIHVwZGF0ZXIobmV3T2JqKSB7XG4gICAgaWYgKG5ld09iaikge1xuICAgICAgaWYgKG5ld09iai5jc3MgPT09IG9iai5jc3MgJiYgbmV3T2JqLm1lZGlhID09PSBvYmoubWVkaWEgJiYgbmV3T2JqLnNvdXJjZU1hcCA9PT0gb2JqLnNvdXJjZU1hcCAmJiBuZXdPYmouc3VwcG9ydHMgPT09IG9iai5zdXBwb3J0cyAmJiBuZXdPYmoubGF5ZXIgPT09IG9iai5sYXllcikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGFwaS51cGRhdGUob2JqID0gbmV3T2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXBpLnJlbW92ZSgpO1xuICAgIH1cbiAgfTtcblxuICByZXR1cm4gdXBkYXRlcjtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAobGlzdCwgb3B0aW9ucykge1xuICBvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcbiAgbGlzdCA9IGxpc3QgfHwgW107XG4gIHZhciBsYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucyk7XG4gIHJldHVybiBmdW5jdGlvbiB1cGRhdGUobmV3TGlzdCkge1xuICAgIG5ld0xpc3QgPSBuZXdMaXN0IHx8IFtdO1xuXG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHZhciBpZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW2ldO1xuICAgICAgdmFyIGluZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleF0ucmVmZXJlbmNlcy0tO1xuICAgIH1cblxuICAgIHZhciBuZXdMYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obmV3TGlzdCwgb3B0aW9ucyk7XG5cbiAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgX2krKykge1xuICAgICAgdmFyIF9pZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW19pXTtcblxuICAgICAgdmFyIF9pbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKF9pZGVudGlmaWVyKTtcblxuICAgICAgaWYgKHN0eWxlc0luRE9NW19pbmRleF0ucmVmZXJlbmNlcyA9PT0gMCkge1xuICAgICAgICBzdHlsZXNJbkRPTVtfaW5kZXhdLnVwZGF0ZXIoKTtcblxuICAgICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoX2luZGV4LCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsYXN0SWRlbnRpZmllcnMgPSBuZXdMYXN0SWRlbnRpZmllcnM7XG4gIH07XG59OyIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgbWVtbyA9IHt9O1xuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5cbmZ1bmN0aW9uIGdldFRhcmdldCh0YXJnZXQpIHtcbiAgaWYgKHR5cGVvZiBtZW1vW3RhcmdldF0gPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICB2YXIgc3R5bGVUYXJnZXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRhcmdldCk7IC8vIFNwZWNpYWwgY2FzZSB0byByZXR1cm4gaGVhZCBvZiBpZnJhbWUgaW5zdGVhZCBvZiBpZnJhbWUgaXRzZWxmXG5cbiAgICBpZiAod2luZG93LkhUTUxJRnJhbWVFbGVtZW50ICYmIHN0eWxlVGFyZ2V0IGluc3RhbmNlb2Ygd2luZG93LkhUTUxJRnJhbWVFbGVtZW50KSB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBUaGlzIHdpbGwgdGhyb3cgYW4gZXhjZXB0aW9uIGlmIGFjY2VzcyB0byBpZnJhbWUgaXMgYmxvY2tlZFxuICAgICAgICAvLyBkdWUgdG8gY3Jvc3Mtb3JpZ2luIHJlc3RyaWN0aW9uc1xuICAgICAgICBzdHlsZVRhcmdldCA9IHN0eWxlVGFyZ2V0LmNvbnRlbnREb2N1bWVudC5oZWFkO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAvLyBpc3RhbmJ1bCBpZ25vcmUgbmV4dFxuICAgICAgICBzdHlsZVRhcmdldCA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgbWVtb1t0YXJnZXRdID0gc3R5bGVUYXJnZXQ7XG4gIH1cblxuICByZXR1cm4gbWVtb1t0YXJnZXRdO1xufVxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5cblxuZnVuY3Rpb24gaW5zZXJ0QnlTZWxlY3RvcihpbnNlcnQsIHN0eWxlKSB7XG4gIHZhciB0YXJnZXQgPSBnZXRUYXJnZXQoaW5zZXJ0KTtcblxuICBpZiAoIXRhcmdldCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkNvdWxkbid0IGZpbmQgYSBzdHlsZSB0YXJnZXQuIFRoaXMgcHJvYmFibHkgbWVhbnMgdGhhdCB0aGUgdmFsdWUgZm9yIHRoZSAnaW5zZXJ0JyBwYXJhbWV0ZXIgaXMgaW52YWxpZC5cIik7XG4gIH1cblxuICB0YXJnZXQuYXBwZW5kQ2hpbGQoc3R5bGUpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydEJ5U2VsZWN0b3I7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpIHtcbiAgdmFyIGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3R5bGVcIik7XG4gIG9wdGlvbnMuc2V0QXR0cmlidXRlcyhlbGVtZW50LCBvcHRpb25zLmF0dHJpYnV0ZXMpO1xuICBvcHRpb25zLmluc2VydChlbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xuICByZXR1cm4gZWxlbWVudDtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzKHN0eWxlRWxlbWVudCkge1xuICB2YXIgbm9uY2UgPSB0eXBlb2YgX193ZWJwYWNrX25vbmNlX18gIT09IFwidW5kZWZpbmVkXCIgPyBfX3dlYnBhY2tfbm9uY2VfXyA6IG51bGw7XG5cbiAgaWYgKG5vbmNlKSB7XG4gICAgc3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcIm5vbmNlXCIsIG5vbmNlKTtcbiAgfVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9IHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlczsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaikge1xuICB2YXIgY3NzID0gXCJcIjtcblxuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQob2JqLnN1cHBvcnRzLCBcIikge1wiKTtcbiAgfVxuXG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJAbWVkaWEgXCIuY29uY2F0KG9iai5tZWRpYSwgXCIge1wiKTtcbiAgfVxuXG4gIHZhciBuZWVkTGF5ZXIgPSB0eXBlb2Ygb2JqLmxheWVyICE9PSBcInVuZGVmaW5lZFwiO1xuXG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJAbGF5ZXJcIi5jb25jYXQob2JqLmxheWVyLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQob2JqLmxheWVyKSA6IFwiXCIsIFwiIHtcIik7XG4gIH1cblxuICBjc3MgKz0gb2JqLmNzcztcblxuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG5cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuXG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cblxuICB2YXIgc291cmNlTWFwID0gb2JqLnNvdXJjZU1hcDtcblxuICBpZiAoc291cmNlTWFwICYmIHR5cGVvZiBidG9hICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgY3NzICs9IFwiXFxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxcIi5jb25jYXQoYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoc291cmNlTWFwKSkpKSwgXCIgKi9cIik7XG4gIH0gLy8gRm9yIG9sZCBJRVxuXG4gIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAgKi9cblxuXG4gIG9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG59XG5cbmZ1bmN0aW9uIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpIHtcbiAgLy8gaXN0YW5idWwgaWdub3JlIGlmXG4gIGlmIChzdHlsZUVsZW1lbnQucGFyZW50Tm9kZSA9PT0gbnVsbCkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHN0eWxlRWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudCk7XG59XG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cblxuXG5mdW5jdGlvbiBkb21BUEkob3B0aW9ucykge1xuICB2YXIgc3R5bGVFbGVtZW50ID0gb3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucyk7XG4gIHJldHVybiB7XG4gICAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUob2JqKSB7XG4gICAgICBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaik7XG4gICAgfSxcbiAgICByZW1vdmU6IGZ1bmN0aW9uIHJlbW92ZSgpIHtcbiAgICAgIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpO1xuICAgIH1cbiAgfTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBkb21BUEk7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQpIHtcbiAgaWYgKHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0KSB7XG4gICAgc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQuY3NzVGV4dCA9IGNzcztcbiAgfSBlbHNlIHtcbiAgICB3aGlsZSAoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpIHtcbiAgICAgIHN0eWxlRWxlbWVudC5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCk7XG4gICAgfVxuXG4gICAgc3R5bGVFbGVtZW50LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGNzcykpO1xuICB9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gc3R5bGVUYWdUcmFuc2Zvcm07IiwiaW1wb3J0ICcuL3N0eWxlLmNzcyc7XHJcbmltcG9ydCBQbGF5Z3JvdW5kIGZyb20gJy4vbW9kdWxlcy9wbGF5Z3JvdW5kLmpzJztcclxuaW1wb3J0IERyYWdJdGVtcyBmcm9tICcuL21vZHVsZXMvZHJhZ0l0ZW1zLmpzJztcclxuaW1wb3J0IFN0b3JhZ2UgZnJvbSAnLi9tb2R1bGVzL3N0b3JhZ2UuanMnO1xyXG5pbXBvcnQgcG9wdWxhdGUgZnJvbSAnLi9tb2R1bGVzL3BvcHVsYXRlLmpzJztcclxuaW1wb3J0IGNhbGNQbGF5Z3JvdW5kIGZyb20gJy4vbW9kdWxlcy9sb2dpYy5qcyc7XHJcblxyXG5jb25zdCBzdG9yYWdlID0gbmV3IFN0b3JhZ2UoKTtcclxuY29uc3QgREVGQVVMVF9QTEFZR1JPVU5EX1NJWkUgPSA4O1xyXG5sZXQgcGxheWdyb3VuZFNpemUgPSBzdG9yYWdlLmxvYWRTaXplKCk7XHJcbmlmIChwbGF5Z3JvdW5kU2l6ZSA9PT0gbnVsbCkge1xyXG4gIHBsYXlncm91bmRTaXplID0gREVGQVVMVF9QTEFZR1JPVU5EX1NJWkU7XHJcbn1cclxubGV0IHJlZnJlc2hJbnRlcnZhbElkO1xyXG5sZXQgc3RlcENvdW50ID0gMDtcclxubGV0IGdhbWVTdGFydGVkID0gc3RvcmFnZS5pc0dhbWVTdGFydGVkKCk7XHJcblxyXG5jb25zdCBzeW5jQm9hcmRTaXppbmcgPSAoKSA9PiB7XHJcbiAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KCctLXBsYXlncm91bmQtc2l6ZScsIFN0cmluZyhwbGF5Z3JvdW5kU2l6ZSkpO1xyXG4gIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1zaXplLXdpdGgtdHJheXMnLCBTdHJpbmcocGxheWdyb3VuZFNpemUgKyA0KSk7XHJcbn07XHJcblxyXG5zeW5jQm9hcmRTaXppbmcoKTtcclxuXHJcbmNvbnN0IHBsYXlncm91bmQgPSBuZXcgUGxheWdyb3VuZChwbGF5Z3JvdW5kU2l6ZSwgcGxheWdyb3VuZFNpemUpO1xyXG5cclxuY29uc3Qgc3RlcENvdW50RE9NID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3N0ZXAtY291bnQnKTtcclxuXHJcbmNvbnN0IGRhdGEgPSBzdG9yYWdlLmxvYWQoKTtcclxucGxheWdyb3VuZC5sb2FkKGRhdGEpO1xyXG5wbGF5Z3JvdW5kLnNob3dHcmlkKCk7XHJcblxyXG5jb25zdCBkcmFnSXRlbXMgPSBuZXcgRHJhZ0l0ZW1zKCk7XHJcblxyXG5wb3B1bGF0ZShwbGF5Z3JvdW5kLCBkcmFnSXRlbXMpO1xyXG5cclxuY29uc3Qgc3luY1RlYW1DZWxscyA9ICgpID0+IHtcclxuICBbMSwgMl0uZm9yRWFjaCgodmFsdWUpID0+IHtcclxuICAgIGxldCB0cmF5Q291bnQgPSBkcmFnSXRlbXMuaXRlbXMuZmlsdGVyKChpdGVtKSA9PiBpdGVtLnggPT09IC0xXHJcbiAgICAgICYmIGl0ZW0ueSA9PT0gLTEgJiYgaXRlbS52YWx1ZSA9PT0gdmFsdWUpLmxlbmd0aDtcclxuICAgIGNvbnN0IHJlcXVpcmVkVHJheUNvdW50ID0gTWF0aC5tYXgoMCwgcGxheWdyb3VuZFNpemUgLSBwbGF5Z3JvdW5kLmdldENvdW50KHZhbHVlKSk7XHJcblxyXG4gICAgd2hpbGUgKHRyYXlDb3VudCA+IHJlcXVpcmVkVHJheUNvdW50KSB7XHJcbiAgICAgIGRyYWdJdGVtcy5oaWRlKHZhbHVlLCAtMSwgLTEpO1xyXG4gICAgICB0cmF5Q291bnQgLT0gMTtcclxuICAgIH1cclxuXHJcbiAgICB3aGlsZSAodHJheUNvdW50IDwgcmVxdWlyZWRUcmF5Q291bnQpIHtcclxuICAgICAgY29uc3QgaWQgPSBkcmFnSXRlbXMuYWRkKC0xLCAtMSwgdmFsdWUpO1xyXG4gICAgICBkcmFnSXRlbXMuc2hvdyhpZCwgLTEsIC0xKTtcclxuICAgICAgdHJheUNvdW50ICs9IDE7XHJcbiAgICB9XHJcbiAgfSk7XHJcbn07XHJcblxyXG5zeW5jVGVhbUNlbGxzKCk7XHJcblxyXG5jb25zdCBwbGF5Z3JvdW5kU2l6ZUlucHV0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3BsYXlncm91bmRTaXplJyk7XHJcbmNvbnN0IHBsYXlncm91bmRTaXplTm90ZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwbGF5Z3JvdW5kLXNpemUtbm90ZScpO1xyXG5jb25zdCBwbGF5Z3JvdW5kU2l6ZUVycm9yID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI3BsYXlncm91bmQtc2l6ZS1lcnJvcicpO1xyXG5jb25zdCBzZXR0aW5nc1NhdmVCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcucG9wdXAtc2V0dGluZ3Mtc2F2ZScpO1xyXG5jb25zdCBwb3B1cFNldHRpbmdzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLXNldHRpbmdzJyk7XHJcbmNvbnN0IGNvbnRhY3RPcGVuQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmhlYWRlci1jb250YWN0LW9wZW4nKTtcclxuY29uc3QgY29udGFjdEJhY2tkcm9wID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLWNvbnRhY3QtYmFja2Ryb3AnKTtcclxuY29uc3QgY29udGFjdENsb3NlQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnBvcHVwLWNvbnRhY3QtY2xvc2UnKTtcclxuXHJcbmNvbnN0IGNsb3NlQ29udGFjdFBvcHVwID0gKCkgPT4ge1xyXG4gIGNvbnRhY3RCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRlJyk7XHJcbiAgY29udGFjdEJhY2tkcm9wLnNldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xyXG4gIGNvbnRhY3RPcGVuQnRuLmZvY3VzKCk7XHJcbn07XHJcblxyXG5jb250YWN0T3BlbkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBjb250YWN0QmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZScpO1xyXG4gIGNvbnRhY3RCYWNrZHJvcC5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XHJcbiAgY29udGFjdENsb3NlQnRuLmZvY3VzKCk7XHJcbn0pO1xyXG5cclxuY29udGFjdENsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VDb250YWN0UG9wdXApO1xyXG5cclxuY29udGFjdEJhY2tkcm9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XHJcbiAgaWYgKGV2ZW50LnRhcmdldCA9PT0gY29udGFjdEJhY2tkcm9wKSB7XHJcbiAgICBjbG9zZUNvbnRhY3RQb3B1cCgpO1xyXG4gIH1cclxufSk7XHJcblxyXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2ZW50KSA9PiB7XHJcbiAgaWYgKGV2ZW50LmtleSA9PT0gJ0VzY2FwZScgJiYgIWNvbnRhY3RCYWNrZHJvcC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGUnKSkge1xyXG4gICAgY2xvc2VDb250YWN0UG9wdXAoKTtcclxuICB9XHJcbn0pO1xyXG5cclxuY29uc3QgdXBkYXRlU2V0dGluZ3NGb3JtID0gKCkgPT4ge1xyXG4gIHBsYXlncm91bmRTaXplSW5wdXQudmFsdWUgPSBTdHJpbmcocGxheWdyb3VuZFNpemUpO1xyXG4gIHBsYXlncm91bmRTaXplSW5wdXQuZGlzYWJsZWQgPSBnYW1lU3RhcnRlZDtcclxuICBzZXR0aW5nc1NhdmVCdG4uZGlzYWJsZWQgPSBnYW1lU3RhcnRlZDtcclxuICBwbGF5Z3JvdW5kU2l6ZU5vdGUudGV4dENvbnRlbnQgPSBnYW1lU3RhcnRlZFxyXG4gICAgPyAnVGhlIGdhbWUgaGFzIHN0YXJ0ZWQuIFJlc2V0IHRvIGNob29zZSBhIG5ldyBib2FyZCBzaXplLidcclxuICAgIDogJ0Nob29zZSBhIHNxdWFyZSBib2FyZCBmcm9tIDggdG8gMTYgYmVmb3JlIHN0YXJ0aW5nIHRoZSBnYW1lLic7XHJcbiAgcGxheWdyb3VuZFNpemVFcnJvci50ZXh0Q29udGVudCA9ICcnO1xyXG59O1xyXG5cclxuY29uc3QgbWFya0dhbWVTdGFydGVkID0gKCkgPT4ge1xyXG4gIGlmICghZ2FtZVN0YXJ0ZWQpIHtcclxuICAgIGdhbWVTdGFydGVkID0gdHJ1ZTtcclxuICAgIHN0b3JhZ2UubWFya0dhbWVTdGFydGVkKCk7XHJcbiAgICB1cGRhdGVTZXR0aW5nc0Zvcm0oKTtcclxuICB9XHJcbn07XHJcblxyXG51cGRhdGVTZXR0aW5nc0Zvcm0oKTtcclxuXHJcbmZ1bmN0aW9uIGFsbG93RHJvcChldikge1xyXG4gIGV2LnByZXZlbnREZWZhdWx0KCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyYWcoZXYpIHtcclxuICBldi5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndGV4dCcsIGV2LnRhcmdldC5pZCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGRyb3AoZXYpIHtcclxuICBldi5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICBjb25zdCBpZCA9IGV2LmRhdGFUcmFuc2Zlci5nZXREYXRhKCd0ZXh0Jyk7XHJcbiAgY29uc3QgaXRlbSA9IGRyYWdJdGVtcy5nZXRJdGVtQnlJZChpZCk7XHJcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0LmNsb3Nlc3QoJy5kcm9wLXRhcmdldCcpO1xyXG4gIGlmICghaXRlbSB8fCAhdGFyZ2V0KSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBjb25zdCBmcm9tWCA9IGl0ZW0ueDtcclxuICBjb25zdCBmcm9tWSA9IGl0ZW0ueTtcclxuICBjb25zdCB7IHZhbHVlIH0gPSBpdGVtO1xyXG4gIGNvbnN0IHRvWFkgPSB0YXJnZXQuaWQuc3BsaXQoJyAnKTsgLy8gXCJjZWxsIDEgMlwiXHJcbiAgaWYgKHRvWFlbMF0gPT09ICdjZWxsJykge1xyXG4gICAgY29uc3QgdG9YID0gcGFyc2VJbnQodG9YWVsxXSwgMTApO1xyXG4gICAgY29uc3QgdG9ZID0gcGFyc2VJbnQodG9YWVsyXSwgMTApO1xyXG5cclxuICAgIGlmIChwbGF5Z3JvdW5kLmFyclt0b1ldW3RvWF0gPiAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBwbGF5Z3JvdW5kLnNldChmcm9tWSwgZnJvbVgsIDApO1xyXG4gICAgcGxheWdyb3VuZC5zZXQodG9ZLCB0b1gsIHZhbHVlKTtcclxuXHJcbiAgICBjb25zdCBuZXdJZCA9IGRyYWdJdGVtcy5hZGQodG9ZLCB0b1gsIHZhbHVlKTtcclxuICAgIGRyYWdJdGVtcy5zaG93KG5ld0lkLCB0b1ksIHRvWCk7XHJcbiAgICBkcmFnSXRlbXMuaGlkZSh2YWx1ZSwgZnJvbVksIGZyb21YKTtcclxuXHJcbiAgICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG4gIH1cclxufVxyXG5cclxuY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RhcnQtYnRuJyk7XHJcbmNvbnN0IHN0b3BCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RvcC1idG4nKTtcclxuY29uc3Qgc3RvcEdhbWUgPSAoKSA9PiB7XHJcbiAgY2xlYXJJbnRlcnZhbChyZWZyZXNoSW50ZXJ2YWxJZCk7XHJcbiAgcmVmcmVzaEludGVydmFsSWQgPSB1bmRlZmluZWQ7XHJcbiAgc3RhcnRCdG4uY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZhdGVkJyk7XHJcbn07XHJcblxyXG5jb25zdCBydW4gPSAoKSA9PiB7XHJcbiAgY29uc3QgcHJldmlvdXNCb2FyZCA9IHBsYXlncm91bmQuYXJyLm1hcCgocm93KSA9PiByb3cuc2xpY2UoKSk7XHJcbiAgcGxheWdyb3VuZC5hcnIgPSBjYWxjUGxheWdyb3VuZChwbGF5Z3JvdW5kKS5zbGljZSgpO1xyXG4gIHN0b3JhZ2Uuc2F2ZShwbGF5Z3JvdW5kLmFycik7XHJcblxyXG4gIHBvcHVsYXRlKHBsYXlncm91bmQsIGRyYWdJdGVtcyk7XHJcblxyXG4gIHN0ZXBDb3VudCArPSAxO1xyXG4gIHN0ZXBDb3VudERPTS5pbm5lckhUTUwgPSBgR2VuZXJhdGlvbiA6ICR7c3RlcENvdW50fWA7XHJcblxyXG4gIGNvbnN0IGlzU3RhYmxlID0gcHJldmlvdXNCb2FyZC5ldmVyeSgocm93LCByb3dJbmRleCkgPT4gcm93LmV2ZXJ5KChjZWxsLCBjZWxsSW5kZXgpID0+IChcclxuICAgIGNlbGwgPT09IHBsYXlncm91bmQuYXJyW3Jvd0luZGV4XVtjZWxsSW5kZXhdXHJcbiAgKSkpO1xyXG4gIGlmIChpc1N0YWJsZSAmJiByZWZyZXNoSW50ZXJ2YWxJZCAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICBzdG9wR2FtZSgpO1xyXG4gIH1cclxufTtcclxuXHJcbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdzdGFydCcsIChldmVudCkgPT4ge1xyXG4gIGlmIChldmVudC50YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKCdkcmFnJykpIHtcclxuICAgIGRyYWcoZXZlbnQpO1xyXG4gIH1cclxufSk7XHJcblxyXG5jb25zdCBkcm9wQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNvbnRhaW5lci1ncmlkJyk7XHJcbmRyb3BDb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcignZHJvcCcsIGRyb3ApO1xyXG5kcm9wQ29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdvdmVyJywgYWxsb3dEcm9wKTtcclxuXHJcbmNvbnN0IHN0ZXBCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3RlcC1idG4nKTtcclxuc3RlcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICBtYXJrR2FtZVN0YXJ0ZWQoKTtcclxuICBydW4oKTtcclxuICB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XHJcbn0pO1xyXG5cclxuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgaWYgKHJlZnJlc2hJbnRlcnZhbElkICE9PSB1bmRlZmluZWQpIHtcclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIG1hcmtHYW1lU3RhcnRlZCgpO1xyXG4gIHJlZnJlc2hJbnRlcnZhbElkID0gc2V0SW50ZXJ2YWwocnVuLCA1MDApO1xyXG4gIHN0YXJ0QnRuLmNsYXNzTGlzdC5hZGQoJ2FjdGl2YXRlZCcpO1xyXG59KTtcclxuXHJcbnN0b3BCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdG9wR2FtZSk7XHJcblxyXG5jb25zdCByZXNldEJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5yZXNldC1idG4nKTtcclxucmVzZXRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgc3RvcmFnZS5yZW1vdmUoKTtcclxuICB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc2V0dGluZ3NPcGVuQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmhlYWRlci1zZXR0aW5ncy1vcGVuJyk7XHJcbnNldHRpbmdzT3BlbkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChldmVudCkgPT4ge1xyXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgdXBkYXRlU2V0dGluZ3NGb3JtKCk7XHJcbiAgcG9wdXBTZXR0aW5ncy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRlJyk7XHJcbn0pO1xyXG5cclxuY29uc3Qgc2V0dGluZ3NDbG9zZUJ0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wb3B1cC1zZXR0aW5ncy1jbG9zZScpO1xyXG5zZXR0aW5nc0Nsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XHJcbiAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICBwb3B1cFNldHRpbmdzLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGUnKTtcclxufSk7XHJcblxyXG5wbGF5Z3JvdW5kU2l6ZUlucHV0LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xyXG4gIHBsYXlncm91bmRTaXplRXJyb3IudGV4dENvbnRlbnQgPSAnJztcclxufSk7XHJcblxyXG5zZXR0aW5nc1NhdmVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgaWYgKGdhbWVTdGFydGVkKSB7XHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBwbGF5Z3JvdW5kU2l6ZUlucHV0LnNldEN1c3RvbVZhbGlkaXR5KCcnKTtcclxuICBpZiAoIXBsYXlncm91bmRTaXplSW5wdXQucmVwb3J0VmFsaWRpdHkoKSkge1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgbmV3U2l6ZSA9IHBsYXlncm91bmRTaXplSW5wdXQudmFsdWVBc051bWJlcjtcclxuICBjb25zdCB0ZWFtQ291bnRzID0gW3BsYXlncm91bmQuZ2V0Q291bnQoMSksIHBsYXlncm91bmQuZ2V0Q291bnQoMildO1xyXG4gIGNvbnN0IGhhc0NlbGxzT3V0c2lkZU5ld1NpemUgPSBkcmFnSXRlbXMuaXRlbXMuc29tZSgoaXRlbSkgPT4gKFxyXG4gICAgaXRlbS54ID49IG5ld1NpemUgfHwgaXRlbS55ID49IG5ld1NpemVcclxuICApKTtcclxuICBpZiAoaGFzQ2VsbHNPdXRzaWRlTmV3U2l6ZSB8fCB0ZWFtQ291bnRzLnNvbWUoKGNvdW50KSA9PiBjb3VudCA+IG5ld1NpemUpKSB7XHJcbiAgICBwbGF5Z3JvdW5kU2l6ZUVycm9yLnRleHRDb250ZW50ID0gJ1Jlc2V0IHRoZSBib2FyZCBiZWZvcmUgcmVkdWNpbmcgaXQgYmVsb3cgdGhlIGN1cnJlbnQgY2VsbCBwb3NpdGlvbnMuJztcclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIGlmIChuZXdTaXplICE9PSBwbGF5Z3JvdW5kU2l6ZSkge1xyXG4gICAgcGxheWdyb3VuZFNpemUgPSBuZXdTaXplO1xyXG4gICAgc3luY0JvYXJkU2l6aW5nKCk7XHJcbiAgICBwbGF5Z3JvdW5kLnJlc2l6ZShwbGF5Z3JvdW5kU2l6ZSk7XHJcbiAgICBwbGF5Z3JvdW5kLnNob3dHcmlkKCk7XHJcbiAgICBkcmFnSXRlbXMuaXRlbXNcclxuICAgICAgLmZpbHRlcigoaXRlbSkgPT4gaXRlbS54ID49IDAgJiYgaXRlbS55ID49IDApXHJcbiAgICAgIC5mb3JFYWNoKChpdGVtKSA9PiBkcmFnSXRlbXMuc2hvdyhpdGVtLmlkLCBpdGVtLnksIGl0ZW0ueCkpO1xyXG4gICAgc3luY1RlYW1DZWxscygpO1xyXG4gICAgc3RvcmFnZS5zYXZlU2l6ZShwbGF5Z3JvdW5kU2l6ZSk7XHJcbiAgICBzdG9yYWdlLnNhdmUocGxheWdyb3VuZC5hcnIpO1xyXG4gIH1cclxuXHJcbiAgcGxheWdyb3VuZFNpemVFcnJvci50ZXh0Q29udGVudCA9ICcnO1xyXG4gIHBvcHVwU2V0dGluZ3MuY2xhc3NMaXN0LmFkZCgnaGlkZScpO1xyXG59KTtcclxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgRHJhZ0l0ZW1zIHtcclxuICBjb25zdHJ1Y3RvcigpIHtcclxuICAgIHRoaXMuaXRlbXMgPSBbXTtcclxuICAgIHRoaXMubmV4dElkID0gMDtcclxuICB9XHJcblxyXG4gIGdldEl0ZW1CeUlkID0gKGlkKSA9PiB7XHJcbiAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChlKSA9PiBlLmlkID09PSBpZCk7XHJcbiAgICByZXR1cm4gaXRlbTtcclxuICB9XHJcblxyXG4gIHNob3cgPSAoaWQsIHksIHgpID0+IHtcclxuICAgIGxldCB0ZWFtQ29udGFpbmVyID0gJyc7XHJcbiAgICBjb25zdCBkcmFnSXRlbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgZHJhZ0l0ZW0uY2xhc3NMaXN0LmFkZCgnZHJhZycpO1xyXG4gICAgY29uc3QgaXRlbSA9IHRoaXMuZ2V0SXRlbUJ5SWQoaWQpO1xyXG4gICAgaWYgKGl0ZW0udmFsdWUgPT09IDEpIHtcclxuICAgICAgdGVhbUNvbnRhaW5lciA9ICcudGVhbTEnO1xyXG4gICAgICBkcmFnSXRlbS5jbGFzc0xpc3QuYWRkKCdjb2xvclRlYW0xJyk7XHJcbiAgICB9IGVsc2UgaWYgKGl0ZW0udmFsdWUgPT09IDIpIHtcclxuICAgICAgdGVhbUNvbnRhaW5lciA9ICcudGVhbTInO1xyXG4gICAgICBkcmFnSXRlbS5jbGFzc0xpc3QuYWRkKCdjb2xvclRlYW0yJyk7XHJcbiAgICB9XHJcblxyXG4gICAgZHJhZ0l0ZW0uc2V0QXR0cmlidXRlKCdkcmFnZ2FibGUnLCB0cnVlKTtcclxuICAgIGRyYWdJdGVtLmlkID0gaWQ7XHJcbiAgICBpZiAoeCA9PT0gLTEgJiYgeSA9PT0gLTEpIHtcclxuICAgICAgY29uc3QgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGVhbUNvbnRhaW5lcik7XHJcbiAgICAgIGRyYWdDb250YWluZXIuYXBwZW5kQ2hpbGQoZHJhZ0l0ZW0pO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgY29uc3QgZHJhZ0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjZWxsICR7eH0gJHt5fWApO1xyXG4gICAgICBkcmFnQ29udGFpbmVyLmFwcGVuZENoaWxkKGRyYWdJdGVtKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGhpZGUgPSAodmFsdWUsIHksIHgpID0+IHtcclxuICAgIGxldCB0ZWFtQ29udGFpbmVyID0gJyc7XHJcbiAgICBsZXQgaXRlbTtcclxuICAgIGlmICh2YWx1ZSA9PT0gMCkge1xyXG4gICAgICBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChlKSA9PiBlLnggPT09IHggJiYgZS55ID09PSB5KTtcclxuICAgIH0gZWxzZSB7IC8vIHJlbW92ZSBmcm9tIGluY3ViYXRvclxyXG4gICAgICBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChlKSA9PiBlLnggPT09IHggJiYgZS55ID09PSB5ICYmIGUudmFsdWUgPT09IHZhbHVlKTtcclxuICAgIH1cclxuICAgIGlmIChpdGVtKSB7XHJcbiAgICAgIGlmIChpdGVtLnZhbHVlID09PSAxKSB7XHJcbiAgICAgICAgdGVhbUNvbnRhaW5lciA9ICcudGVhbTEnO1xyXG4gICAgICB9IGVsc2UgaWYgKGl0ZW0udmFsdWUgPT09IDIpIHtcclxuICAgICAgICB0ZWFtQ29udGFpbmVyID0gJy50ZWFtMic7XHJcbiAgICAgIH1cclxuICAgICAgbGV0IGRyYWdDb250YWluZXI7XHJcbiAgICAgIGlmICh4ID09PSAtMSAmJiB5ID09PSAtMSkge1xyXG4gICAgICAgIGRyYWdDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRlYW1Db250YWluZXIpO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGRyYWdDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgY2VsbCAke3h9ICR7eX1gKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKCFkcmFnQ29udGFpbmVyKSB7XHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBDb3VsZCBub3QgZmluZCBjb250YWluZXIgZm9yIGRyYWcgaXRlbSBcIiR7aXRlbS5pZH1cIi5gKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgZHJhZ0l0ZW0gPSBBcnJheS5mcm9tKGRyYWdDb250YWluZXIuY2hpbGRyZW4pLmZpbmQoKGVsZW1lbnQpID0+IGVsZW1lbnQuaWQgPT09IGl0ZW0uaWQpO1xyXG4gICAgICBpZiAoIWRyYWdJdGVtKSB7XHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBDb3VsZCBub3QgZmluZCBkcmFnIGl0ZW0gXCIke2l0ZW0uaWR9XCIgaW4gaXRzIGNvbnRhaW5lci5gKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgZHJhZ0NvbnRhaW5lci5yZW1vdmVDaGlsZChkcmFnSXRlbSk7XHJcbiAgICAgIHRoaXMuaXRlbXMgPSB0aGlzLml0ZW1zLmZpbHRlcigoZSkgPT4gZS5pZCAhPT0gaXRlbS5pZCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBhZGQgPSAoeSwgeCwgdmFsdWUpID0+IHtcclxuICAgIGNvbnN0IGlkID0gYGRyYWctJHt0aGlzLm5leHRJZH1gO1xyXG4gICAgdGhpcy5uZXh0SWQgKz0gMTtcclxuXHJcbiAgICBjb25zdCBpdGVtID0ge1xyXG4gICAgICBpZCxcclxuICAgICAgeCxcclxuICAgICAgeSxcclxuICAgICAgdmFsdWUsXHJcbiAgICB9O1xyXG4gICAgdGhpcy5pdGVtcy5wdXNoKGl0ZW0pO1xyXG5cclxuICAgIHJldHVybiBpZDtcclxuICB9O1xyXG59XHJcbiIsImNvbnN0IGNhbGNQbGF5Z3JvdW5kID0gKHBsYXlHcm91bmQpID0+IHtcclxuICBjb25zdCB7IHNpemVYIH0gPSBwbGF5R3JvdW5kO1xyXG4gIGNvbnN0IHsgc2l6ZVkgfSA9IHBsYXlHcm91bmQ7XHJcbiAgY29uc3QgeyBhcnIgfSA9IHBsYXlHcm91bmQ7XHJcblxyXG4gIGNvbnN0IHVzaW5nQm91bmRzID0gKHRlYW0sIGFyciwgaiwgaSkgPT4ge1xyXG4gICAgaWYgKGogPCAwIHx8IGkgPCAwKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfSBpZiAoaiA+PSBzaXplWSkge1xyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH0gaWYgKGkgPj0gc2l6ZVgpIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9IGlmIChhcnJbal1baV0gPiAwICYmIGFycltqXVtpXSA9PT0gdGVhbSkge1xyXG4gICAgICByZXR1cm4gMTtcclxuICAgIH1cclxuICAgIHJldHVybiAwO1xyXG4gIH07XHJcblxyXG4gIGNvbnN0IGdldE5laWIgPSAodGVhbSkgPT4ge1xyXG4gICAgY29uc3QgYXJyTmVpYiA9IEFycmF5LmZyb20oQXJyYXkoc2l6ZVkpLCAoKSA9PiBuZXcgQXJyYXkoc2l6ZVgpKTtcclxuXHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IHNpemVZOyBqICs9IDEpIHtcclxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzaXplWDsgaSArPSAxKSB7XHJcbiAgICAgICAgbGV0IHN1bSA9IDA7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiAtIDEsIGkpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogLSAxLCBpIC0gMSk7XHJcbiAgICAgICAgc3VtICs9IHVzaW5nQm91bmRzKHRlYW0sIGFyciwgaiwgaSAtIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogKyAxLCBpKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqICsgMSwgaSArIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGosIGkgKyAxKTtcclxuICAgICAgICBzdW0gKz0gdXNpbmdCb3VuZHModGVhbSwgYXJyLCBqIC0gMSwgaSArIDEpO1xyXG4gICAgICAgIHN1bSArPSB1c2luZ0JvdW5kcyh0ZWFtLCBhcnIsIGogKyAxLCBpIC0gMSk7XHJcblxyXG4gICAgICAgIGFyck5laWJbal1baV0gPSBzdW07XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHJldHVybiBhcnJOZWliO1xyXG4gIH07XHJcblxyXG4gIGNvbnN0IGdldE5ld0NlbGwgPSAodGVhbSwgY2VsbCwgbmVpYikgPT4ge1xyXG4gICAgaWYgKChuZWliIDwgMikgfHwgKG5laWIgPiAzKSkge1xyXG4gICAgICByZXR1cm4gMDtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoY2VsbCA9PT0gMCB8fCBjZWxsID09PSBudWxsIHx8IGNlbGwgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICBpZiAobmVpYiA9PT0gMykge1xyXG4gICAgICAgIHJldHVybiB0ZWFtO1xyXG4gICAgICB9XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfSBpZiAodGVhbSA9PT0gY2VsbCkge1xyXG4gICAgICByZXR1cm4gY2VsbDtcclxuICAgIH1cclxuICAgIHJldHVybiAwO1xyXG4gIH07XHJcblxyXG4gIGNvbnN0IGFyck5laWIxID0gZ2V0TmVpYigxKTtcclxuICBjb25zdCBhcnJOZWliMiA9IGdldE5laWIoMik7XHJcblxyXG4gIGZvciAobGV0IGogPSAwOyBqIDwgc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzaXplWDsgaSArPSAxKSB7XHJcbiAgICAgIGNvbnN0IGNlbGwgPSBhcnJbal1baV07XHJcbiAgICAgIGNvbnN0IG5laWIxID0gYXJyTmVpYjFbal1baV07XHJcbiAgICAgIGNvbnN0IG5laWIyID0gYXJyTmVpYjJbal1baV07XHJcblxyXG4gICAgICBjb25zdCBuZXdDZWxsMSA9IGdldE5ld0NlbGwoMSwgY2VsbCwgbmVpYjEpO1xyXG4gICAgICBjb25zdCBuZXdDZWxsMiA9IGdldE5ld0NlbGwoMiwgY2VsbCwgbmVpYjIpO1xyXG5cclxuICAgICAgbGV0IGZpbmFsQ2VsbCA9IDA7XHJcblxyXG4gICAgICBpZiAobmV3Q2VsbDEgPT09IDAgJiYgbmV3Q2VsbDIgIT09IDApIHtcclxuICAgICAgICBmaW5hbENlbGwgPSBuZXdDZWxsMjtcclxuICAgICAgfSBlbHNlIGlmIChuZXdDZWxsMiA9PT0gMCAmJiBuZXdDZWxsMSAhPT0gMCkge1xyXG4gICAgICAgIGZpbmFsQ2VsbCA9IG5ld0NlbGwxO1xyXG4gICAgICB9IGVsc2UgaWYgKG5ld0NlbGwyICE9PSAwICYmIG5ld0NlbGwxICE9PSAwKSB7XHJcbiAgICAgICAgZmluYWxDZWxsID0gMDsgLy8gbm8gbmV3IGJvcm4gaWYgY29tcGV0aXRpb25cclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBmaW5hbENlbGwgPSAwO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAvLyB0aHJlZSsgY2FuIG11cmRlciBjb21wZXRpdG9yIChhZ2dyZXNzaXZlIG1vZGUpXHJcbiAgICAgIGlmIChjZWxsID09PSAxICYmIG5laWIyID4gMikge1xyXG4gICAgICAgIGlmIChuZWliMiA+IG5laWIxKSB7XHJcbiAgICAgICAgICBmaW5hbENlbGwgPSAyO1xyXG4gICAgICAgIH0gZWxzZSBpZiAobmVpYjEgPiBuZWliMikge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gMTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gY2VsbDtcclxuICAgICAgICB9XHJcbiAgICAgIH0gZWxzZSBpZiAoY2VsbCA9PT0gMiAmJiBuZWliMSA+IDIpIHtcclxuICAgICAgICBpZiAobmVpYjIgPiBuZWliMSkge1xyXG4gICAgICAgICAgZmluYWxDZWxsID0gMjtcclxuICAgICAgICB9IGVsc2UgaWYgKG5laWIxID4gbmVpYjIpIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IDE7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIGZpbmFsQ2VsbCA9IGNlbGw7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBhcnJbal1baV0gPSBmaW5hbENlbGw7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZXR1cm4gYXJyO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2FsY1BsYXlncm91bmQ7IiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGxheWdyb3VuZCB7XHJcbiAgY29uc3RydWN0b3IoY29scywgcm93cykge1xyXG4gICAgdGhpcy5zaXplWCA9IGNvbHM7XHJcbiAgICB0aGlzLnNpemVZID0gcm93cztcclxuICAgIHRoaXMuYXJyID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogdGhpcy5zaXplWSB9LCAoKSA9PiBuZXcgQXJyYXkodGhpcy5zaXplWCkuZmlsbCgwKSk7XHJcbiAgfVxyXG5cclxuICBzaG93R3JpZCA9ICgpID0+IHtcclxuICAgIGNvbnN0IGRyb3BDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuY29udGFpbmVyLWdyaWQnKTtcclxuICAgIGRyb3BDb250YWluZXIucmVwbGFjZUNoaWxkcmVuKCk7XHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMuc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgICBjb25zdCByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgcm93LmNsYXNzTGlzdC5hZGQoJ2Ryb3AtdGFyZ2V0LXJvdycpO1xyXG4gICAgICBkcm9wQ29udGFpbmVyLmFwcGVuZENoaWxkKHJvdyk7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaXplWDsgaSArPSAxKSB7XHJcbiAgICAgICAgY29uc3QgY2VsbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICAgIGNlbGwuY2xhc3NMaXN0LmFkZCgnZHJvcC10YXJnZXQnKTtcclxuICAgICAgICBjZWxsLmlkID0gYGNlbGwgJHtpfSAke2p9YDtcclxuICAgICAgICByb3cuYXBwZW5kQ2hpbGQoY2VsbCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9O1xyXG5cclxuICBsb2FkID0gKGRhdGEpID0+IHtcclxuICAgIGlmIChkYXRhID09PSBudWxsKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIGlmICghQXJyYXkuaXNBcnJheShkYXRhKSkge1xyXG4gICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdTYXZlZCBwbGF5Z3JvdW5kIGRhdGEgbXVzdCBiZSBhIDJEIGFycmF5LicpO1xyXG4gICAgfVxyXG5cclxuICAgIGZvciAobGV0IGogPSAwOyBqIDwgTWF0aC5taW4odGhpcy5zaXplWSwgZGF0YS5sZW5ndGgpOyBqICs9IDEpIHtcclxuICAgICAgaWYgKCFBcnJheS5pc0FycmF5KGRhdGFbal0pKSB7XHJcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgU2F2ZWQgcGxheWdyb3VuZCByb3cgJHtqfSBtdXN0IGJlIGFuIGFycmF5LmApO1xyXG4gICAgICB9XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTWF0aC5taW4odGhpcy5zaXplWCwgZGF0YVtqXS5sZW5ndGgpOyBpICs9IDEpIHtcclxuICAgICAgICB0aGlzLmFycltqXVtpXSA9IGRhdGFbal1baV07XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9O1xyXG5cclxuICByZXNpemUgPSAoc2l6ZSkgPT4ge1xyXG4gICAgaWYgKCFOdW1iZXIuaXNJbnRlZ2VyKHNpemUpIHx8IHNpemUgPCA4IHx8IHNpemUgPiAxNikge1xyXG4gICAgICB0aHJvdyBuZXcgUmFuZ2VFcnJvcihgUGxheWdyb3VuZCBzaXplIG11c3QgYmUgYW4gaW50ZWdlciBmcm9tIDggdG8gMTYuIFJlY2VpdmVkOiAke3NpemV9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgcmVzaXplZCA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHNpemUgfSwgKCkgPT4gbmV3IEFycmF5KHNpemUpLmZpbGwoMCkpO1xyXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCBNYXRoLm1pbihzaXplLCB0aGlzLnNpemVZKTsgaiArPSAxKSB7XHJcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTWF0aC5taW4oc2l6ZSwgdGhpcy5zaXplWCk7IGkgKz0gMSkge1xyXG4gICAgICAgIHJlc2l6ZWRbal1baV0gPSB0aGlzLmFycltqXVtpXTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuc2l6ZVggPSBzaXplO1xyXG4gICAgdGhpcy5zaXplWSA9IHNpemU7XHJcbiAgICB0aGlzLmFyciA9IHJlc2l6ZWQ7XHJcbiAgfTtcclxuXHJcbiAgc2V0ID0gKGosIGksIHZhbHVlKSA9PiB7XHJcbiAgICBpZiAoaiA+PSAwICYmIGogPCB0aGlzLnNpemVZICYmIGkgPj0gMCAmJiBpIDwgdGhpcy5zaXplWCkge1xyXG4gICAgICB0aGlzLmFycltqXVtpXSA9IHZhbHVlO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgZ2V0Q291bnQgPSAodmFsdWUpID0+IHtcclxuICAgIGxldCBjb3VudCA9IDA7XHJcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMuc2l6ZVk7IGogKz0gMSkge1xyXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2l6ZVg7IGkgKz0gMSkge1xyXG4gICAgICAgIGlmICh0aGlzLmFycltqXVtpXSA9PT0gdmFsdWUpIHtcclxuICAgICAgICAgIGNvdW50ICs9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICByZXR1cm4gY291bnQ7XHJcbiAgfVxyXG59XHJcbiIsImNvbnN0IHBvcHVsYXRlID0gKHBsYXlncm91bmQsIGRyYWdJdGVtcykgPT4ge1xyXG4gIGZvciAobGV0IGogPSAwOyBqIDwgcGxheWdyb3VuZC5zaXplWTsgaiArPSAxKSB7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBsYXlncm91bmQuc2l6ZVg7IGkgKz0gMSkge1xyXG4gICAgICBjb25zdCB2YWx1ZSA9IHBsYXlncm91bmQuYXJyW2pdW2ldO1xyXG4gICAgICBjb25zdCBpdGVtID0gZHJhZ0l0ZW1zLml0ZW1zLmZpbmQoKGUpID0+IGUueSA9PT0gaiAmJiBlLnggPT09IGkpO1xyXG4gICAgICBpZiAodmFsdWUgPiAwKSB7XHJcbiAgICAgICAgaWYgKCFpdGVtKSB7XHJcbiAgICAgICAgICBjb25zdCBpZCA9IGRyYWdJdGVtcy5hZGQoaiwgaSwgdmFsdWUpO1xyXG4gICAgICAgICAgZHJhZ0l0ZW1zLnNob3coaWQsIGosIGkpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSBlbHNlIGlmIChpdGVtKSB7XHJcbiAgICAgICAgZHJhZ0l0ZW1zLmhpZGUodmFsdWUsIGosIGkpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgcG9wdWxhdGU7IiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RvcmFnZSB7XHJcbiAgY29uc3RydWN0b3IoKSB7XHJcbiAgICB0aGlzLnN0b3JhZ2VLZXkgPSAnYmlvY2VsbHMnO1xyXG4gICAgdGhpcy5zaXplU3RvcmFnZUtleSA9ICdiaW9jZWxscy1zaXplJztcclxuICAgIHRoaXMuc3RhcnRlZFN0b3JhZ2VLZXkgPSAnYmlvY2VsbHMtc3RhcnRlZCc7XHJcbiAgfVxyXG5cclxuICBzYXZlID0gKGRhdGEpID0+IHtcclxuICAgIGlmICh0eXBlb2YgZGF0YSAhPT0gJ3VuZGVmaW5lZCcpIHtcclxuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zdG9yYWdlS2V5LCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgbG9hZCA9ICgpID0+IHtcclxuICAgIGNvbnN0IGpzb24gPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSh0aGlzLnN0b3JhZ2VLZXkpO1xyXG4gICAgaWYgKGpzb24gPT09IG51bGwpIHtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcbiAgICBjb25zdCBkYXRhID0gSlNPTi5wYXJzZShqc29uKTtcclxuICAgIHJldHVybiBkYXRhO1xyXG4gIH07XHJcblxyXG4gIGxvYWRTaXplID0gKCkgPT4ge1xyXG4gICAgY29uc3Qgc3RvcmVkU2l6ZSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMuc2l6ZVN0b3JhZ2VLZXkpO1xyXG4gICAgaWYgKHN0b3JlZFNpemUgPT09IG51bGwpIHtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgc2l6ZSA9IE51bWJlcihzdG9yZWRTaXplKTtcclxuICAgIGlmICghTnVtYmVyLmlzSW50ZWdlcihzaXplKSB8fCBzaXplIDwgOCB8fCBzaXplID4gMTYpIHtcclxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBJbnZhbGlkIHNhdmVkIHBsYXlncm91bmQgc2l6ZTogJHtzdG9yZWRTaXplfWApO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIHNpemU7XHJcbiAgfTtcclxuXHJcbiAgc2F2ZVNpemUgPSAoc2l6ZSkgPT4ge1xyXG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zaXplU3RvcmFnZUtleSwgU3RyaW5nKHNpemUpKTtcclxuICB9O1xyXG5cclxuICBpc0dhbWVTdGFydGVkID0gKCkgPT4gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5zdGFydGVkU3RvcmFnZUtleSkgPT09ICd0cnVlJztcclxuXHJcbiAgbWFya0dhbWVTdGFydGVkID0gKCkgPT4ge1xyXG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zdGFydGVkU3RvcmFnZUtleSwgJ3RydWUnKTtcclxuICB9O1xyXG5cclxuICByZW1vdmUgPSAoKSA9PiB7XHJcbiAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSh0aGlzLnN0b3JhZ2VLZXkpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0odGhpcy5zdGFydGVkU3RvcmFnZUtleSk7XHJcbiAgfTtcclxufVxyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=