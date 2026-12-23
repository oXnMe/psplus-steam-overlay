// ==UserScript==
// @name         Steam × PS Plus 会免游戏显示
// @icon         data:image/png;base64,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
// @namespace    https://github.com/oXnMe/psplus-steam-overlay
// @version      1.3.3
// @description  在 Steam 显示 PS Plus 会免/入库状态。
// @author       oXnMe
// @license      MIT
// @match        https://store.steampowered.com/*
// @connect      raw.githubusercontent.com
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/oXnMe/psplus-steam-overlay/main/userscript/steam-psplus.user.js
// @downloadURL  https://raw.githubusercontent.com/oXnMe/psplus-steam-overlay/main/userscript/steam-psplus.user.js
// ==/UserScript==

const CONFIG = {
  RAW_URL: "https://raw.githubusercontent.com/oXnMe/psplus-steam-overlay/main/data/psplus-games.json",
  CACHE_KEY: "psplus_data_cache_v1",
  META_CACHE_KEY: "psplus_app_meta_v1",
  URGENT_ACK_KEY: "psplus_urgent_ack_v1",
  META_TTL_MS: 30 * 24 * 60 * 60 * 1000,
  URGENT_DAYS: 3,
  SOON_DAYS: 7,
  GLANCE_VISIBLE_LIMIT: 2,
  CARD_VISIBLE_LIMIT: 2,
};

const PS_LOGO_PATH =
  "M0.69116 21.9548C-0.506476 22.7935 -0.284724 24.2384 2.44769 25.1419C5.18011 26.0455 8.35603 26.2323 11.1505 25.729C11.0707 25.729 11.3102 25.729 11.1505 25.729V22.8774L8.43588 23.8C7.39792 24.1355 6.35997 24.2194 5.32202 23.9677C4.5236 23.7161 4.68328 23.2129 5.64139 22.7935L11.1505 20.7806V17.6774L3.48565 20.4452C2.52754 20.7806 1.56943 21.2839 0.69116 21.9548ZM19.2146 9.37419V17.5097C22.4881 19.1871 25.0431 17.5097 25.0431 13.1484C25.0431 8.70323 23.5261 6.69032 19.1348 5.09677C16.8193 4.25806 14.4241 3.50323 12.0288 3V27.2387L17.6178 29V8.61935C17.6178 7.69677 17.6178 7.02581 18.2565 7.27742C19.1348 7.52903 19.2146 8.45161 19.2146 9.37419ZM29.5941 20.0258C27.2787 19.1871 24.8036 18.8516 22.4083 19.1032C21.0779 19.1906 19.8294 19.5869 18.5759 20.0258V23.2968L23.7656 21.2839C24.8036 20.9484 25.8415 20.8645 26.8795 21.1161C27.6779 21.3677 27.5182 21.871 26.5601 22.2903L18.5759 25.3935V28.5806L29.5941 24.3032C30.3925 23.9677 31.1111 23.5484 31.7499 22.8774C32.3088 22.0387 32.0692 20.8645 29.5941 20.0258Z";

const PS_ICON_SM =
  '<svg class="psplus-icon" viewBox="0 0 32 32" width="12" height="12" role="img" aria-label="PlayStation" fill="currentColor">' +
  '<path d="' + PS_LOGO_PATH + '"/>' +
  "</svg>";

const PS_ICON_MD =
  '<svg class="psplus-icon" viewBox="0 0 32 32" width="17" height="17" role="img" aria-label="PlayStation" fill="currentColor">' +
  '<path d="' + PS_LOGO_PATH + '"/>' +
  "</svg>";

const REFRESH_ICON =
  '<svg class="psplus-refresh-icon" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M13.5 8a5.5 5.5 0 1 1-1.35-3.6L13.5 5.75M13.5 2.5v3.25h-3.25"/>' +
  "</svg>";

const STATUS_DATE_LABEL = {
  "即将会免": "预计领取",
  "领取中": "截止领取",
  "会免过": "截止领取",
  "即将入库": "预计入库",
  "在库": "入库",
  "即将出库": "出库",
  "已出库": "出库",
};

const EXT_NODE_SELECTOR = [
  '[class*="steamdb"]',
  '[id*="steamdb"]',
  '[class^="as-"]',
  '[class*=" as-"]',
  '[class^="as_"]',
  '[class*=" as_"]',
  '[class^="es_"]',
  '[class*=" es_"]',
  '[id^="es_"]',
  '[id^="as_"]',
].join(", ");

const CSS = `
/* 详情页右侧概览 */
.psplus-glance-row {
  display: flex;
  align-items: center;
  line-height: 18px;
  margin: 0 0 10px 0;
  padding: 0;
}
.psplus-glance-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  min-width: 94px;
  padding-right: 10px;
  font-size: 12px;
  color: #556772;
  line-height: 18px;
  box-sizing: border-box;
  white-space: nowrap;
}
.psplus-glance-label .psplus-icon {
  width: 12px;
  height: 12px;
  flex: 0 0 auto;
  color: #66c0f4;
}
.psplus-glance-row.psplus-all-history .psplus-glance-label .psplus-icon {
  color: #8f98a0;
}
.psplus-glance-value {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 5px;
  margin: 0;
  padding: 0;
  text-decoration: none !important;
  cursor: pointer;
  overflow: hidden;
}
.psplus-glance-value:hover .psplus-glance-hint {
  color: #ffffff;
}
.psplus-glance-hint {
  color: #66c0f4;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .12s ease;
}
.psplus-glance-row.psplus-all-history .psplus-glance-hint {
  color: #8f98a0;
}
.psplus-glance-more {
  flex: 0 0 auto;
  font-size: 11px;
  color: #8f98a0;
  white-space: nowrap;
}

/* 状态胶囊与版本标签 */
.psplus-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: 0 0 auto;
  padding: 0 5px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
}
.psplus-pill-active {
  background: rgba(0, 112, 209, 0.88);
  color: #ffffff;
}
.psplus-pill-upcoming {
  background: rgba(31, 111, 139, 0.85);
  color: #d6f4ff;
}
.psplus-pill-leaving {
  background: rgba(200, 125, 26, 0.28);
  border: 1px solid rgba(229, 166, 75, 0.55);
  color: #f0b865;
  line-height: 14px;
}
.psplus-pill-urgent {
  background: rgba(201, 74, 56, 0.32);
  border: 1px solid rgba(235, 111, 99, 0.65);
  color: #ff948a;
  line-height: 14px;
}
.psplus-glance-urgent {
  flex: 0 0 auto;
  font-size: 11px;
  font-weight: 600;
  color: #ff857a;
  white-space: nowrap;
}
.psplus-pill-history {
  background: rgba(143, 152, 160, 0.16);
  color: #9aa5b1;
}
.psplus-ver {
  display: inline-block;
  padding: 0 5px;
  border-radius: 2px;
  font-size: 11px;
  line-height: 16px;
  background: rgba(103, 193, 245, 0.14);
  color: #67c1f5;
  white-space: nowrap;
}
.psplus-state-history .psplus-ver {
  background: rgba(143, 152, 160, 0.14);
  color: #8f98a0;
}

/* 详情页右侧栏卡片 */
.psplus-side-card {
  margin: 0 0 16px 0;
  padding: 14px 16px;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.48) 100%);
  border-left: 3px solid #0070d1;
  border-radius: 2px;
  color: #c7d5e0;
  transition: box-shadow .25s ease;
}
.psplus-side-card.psplus-card-upcoming {
  border-left-color: #2a8bb8;
}
.psplus-side-card.psplus-card-leaving {
  border-left-color: #d98a2b;
  background: linear-gradient(to right, rgba(200, 125, 26, 0.14) 0%, rgba(0, 0, 0, 0.48) 100%);
}
.psplus-side-card.psplus-card-urgent {
  border-left-color: #d9534f;
  background: linear-gradient(to right, rgba(201, 74, 56, 0.18) 0%, rgba(0, 0, 0, 0.48) 100%);
}
.psplus-side-card.psplus-card-history {
  border-left-color: #556772;
  background: rgba(0, 0, 0, 0.24);
}
.psplus-side-card.psplus-card-flash {
  box-shadow: 0 0 0 1px rgba(102, 192, 244, 0.7), 0 0 14px rgba(102, 192, 244, 0.35);
}
.psplus-side-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.psplus-side-item {
  display: block;
  padding: 6px 8px;
  margin: 0 -8px;
  border-radius: 2px;
  color: #c7d5e0;
  text-decoration: none !important;
  transition: background-color .14s ease;
}
a.psplus-side-item:hover {
  background: rgba(103, 193, 245, 0.14);
}
.psplus-side-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  line-height: 18px;
}
.psplus-side-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.psplus-side-month {
  color: #c7d5e0;
  font-size: 12px;
  white-space: nowrap;
}
.psplus-side-item.psplus-state-history .psplus-side-month {
  color: #8f98a0;
}
.psplus-side-arrow {
  flex: 0 0 auto;
  font-size: 12px;
  color: #67c1f5;
  line-height: 1;
  transition: color .14s ease, transform .14s ease;
}
.psplus-side-item.psplus-state-history .psplus-side-arrow {
  color: #8f98a0;
}
a.psplus-side-item:hover .psplus-side-arrow {
  color: #ffffff;
  transform: translate(1px, -1px);
}
.psplus-side-sub {
  margin-top: 3px;
  font-size: 11px;
  line-height: 15px;
  color: #8f98a0;
}
.psplus-side-item.psplus-state-leaving .psplus-side-sub {
  color: #e5a64b;
}
.psplus-side-item.psplus-state-urgent .psplus-side-sub {
  color: #ff857a;
  font-weight: 600;
}

/* Sub/Bundle 回退卡片 */
.psplus-purchase-card {
  margin: 0 0 16px 0;
  padding: 12px 16px;
  background: linear-gradient(-60deg, rgba(226, 244, 255, 0.12) 5%, rgba(84, 107, 115, 0.22) 95%), #16202d;
  border-left: 3px solid #0070d1;
  border-radius: 3px;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.32);
  color: #c7d5e0;
  transition: box-shadow .25s ease, filter .25s ease;
}
.psplus-purchase-card.psplus-card-upcoming {
  border-left-color: #2a8bb8;
}
.psplus-purchase-card.psplus-card-leaving {
  border-left-color: #d98a2b;
  background: linear-gradient(-60deg, rgba(229, 166, 75, 0.12) 5%, rgba(84, 107, 115, 0.2) 95%), #16202d;
}
.psplus-purchase-card.psplus-card-urgent {
  border-left-color: #d9534f;
  background: linear-gradient(-60deg, rgba(217, 83, 79, 0.16) 5%, rgba(84, 107, 115, 0.2) 95%), #16202d;
}
.psplus-purchase-card.psplus-card-history {
  border-left-color: #556772;
  background: rgba(0, 0, 0, 0.26);
  box-shadow: none;
}
.psplus-purchase-card.psplus-card-flash {
  box-shadow: 0 0 0 1px rgba(102, 192, 244, 0.7), 0 0 14px rgba(102, 192, 244, 0.35);
}
.psplus-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.psplus-card-header .psplus-icon {
  width: 17px;
  height: 17px;
  flex: 0 0 auto;
  color: #66c0f4;
}
.psplus-side-card.psplus-card-history .psplus-card-header .psplus-icon,
.psplus-purchase-card.psplus-card-history .psplus-card-header .psplus-icon {
  color: #8f98a0;
}
.psplus-card-title {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  letter-spacing: 0.2px;
}
.psplus-side-card.psplus-card-history .psplus-card-title,
.psplus-purchase-card.psplus-card-history .psplus-card-title {
  color: #c7d5e0;
}
.psplus-card-count {
  margin-left: auto;
  font-size: 11px;
  color: #8f98a0;
}
.psplus-card-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.psplus-card-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 6px;
  margin: 0 -6px;
  border-radius: 2px;
  font-size: 13px;
  line-height: 1.4;
}
.psplus-card-row:hover {
  background: rgba(103, 193, 245, 0.08);
}
.psplus-card-row-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
  flex: 1 1 auto;
}
.psplus-card-month {
  color: #c7d5e0;
  font-size: 13px;
  white-space: nowrap;
}
.psplus-card-row.psplus-state-history .psplus-card-month {
  color: #8f98a0;
}
.psplus-card-row-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
}
.psplus-card-date {
  font-size: 12px;
  color: #8f98a0;
  white-space: nowrap;
}
.psplus-card-row.psplus-state-leaving .psplus-card-date {
  color: #e5a64b;
}
.psplus-card-row.psplus-state-urgent .psplus-card-date {
  color: #ff857a;
  font-weight: 600;
}
.psplus-card-btn {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 2px;
  background: rgba(103, 193, 245, 0.2);
  color: #67c1f5 !important;
  font-size: 12px;
  line-height: 18px;
  text-decoration: none !important;
  white-space: nowrap;
  transition: background-color .15s ease, color .15s ease;
}
.psplus-card-btn:hover {
  background: #67c1f5;
  color: #ffffff !important;
}
.psplus-card-row.psplus-state-history .psplus-card-btn {
  background: rgba(143, 152, 160, 0.16);
  color: #9aa5b1 !important;
}
.psplus-card-row.psplus-state-history .psplus-card-btn:hover {
  background: rgba(103, 193, 245, 0.35);
  color: #ffffff !important;
}

/* 列表行内联徽标 */
.psplus-inline-badges {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  margin-left: 6px;
  vertical-align: middle;
}
.psplus-inline-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 5px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  white-space: nowrap;
  vertical-align: middle;
}
.psplus-inline-badge .psplus-icon {
  width: 11px;
  height: 11px;
  flex: 0 0 auto;
}
.psplus-inline-badge.psplus-state-active {
  background: rgba(0, 112, 209, 0.88);
  color: #ffffff;
}
.psplus-inline-badge.psplus-state-upcoming {
  background: rgba(31, 111, 139, 0.85);
  color: #d6f4ff;
}
.psplus-inline-badge.psplus-state-leaving {
  background: rgba(200, 125, 26, 0.3);
  border: 1px solid rgba(229, 166, 75, 0.6);
  color: #f0b865;
  line-height: 12px;
}
.psplus-inline-badge.psplus-state-urgent {
  background: rgba(201, 74, 56, 0.35);
  border: 1px solid rgba(235, 111, 99, 0.72);
  color: #ff948a;
  line-height: 12px;
}
.psplus-inline-badge.psplus-state-history {
  background: rgba(143, 152, 160, 0.16);
  border: 1px solid rgba(143, 152, 160, 0.25);
  color: #9aa5b1;
  line-height: 12px;
}
.psplus-inline-badge.psplus-more {
  background: rgba(23, 26, 33, 0.7);
  color: #8f98a0;
}
.psplus-suggest-badges {
  margin-left: 0;
  margin-top: 2px;
}

/* 封面图左下角徽标 */
.psplus-badge-stack {
  position: absolute;
  left: 0;
  bottom: 6px;
  z-index: 20;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;
  gap: 2px;
  pointer-events: none;
  max-width: 100%;
}
.psplus-badge-stack.psplus-stack-row {
  flex-direction: row;
  flex-wrap: nowrap;
  bottom: 2px;
  gap: 2px;
}
.psplus-badge-stack.psplus-stack-row .psplus-badge {
  padding: 1px 5px;
  font-size: 10px;
  line-height: 13px;
}
.psplus-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  font-size: 11px;
  font-weight: 600;
  border-radius: 0 2px 2px 0;
  line-height: 14px;
  white-space: nowrap;
  pointer-events: auto;
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.45);
}
.psplus-badge .psplus-icon {
  display: block;
  width: 11px;
  height: 11px;
  flex: 0 0 auto;
}
.psplus-badge.psplus-state-active {
  background: rgba(0, 88, 178, 0.94);
  border-left: 2px solid #4cc2ff;
  color: #ffffff;
}
.psplus-badge.psplus-state-upcoming {
  background: rgba(24, 92, 118, 0.94);
  border-left: 2px solid #7fd1e8;
  color: #e6f9ff;
}
.psplus-badge.psplus-state-leaving {
  background: rgba(148, 86, 14, 0.94);
  border-left: 2px solid #f0b865;
  color: #fff4e0;
}
.psplus-badge.psplus-state-urgent {
  background: rgba(168, 46, 36, 0.95);
  border-left: 2px solid #ff857a;
  color: #ffffff;
}
.psplus-badge.psplus-state-history {
  background: rgba(23, 26, 33, 0.84);
  border-left: 2px solid #556772;
  color: #b0bcc6;
}
.psplus-badge.psplus-more {
  background: rgba(23, 26, 33, 0.86);
  color: #9aa5b1;
  font-size: 10px;
  padding: 1px 5px;
}

/* 站外内嵌挂件 */
#widget .game_area_purchase_platform {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}
#widget .psplus-widget-badges {
  margin-left: 6px;
  vertical-align: middle;
}

/* 顶部操作栏下拉菜单 */
.psplus-nav-item {
  display: inline-flex;
  align-items: center;
  vertical-align: top;
  height: 24px;
  margin: 0 8px 0 4px;
  position: relative;
}
.psplus-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: #b8b6b4;
  font-size: 11px;
  font-weight: 400;
  line-height: 24px;
  cursor: pointer;
  white-space: nowrap;
  transition: color .15s ease;
}
.psplus-nav-btn:hover,
.psplus-nav-btn.psplus-open {
  color: #ffffff;
}
.psplus-nav-btn .psplus-icon {
  width: 12px;
  height: 12px;
  color: #66c0f4;
  flex: 0 0 auto;
}
.psplus-nav-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 15px;
  height: 14px;
  padding: 0 4px;
  border-radius: 7px;
  background: #0070d1;
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  box-sizing: border-box;
}
.psplus-nav-count.psplus-has-leaving {
  background: #c87d1a;
}
.psplus-nav-count.psplus-has-urgent {
  background: #c94a38;
}
.psplus-nav-count.psplus-pulse {
  animation: psplus-urgent-pulse 2.2s ease-in-out infinite;
}
.psplus-nav-urgent-tag {
  font-size: 10px;
  font-weight: 600;
  color: #ff857a;
  line-height: 1;
}
@keyframes psplus-urgent-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(217, 83, 79, 0.65);
  }
  50% {
    box-shadow: 0 0 0 5px rgba(217, 83, 79, 0);
  }
}
.psplus-nav-caret {
  font-size: 9px;
  opacity: 0.8;
  transition: transform .15s ease;
}
.psplus-nav-btn.psplus-open .psplus-nav-caret {
  transform: rotate(180deg);
}

.psplus-nav-panel {
  position: fixed;
  z-index: 99999;
  width: 430px;
  max-width: calc(100vw - 24px);
  background: linear-gradient(180deg, #253447 0%, #1b2838 100%);
  border: 1px solid rgba(103, 193, 245, 0.24);
  border-radius: 3px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.72);
  color: #c7d5e0;
  font-family: "Motiva Sans", Arial, Helvetica, sans-serif;
  overflow: hidden;
  display: none;
}
.psplus-nav-panel.psplus-open {
  display: block;
}
.psplus-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(0, 0, 0, 0.28);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.psplus-panel-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}
.psplus-panel-title .psplus-icon {
  width: 15px;
  height: 15px;
  color: #66c0f4;
}
.psplus-panel-total {
  font-size: 11px;
  color: #8f98a0;
}
.psplus-panel-body {
  max-height: 68vh;
  overflow-y: auto;
  padding: 8px 10px 10px;
}
.psplus-panel-group + .psplus-panel-group {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.psplus-panel-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  padding: 0 4px;
}
.psplus-panel-group-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
}
.psplus-panel-group-date {
  font-size: 11px;
  color: #8f98a0;
  white-space: nowrap;
}
.psplus-panel-group.psplus-group-leaving .psplus-panel-group-date {
  color: #e5a64b;
}
.psplus-panel-group.psplus-group-urgent .psplus-panel-group-date {
  color: #ff857a;
  font-weight: 600;
}
.psplus-panel-row.psplus-state-urgent .psplus-panel-meta-date {
  color: #ff857a;
  font-weight: 600;
}
.psplus-panel-row.psplus-state-leaving .psplus-panel-meta-date {
  color: #e5a64b;
}
.psplus-panel-row {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 6px;
  border-radius: 2px;
  transition: background-color .12s ease;
}
.psplus-panel-row:hover {
  background: rgba(103, 193, 245, 0.13);
}
.psplus-panel-link {
  display: flex;
  align-items: center;
  gap: 9px;
  flex: 1 1 auto;
  min-width: 0;
  text-decoration: none !important;
  color: inherit;
}
.psplus-panel-thumb {
  width: 84px;
  height: 32px;
  flex: 0 0 auto;
  border-radius: 2px;
  background: #0f1922;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.psplus-panel-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.psplus-panel-thumb .psplus-icon {
  width: 16px;
  height: 16px;
  color: #4f667a;
}
.psplus-panel-info {
  flex: 1 1 auto;
  min-width: 0;
}
.psplus-panel-name {
  font-size: 12px;
  font-weight: 500;
  color: #e5edf3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 16px;
}
.psplus-panel-link:hover .psplus-panel-name {
  color: #ffffff;
}
.psplus-panel-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
  font-size: 11px;
  color: #8f98a0;
  line-height: 14px;
}
.psplus-panel-psbtn {
  flex: 0 0 auto;
  padding: 2px 7px;
  border-radius: 2px;
  background: rgba(103, 193, 245, 0.18);
  color: #67c1f5 !important;
  font-size: 11px;
  line-height: 18px;
  text-decoration: none !important;
  white-space: nowrap;
  transition: background-color .14s ease, color .14s ease;
}
.psplus-panel-psbtn:hover {
  background: #67c1f5;
  color: #ffffff !important;
}
.psplus-panel-empty {
  padding: 18px 8px;
  text-align: center;
  font-size: 12px;
  color: #8f98a0;
}
.psplus-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 14px;
  background: rgba(0, 0, 0, 0.24);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 11px;
  color: #8f98a0;
}
.psplus-refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 0;
  border-radius: 2px;
  background: rgba(103, 193, 245, 0.16);
  color: #67c1f5;
  font-size: 11px;
  line-height: 18px;
  cursor: pointer;
  transition: background-color .14s ease, color .14s ease;
}
.psplus-refresh-btn:hover:not(:disabled) {
  background: rgba(103, 193, 245, 0.3);
  color: #ffffff;
}
.psplus-refresh-btn:disabled {
  opacity: 0.7;
  cursor: default;
}
.psplus-refresh-btn.psplus-refresh-ok {
  color: #a4d007;
}
.psplus-refresh-btn.psplus-refresh-err {
  color: #ff857a;
}
.psplus-refresh-icon {
  display: block;
  flex: 0 0 auto;
}
.psplus-refresh-btn.psplus-spinning .psplus-refresh-icon {
  animation: psplus-spin .75s linear infinite;
}
@keyframes psplus-spin {
  to {
    transform: rotate(360deg);
  }
}
`;

function getIdsFromUrl(href) {
  const url = href || location.href;
  const app = /\/app\/(\d+)/.exec(url);
  const sub = /\/sub\/(\d+)/.exec(url);
  const bundle = /\/bundle\/(\d+)/.exec(url);
  return {
    appId: app ? app[1] : null,
    subId: sub ? sub[1] : null,
    bundleId: bundle ? bundle[1] : null,
  };
}

function widgetAppId() {
  const m = /^\/widget\/(\d+)/.exec(location.pathname);
  return m ? m[1] : null;
}

function parseCnDate(str) {
  const m = /^(\d{4})年(\d{1,2})月(\d{1,2})日$/.exec(String(str || "").trim());
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isDeadlineRecord(m) {
  const tier = Number(m.tier);
  const s = m.statusName || "";
  return (tier === 1 && s === "领取中") || (tier >= 2 && s === "即将出库");
}

function getDaysLeft(m) {
  if (!isDeadlineRecord(m)) return null;
  const target = parseCnDate(m.statusDate);
  if (!target) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

function getUrgencyLevel(m) {
  const days = getDaysLeft(m);
  if (days === null || days < 0) return null;
  if (days <= CONFIG.URGENT_DAYS) return "urgent";
  if (days <= CONFIG.SOON_DAYS) return "soon";
  return null;
}

function formatCountdownText(m, compact) {
  const days = getDaysLeft(m);
  if (days === null || days < 0) return "";
  const isClaim = Number(m.tier) === 1;
  if (days === 0) return isClaim ? "今日截止" : "今日出库";
  if (days === 1) return compact ? "剩1天" : isClaim ? "明日截止" : "明日出库";
  if (compact) return "剩" + days + "天";
  if (days <= CONFIG.URGENT_DAYS) return "仅剩 " + days + " 天";
  return "剩 " + days + " 天";
}

function getStatusCategory(m) {
  const s = m.statusName || m.statusDisplay || "";
  if (s === "领取中" || s === "会免领取中" || s === "在库") return "active";
  if (s === "即将出库") return "leaving";
  if (s === "即将会免" || s === "即将入库") return "upcoming";
  return "history";
}

function getVisualCategory(m) {
  const urg = getUrgencyLevel(m);
  if (urg === "urgent") return "urgent";
  if (urg === "soon") return "leaving";
  return getStatusCategory(m);
}

function statusSortRank(m) {
  const cat = getVisualCategory(m);
  if (cat === "urgent") return 0;
  if (cat === "leaving") return 1;
  if (cat === "active") return 2;
  if (cat === "upcoming") return 3;
  return 4;
}

function sortMatches(matches) {
  return matches.slice().sort(function (a, b) {
    const rankDiff = statusSortRank(a) - statusSortRank(b);
    if (rankDiff !== 0) return rankDiff;
    const msA = String(a.monthSort || "");
    const msB = String(b.monthSort || "");
    if (msA !== msB) return msB.localeCompare(msA);
    return (Number(a.tier) || 0) - (Number(b.tier) || 0);
  });
}

function recordDateText(m) {
  if (
    Number(m.tier) === 1 &&
    (m.statusName === "会免过" || m.statusDisplay === "会免过" || m.statusName === "截止领取")
  ) {
    return "";
  }
  if (!m.statusDate) return "";
  if (m.statusDate === "出库时间未知") return m.statusDate;
  const lbl = STATUS_DATE_LABEL[m.statusName];
  const base = lbl ? lbl + "：" + m.statusDate : m.statusDate;
  const cd = formatCountdownText(m, false);
  return cd ? base + " · " + cd : base;
}

function recordSummaryLine(m) {
  const status = m.statusDisplay || m.statusName || "";
  const monthPart = Number(m.tier) === 1 ? m.month : m.month + "入库";
  const parts = ["PS+ " + m.tier + "档", status, monthPart];
  const date = recordDateText(m);
  if (date) parts.push(date);
  if (Array.isArray(m.versions) && m.versions.length) {
    parts.push("[" + m.versions.join("/") + "]");
  }
  return parts.join(" · ");
}

function buildTooltip(sortedMatches) {
  return sortedMatches.map(recordSummaryLine).join("\n");
}

function buildMaps(games) {
  const app = {};
  const sub = {};
  const bundle = {};
  games.forEach(function (g) {
    const id = String(g.steamAppId || "");
    if (!id) return;
    if (id.charAt(0) === "s") {
      if (!sub[id]) sub[id] = [];
      sub[id].push(g);
    } else if (id.charAt(0) === "b") {
      if (!bundle[id]) bundle[id] = [];
      bundle[id].push(g);
    } else {
      if (!app[id]) app[id] = [];
      app[id].push(g);
    }
  });
  return { app: app, sub: sub, bundle: bundle };
}

function fetchRemoteData(cachedObj, onFresh, forceBust) {
  return new Promise(function (resolve) {
    let settled = false;
    function finish(val) {
      if (settled) return;
      settled = true;
      resolve(val);
    }

    const reqUrl = forceBust
      ? CONFIG.RAW_URL + (CONFIG.RAW_URL.indexOf("?") === -1 ? "?t=" : "&t=") + Date.now()
      : CONFIG.RAW_URL;

    GM_xmlhttpRequest({
      method: "GET",
      url: reqUrl,
      headers: forceBust ? { "Cache-Control": "no-cache" } : undefined,
      timeout: 10000,
      onload: function (res) {
        if (res.status === 200) {
          try {
            const data = JSON.parse(res.responseText);
            const remote = data.updatedAt || "";
            const local = cachedObj && cachedObj.data ? cachedObj.data.updatedAt || "" : "";
            if (forceBust || !cachedObj || remote !== local) {
              GM_setValue(CONFIG.CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
              if (!forceBust && cachedObj && typeof onFresh === "function") {
                onFresh(data);
              }
            }
            finish(data);
            return;
          } catch (e) {
          }
        }
        finish(forceBust ? null : cachedObj ? cachedObj.data : null);
      },
      onerror: function () {
        finish(forceBust ? null : cachedObj ? cachedObj.data : null);
      },
      ontimeout: function () {
        finish(forceBust ? null : cachedObj ? cachedObj.data : null);
      },
    });
  });
}

function loadData(onFresh) {
  const cached = GM_getValue(CONFIG.CACHE_KEY);
  let cachedObj = null;
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.data && Array.isArray(parsed.data.games)) {
        cachedObj = parsed;
      }
    } catch (e) {
    }
  }

  if (cachedObj) {
    fetchRemoteData(cachedObj, onFresh);
    return Promise.resolve(cachedObj.data);
  }
  return fetchRemoteData(null, onFresh);
}

/* 详情页渲染 */

function syncGlanceAlignment(glanceLeft, row) {
  const label = row.querySelector(".psplus-glance-label");
  if (!label) return;

  const refPairs = [
    [".release_date .subtitle", ".release_date .date"],
    [".dev_row .subtitle", ".dev_row .summary"],
    [".user_reviews_summary_row .subtitle", ".user_reviews_summary_row .summary"],
  ];

  for (let i = 0; i < refPairs.length; i++) {
    const refLabel = glanceLeft.querySelector(refPairs[i][0]);
    const refVal = glanceLeft.querySelector(refPairs[i][1]);
    if (!refLabel || !refVal) continue;

    const labelRect = refLabel.getBoundingClientRect();
    const valRect = refVal.getBoundingClientRect();
    const exactWidth = Math.round(valRect.left - labelRect.left);
    if (exactWidth >= 70 && exactWidth <= 200) {
      label.style.width = exactWidth + "px";
      label.style.minWidth = exactWidth + "px";
      const cs = window.getComputedStyle(refLabel);
      if (cs.fontSize) label.style.fontSize = cs.fontSize;
      if (cs.color) label.style.color = cs.color;
      return;
    }
  }
}

function buildGlanceSummaryRow(sortedMatches, onJumpToCard) {
  const allHistory = sortedMatches.every(function (m) {
    return getStatusCategory(m) === "history";
  });

  const row = document.createElement("div");
  row.className = "psplus-glance-row" + (allHistory ? " psplus-all-history" : "");
  row.setAttribute("data-psplus-detail", "glance");

  const label = document.createElement("div");
  label.className = "psplus-glance-label";
  label.innerHTML = PS_ICON_SM + "<span>PS Plus:</span>";
  row.appendChild(label);

  const primaryLink = sortedMatches[0] && sortedMatches[0].psstore ? sortedMatches[0].psstore : "";
  const val = document.createElement("a");
  val.className = "psplus-glance-value";
  val.href = primaryLink || "#psplus-detail-card";
  val.title = buildTooltip(sortedMatches) + "\n（点击定位到下方完整 PS Plus 卡片）";
  val.addEventListener("click", function (e) {
    if (typeof onJumpToCard === "function" && onJumpToCard()) {
      e.preventDefault();
    } else if (!primaryLink) {
      e.preventDefault();
    }
  });
  if (primaryLink) {
    val.target = "_blank";
    val.rel = "noopener noreferrer";
  }

  const visible = sortedMatches.slice(0, CONFIG.GLANCE_VISIBLE_LIMIT);
  visible.forEach(function (m) {
    const cat = getVisualCategory(m);
    const pill = document.createElement("span");
    pill.className = "psplus-pill psplus-pill-" + cat;
    pill.textContent = m.tier + "档 " + (m.statusDisplay || m.statusName || "");
    val.appendChild(pill);
  });

  const topUrgent = sortedMatches.find(function (m) {
    return getUrgencyLevel(m) === "urgent";
  });
  if (topUrgent) {
    const uTag = document.createElement("span");
    uTag.className = "psplus-glance-urgent";
    uTag.textContent = formatCountdownText(topUrgent, false);
    val.appendChild(uTag);
  } else if (sortedMatches.length === 1 && sortedMatches[0].month) {
    const hint = document.createElement("span");
    hint.className = "psplus-glance-hint";
    hint.textContent = sortedMatches[0].month;
    val.appendChild(hint);
  } else if (sortedMatches.length > visible.length) {
    const more = document.createElement("span");
    more.className = "psplus-glance-more";
    more.textContent = "+" + (sortedMatches.length - visible.length);
    val.appendChild(more);
  }

  row.appendChild(val);
  return row;
}

function buildSideCard(sortedMatches) {
  const topCat = getVisualCategory(sortedMatches[0]);
  const card = document.createElement("div");
  card.id = "psplus-detail-card";
  card.className = "block psplus-side-card psplus-card-" + topCat;
  card.setAttribute("data-psplus-detail", "card");

  const header = document.createElement("div");
  header.className = "psplus-card-header";
  header.innerHTML = PS_ICON_MD + '<span class="psplus-card-title">PlayStation Plus</span>';

  if (sortedMatches.length > 1) {
    const count = document.createElement("span");
    count.className = "psplus-card-count";
    count.textContent = "共 " + sortedMatches.length + " 条";
    header.appendChild(count);
  }
  card.appendChild(header);

  const rowsWrap = document.createElement("div");
  rowsWrap.className = "psplus-side-rows";

  sortedMatches.forEach(function (m) {
    const cat = getVisualCategory(m);
    const hasLink = Boolean(m.psstore);
    const item = document.createElement(hasLink ? "a" : "div");
    item.className = "psplus-side-item psplus-state-" + cat;
    if (hasLink) {
      item.href = m.psstore;
      item.target = "_blank";
      item.rel = "noopener noreferrer";
    }
    item.title = recordSummaryLine(m) + (hasLink ? "\n点击前往 PS Store" : "");

    const main = document.createElement("div");
    main.className = "psplus-side-main";

    const left = document.createElement("div");
    left.className = "psplus-side-left";

    const pill = document.createElement("span");
    pill.className = "psplus-pill psplus-pill-" + cat;
    pill.textContent = m.tier + "档 " + (m.statusDisplay || m.statusName || "");
    left.appendChild(pill);

    const month = document.createElement("span");
    month.className = "psplus-side-month";
    month.textContent = Number(m.tier) === 1 ? m.month || "" : (m.month || "") + "入库";
    left.appendChild(month);

    if (Array.isArray(m.versions)) {
      m.versions.forEach(function (v) {
        const tag = document.createElement("span");
        tag.className = "psplus-ver";
        tag.textContent = v;
        left.appendChild(tag);
      });
    }
    main.appendChild(left);

    if (hasLink) {
      const arrow = document.createElement("span");
      arrow.className = "psplus-side-arrow";
      arrow.textContent = "↗";
      main.appendChild(arrow);
    }

    item.appendChild(main);

    const dateText = recordDateText(m);
    if (dateText) {
      const sub = document.createElement("div");
      sub.className = "psplus-side-sub";
      sub.textContent = dateText;
      item.appendChild(sub);
    }

    rowsWrap.appendChild(item);
  });

  card.appendChild(rowsWrap);
  return card;
}

function buildPurchaseCard(sortedMatches) {
  const topCat = getVisualCategory(sortedMatches[0]);
  const card = document.createElement("div");
  card.id = "psplus-detail-card";
  card.className = "psplus-purchase-card psplus-card-" + topCat;
  card.setAttribute("data-psplus-detail", "card");

  const header = document.createElement("div");
  header.className = "psplus-card-header";
  header.innerHTML = PS_ICON_MD + '<span class="psplus-card-title">PlayStation Plus</span>';

  if (sortedMatches.length > 1) {
    const count = document.createElement("span");
    count.className = "psplus-card-count";
    count.textContent = "共 " + sortedMatches.length + " 条记录";
    header.appendChild(count);
  }
  card.appendChild(header);

  const rowsWrap = document.createElement("div");
  rowsWrap.className = "psplus-card-rows";

  sortedMatches.forEach(function (m) {
    const cat = getVisualCategory(m);
    const row = document.createElement("div");
    row.className = "psplus-card-row psplus-state-" + cat;

    const left = document.createElement("div");
    left.className = "psplus-card-row-left";

    const pill = document.createElement("span");
    pill.className = "psplus-pill psplus-pill-" + cat;
    pill.textContent = m.tier + "档 " + (m.statusDisplay || m.statusName || "");
    left.appendChild(pill);

    const month = document.createElement("span");
    month.className = "psplus-card-month";
    month.textContent = Number(m.tier) === 1 ? m.month || "" : (m.month || "") + "入库";
    left.appendChild(month);

    if (Array.isArray(m.versions)) {
      m.versions.forEach(function (v) {
        const tag = document.createElement("span");
        tag.className = "psplus-ver";
        tag.textContent = v;
        left.appendChild(tag);
      });
    }
    row.appendChild(left);

    const right = document.createElement("div");
    right.className = "psplus-card-row-right";

    const dateText = recordDateText(m);
    if (dateText) {
      const dateEl = document.createElement("span");
      dateEl.className = "psplus-card-date";
      dateEl.textContent = dateText;
      right.appendChild(dateEl);
    }

    if (m.psstore) {
      const btn = document.createElement("a");
      btn.className = "psplus-card-btn";
      btn.href = m.psstore;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.textContent = "PS Store ↗";
      right.appendChild(btn);
    }

    row.appendChild(right);
    rowsWrap.appendChild(row);
  });

  card.appendChild(rowsWrap);
  return card;
}

function findHighestExtensionAnchor(parent, baseAnchor) {
  let target = baseAnchor;
  while (target && target.previousElementSibling) {
    const prev = target.previousElementSibling;
    if (prev.hasAttribute("data-psplus-detail")) break;
    if (prev.matches && prev.matches(EXT_NODE_SELECTOR)) {
      target = prev;
    } else {
      break;
    }
  }
  return target;
}

function placeDetailPlanC(sortedMatches) {
  const glanceLeft = document.querySelector(".glance_ctn .glance_ctn_responsive_left");
  const rightMetaCol = document.querySelector(".rightcol.game_meta_data");
  const purchaseAnchor =
    document.querySelector("#game_area_purchase") ||
    document.querySelector(".game_area_purchase") ||
    document.querySelector("#queue_actions_ctn") ||
    document.querySelector(".queue_actions_ctn");

  if (!glanceLeft && !rightMetaCol && !purchaseAnchor) {
    const fallbackMedia =
      document.querySelector(".game_header_image_ctn") ||
      document.querySelector(".game_header_image") ||
      document.querySelector(".page_content");
    if (!fallbackMedia) return false;

    document.querySelectorAll("[data-psplus-detail]").forEach(function (el) {
      el.remove();
    });
    const card = buildPurchaseCard(sortedMatches);
    if (fallbackMedia.classList.contains("page_content")) {
      fallbackMedia.insertBefore(card, fallbackMedia.firstChild);
    } else if (fallbackMedia.parentNode) {
      fallbackMedia.parentNode.insertBefore(card, fallbackMedia.nextSibling);
    } else {
      fallbackMedia.appendChild(card);
    }
    return true;
  }

  document.querySelectorAll("[data-psplus-detail]").forEach(function (el) {
    el.remove();
  });

  if (rightMetaCol) {
    const sideCard = buildSideCard(sortedMatches);
    rightMetaCol.insertBefore(sideCard, rightMetaCol.firstElementChild);

    if (window.MutationObserver && !rightMetaCol._psplusSideObs) {
      const sideObs = new MutationObserver(function () {
        const ours = rightMetaCol.querySelector('[data-psplus-detail="card"]');
        if (ours && rightMetaCol.firstElementChild !== ours) {
          rightMetaCol.insertBefore(ours, rightMetaCol.firstElementChild);
        }
      });
      sideObs.observe(rightMetaCol, { childList: true });
      rightMetaCol._psplusSideObs = sideObs;
    }
  } else if (purchaseAnchor && purchaseAnchor.parentNode) {
    const purchaseCard = buildPurchaseCard(sortedMatches);
    const parent = purchaseAnchor.parentNode;
    const target = findHighestExtensionAnchor(parent, purchaseAnchor);
    parent.insertBefore(purchaseCard, target);

    if (window.MutationObserver && !parent._psplusPurchaseObs) {
      const purchaseObs = new MutationObserver(function () {
        const ours = parent.querySelector('[data-psplus-detail="card"]');
        if (!ours || !purchaseAnchor.parentNode) return;
        const desired = findHighestExtensionAnchor(parent, purchaseAnchor);
        if (desired && desired !== ours && ours.nextElementSibling !== desired) {
          parent.insertBefore(ours, desired);
        }
      });
      purchaseObs.observe(parent, { childList: true });
      parent._psplusPurchaseObs = purchaseObs;
    }
  }

  if (glanceLeft) {
    const row = buildGlanceSummaryRow(sortedMatches, function () {
      const card = document.querySelector('[data-psplus-detail="card"]');
      if (!card) return false;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("psplus-card-flash");
      void card.offsetWidth;
      card.classList.add("psplus-card-flash");
      setTimeout(function () {
        card.classList.remove("psplus-card-flash");
      }, 1200);
      return true;
    });

    glanceLeft.insertBefore(row, glanceLeft.firstElementChild);
    syncGlanceAlignment(glanceLeft, row);
    setTimeout(function () {
      syncGlanceAlignment(glanceLeft, row);
    }, 300);

    if (window.MutationObserver && !glanceLeft._psplusPinnedObs) {
      const pinObs = new MutationObserver(function () {
        const ours = glanceLeft.querySelector('[data-psplus-detail="glance"]');
        if (!ours) return;
        if (glanceLeft.firstElementChild !== ours) {
          glanceLeft.insertBefore(ours, glanceLeft.firstElementChild);
        }
        syncGlanceAlignment(glanceLeft, ours);
      });
      pinObs.observe(glanceLeft, { childList: true, subtree: true });
      glanceLeft._psplusPinnedObs = pinObs;
    }

    if (!window._psplusResizeBound) {
      window._psplusResizeBound = true;
      window.addEventListener("resize", function () {
        const gl = document.querySelector(".glance_ctn .glance_ctn_responsive_left");
        const r = gl && gl.querySelector('[data-psplus-detail="glance"]');
        if (gl && r) syncGlanceAlignment(gl, r);
      });
    }
  }

  return true;
}

function renderStoreDetail(appMap, subMap, bundleMap) {
  const ids = getIdsFromUrl();
  let matches = [];
  if (ids.appId) {
    matches = appMap[ids.appId] || [];
  } else if (ids.subId) {
    matches = subMap["s" + ids.subId] || [];
  } else if (ids.bundleId) {
    matches = bundleMap["b" + ids.bundleId] || [];
  } else {
    return;
  }
  if (!matches.length) return;

  const sortedMatches = sortMatches(matches);

  function wait(tries) {
    tries = tries || 0;
    if (placeDetailPlanC(sortedMatches) || tries > 30) {
      return;
    }
    setTimeout(function () {
      wait(tries + 1);
    }, 250);
  }
  wait();
}

/* 列表与卡片徽标 */

function appIdFromNode(node) {
  const ds = node.getAttribute && node.getAttribute("data-ds-appid");
  if (ds) return ds.split(",")[0];
  const href = node.href || (node.getAttribute && node.getAttribute("href")) || "";
  const m = /\/app\/(\d+)/.exec(href);
  return m ? m[1] : null;
}

function makeCompactBadgeEl(m, isInline) {
  const visCat = getVisualCategory(m);
  const el = document.createElement("span");
  el.className = (isInline ? "psplus-inline-badge" : "psplus-badge") + " psplus-state-" + visCat;

  const statusText = m.statusDisplay || m.statusName || "";
  let text = "PS+ " + m.tier + "档" + (statusText ? " " + statusText : "");
  if (visCat === "urgent") {
    const cd = formatCountdownText(m, true);
    if (cd) text += " · " + cd;
  }

  el.innerHTML = PS_ICON_SM + "<span>" + text + "</span>";
  return el;
}

function buildBadgesList(sortedMatches, isInline, extraClass) {
  const wrap = document.createElement("span");
  wrap.className = (isInline ? "psplus-inline-badges" : "psplus-badge-stack") + (extraClass ? " " + extraClass : "");
  wrap.title = buildTooltip(sortedMatches);

  const visible = sortedMatches.slice(0, CONFIG.CARD_VISIBLE_LIMIT);
  visible.forEach(function (m) {
    const badge = makeCompactBadgeEl(m, isInline);
    badge.title = wrap.title;
    wrap.appendChild(badge);
  });

  const rest = sortedMatches.length - visible.length;
  if (rest > 0) {
    const more = document.createElement("span");
    more.className = (isInline ? "psplus-inline-badge" : "psplus-badge") + " psplus-more";
    more.textContent = "+" + rest;
    more.title = wrap.title;
    wrap.appendChild(more);
  }
  return wrap;
}

function findInlineTarget(node) {
  const rowEl =
    (node.classList && node.classList.contains("search_result_row") && node) ||
    node.querySelector(".search_result_row");
  if (rowEl) {
    const nameCol = rowEl.querySelector(".search_name");
    const plats = rowEl.querySelectorAll(".platform_img");
    if (plats.length) {
      const lastPlat = plats[plats.length - 1];
      return { host: lastPlat.parentElement, before: lastPlat.nextSibling, mode: "insert", extraClass: "" };
    }
    if (nameCol) {
      const subRow = nameCol.querySelector("div, p");
      if (subRow) {
        return { host: subRow, mode: "append", extraClass: "" };
      }
      return { host: nameCol, mode: "append", extraClass: "" };
    }
  }

  if (node.classList && node.classList.contains("tab_item")) {
    const details = node.querySelector(".tab_item_details");
    if (details) {
      const topTags = details.querySelector(".tab_item_top_tags");
      return { host: details, before: topTags || null, mode: "insert", extraClass: "" };
    }
  }

  if (
    (node.classList && node.classList.contains("match")) ||
    (node.closest && node.closest('[id^="searchSuggestions"]'))
  ) {
    const price = node.querySelector(".match_price, .match_subtitle");
    if (price && price.parentNode) {
      return { host: price.parentNode, mode: "append", extraClass: "psplus-suggest-badges" };
    }
    const img = node.querySelector("img");
    if (img) {
      let textCol = null;
      for (let i = 0; i < node.children.length; i++) {
        const ch = node.children[i];
        if (!ch.contains(img) && (ch.textContent || "").trim()) {
          textCol = ch;
          break;
        }
      }
      if (textCol) {
        return { host: textCol, mode: "append", extraClass: "psplus-suggest-badges" };
      }
    }
  }

  return null;
}

function findImageAnchor(node) {
  const explicitCap = node.querySelector(
    ".capsule, .capsule_header, .tab_item_cap, .search_capsule, .cluster_capsule_image, .sale_capsule_image_ctn"
  );
  if (explicitCap && explicitCap.tagName !== "IMG") {
    return explicitCap;
  }

  const img = node.querySelector("img");
  if (img && img.parentElement && img.parentElement !== node) {
    const parent = img.parentElement;
    if (parent.tagName !== "PICTURE") {
      return parent;
    }
    if (parent.parentElement && parent.parentElement !== node) {
      return parent.parentElement;
    }
  }
  return node;
}

function renderCardBadge(node, appId, matches) {
  const sig =
    appId +
    ":" +
    matches
      .map(function (m) {
        return (m.recordId || "") + "|" + (m.statusName || "") + "|" + (m.statusDate || "");
      })
      .join(";");
  const prev = node.getAttribute("data-psplus-sig");
  const hasExisting = !!node.querySelector(".psplus-badge-stack, .psplus-inline-badges");
  const wantBadges = matches.length > 0;
  if (prev === sig && hasExisting === wantBadges) return;

  node.querySelectorAll(".psplus-badge-stack, .psplus-inline-badges").forEach(function (b) {
    b.remove();
  });
  node.setAttribute("data-psplus-sig", sig);
  if (!wantBadges) return;

  const sortedMatches = sortMatches(matches);
  const inlineTarget = findInlineTarget(node);

  if (inlineTarget && inlineTarget.host) {
    const inlineWrap = buildBadgesList(sortedMatches, true, inlineTarget.extraClass);
    if (inlineTarget.mode === "insert" && inlineTarget.before) {
      inlineTarget.host.insertBefore(inlineWrap, inlineTarget.before);
    } else {
      inlineTarget.host.appendChild(inlineWrap);
    }
    return;
  }

  const anchor = findImageAnchor(node);
  const cs = window.getComputedStyle(anchor);
  if (cs.position === "static") {
    anchor.style.position = "relative";
  }
  if (cs.display === "inline") {
    anchor.style.display = "inline-block";
  }
  const imgEl = anchor.querySelector("img");
  const anchorHeight = anchor.getBoundingClientRect().height || (imgEl ? imgEl.getBoundingClientRect().height : 0);
  const stackClass = anchorHeight > 0 && anchorHeight <= 90 ? "psplus-stack-row" : "";
  const stack = buildBadgesList(sortedMatches, false, stackClass);
  anchor.appendChild(stack);
}

const CARD_SELECTOR = [
  "[data-ds-appid]",
  "a.match",
  '[id^="searchSuggestions"] a[href*="/app/"]',
].join(", ");

function renderWidgetBadge(appMap) {
  const appId = widgetAppId();
  if (!appId) return;
  const widget = document.querySelector("#widget");
  if (!widget) return;

  widget.querySelectorAll(".psplus-inline-badges, .psplus-badge-stack").forEach(function (b) {
    b.remove();
  });
  const matches = appMap[appId] || [];
  if (!matches.length) return;

  const sortedMatches = sortMatches(matches);
  const inlineWrap = buildBadgesList(sortedMatches, true, "psplus-widget-badges");

  const plats = widget.querySelectorAll(".platform_img");
  if (plats.length) {
    const lastPlat = plats[plats.length - 1];
    lastPlat.parentElement.insertBefore(inlineWrap, lastPlat.nextSibling);
    return;
  }

  const platformBox = widget.querySelector(".game_area_purchase_platform");
  if (platformBox) {
    platformBox.appendChild(inlineWrap);
    return;
  }

  const mainText = widget.querySelector(".main_text");
  if (mainText) {
    mainText.appendChild(inlineWrap);
  }
}

function lookupByHref(maps, href) {
  const ids = getIdsFromUrl(href || "");
  if (ids.appId) return { key: ids.appId, matches: maps.app[ids.appId] || [] };
  if (ids.subId) return { key: "s" + ids.subId, matches: maps.sub["s" + ids.subId] || [] };
  if (ids.bundleId) return { key: "b" + ids.bundleId, matches: maps.bundle["b" + ids.bundleId] || [] };
  return null;
}

function isIgnoredContainer(el) {
  return !!(el.closest && el.closest("#global_header, #footer, #sce-panel, .psplus-nav-panel, [data-psplus-detail]"));
}

function makeMatchSig(key, matches) {
  return (
    key +
    ":" +
    matches
      .map(function (m) {
        return (m.recordId || "") + "|" + (m.statusName || "") + "|" + (m.statusDate || "");
      })
      .join(";")
  );
}

function scanCart(maps) {
  const linkSelector = 'a[href*="/app/"], a[href*="/sub/"], a[href*="/bundle/"]';
  const badgedKeys = {};

  document.querySelectorAll(linkSelector).forEach(function (a) {
    if (!a.querySelector("img") || isIgnoredContainer(a)) return;
    const found = lookupByHref(maps, a.getAttribute("href"));
    if (!found) return;
    if (found.matches.length) badgedKeys[found.key] = true;
    const ancestor = a.parentElement && a.parentElement.closest("[data-psplus-sig]");
    if (ancestor) return;
    renderCardBadge(a, found.key, found.matches);
  });

  document.querySelectorAll('img[src*="/apps/"]').forEach(function (img) {
    if (isIgnoredContainer(img)) return;
    const rect = img.getBoundingClientRect();
    if (rect.width > 0 && rect.width < 60) return;
    const m = /\/apps\/(\d+)\//.exec(img.getAttribute("src") || "");
    if (!m || !img.parentElement) return;
    const matches = maps.app[m[1]] || [];
    if (matches.length) badgedKeys[m[1]] = true;
    if (img.closest && img.closest("[data-psplus-sig]")) return;
    renderCardBadge(img.parentElement, m[1], matches);
  });

  document.querySelectorAll(linkSelector).forEach(function (a) {
    if (a.querySelector("img") || isIgnoredContainer(a)) return;
    const found = lookupByHref(maps, a.getAttribute("href"));
    if (!found || !found.matches.length) return;
    if (badgedKeys[found.key]) return;

    const parent = a.parentNode;
    if (!parent) return;

    const sig = makeMatchSig(found.key, found.matches);
    const existing = parent.querySelector(':scope > .psplus-inline-badges[data-psplus-cart-for="' + found.key + '"]');
    if (existing && existing.getAttribute("data-psplus-cart-sig") === sig) return;
    if (existing) existing.remove();

    const wrap = buildBadgesList(sortMatches(found.matches), true, "");
    wrap.setAttribute("data-psplus-cart-for", found.key);
    wrap.setAttribute("data-psplus-cart-sig", sig);

    let after = a.nextSibling;
    while (
      after &&
      after.nodeType === 1 &&
      typeof after.className === "string" &&
      after.className.indexOf("sce-") !== -1
    ) {
      after = after.nextSibling;
    }
    parent.insertBefore(wrap, after);
  });
}

function scanCards(maps) {
  const appMap = maps.app;
  const pageAppId = getIdsFromUrl().appId;
  document.querySelectorAll(CARD_SELECTOR).forEach(function (node) {
    if (isIgnoredContainer(node)) return;
    const appId = appIdFromNode(node);
    if (!appId || appId === pageAppId) return;
    renderCardBadge(node, appId, appMap[appId] || []);
  });

  if (location.pathname.indexOf("/wishlist/") === 0) {
    document.querySelectorAll('a[href*="/app/"]').forEach(function (a) {
      if (!a.querySelector("img") || isIgnoredContainer(a)) return;
      const ancestor = a.parentElement && a.parentElement.closest("[data-psplus-sig]");
      if (ancestor) return;
      const m = /\/app\/(\d+)/.exec(a.getAttribute("href") || "");
      if (!m) return;
      renderCardBadge(a, m[1], appMap[m[1]] || []);
    });
  }

  if (/^\/cart(?:\/|$)/.test(location.pathname)) {
    scanCart(maps);
  }
}

function scheduleScan(maps, scanner) {
  if (scanner._timer) clearTimeout(scanner._timer);
  scanner._timer = setTimeout(function () {
    scanner(maps);
  }, 200);
}

function isOnlyOwnMutation(mutations) {
  for (let i = 0; i < mutations.length; i++) {
    const rec = mutations[i];
    const nodes = Array.prototype.slice
      .call(rec.addedNodes || [])
      .concat(Array.prototype.slice.call(rec.removedNodes || []));
    for (let j = 0; j < nodes.length; j++) {
      const n = nodes[j];
      if (n.nodeType !== 1) return false;
      const cls = typeof n.className === "string" ? n.className : "";
      if (cls.indexOf("psplus-") === -1 && !n.hasAttribute("data-psplus-detail")) {
        return false;
      }
    }
  }
  return true;
}

let activeMaps = null;
let activeSpotlight = null;
let activeUpdatedAt = "";
let bodyObserver = null;

/* 顶部当期动态 */

const appMetaMem = {};
const appMetaPending = {};
let appMetaLoaded = false;

function loadAppMetaCache() {
  if (appMetaLoaded) return;
  appMetaLoaded = true;
  const raw = GM_getValue(CONFIG.META_CACHE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      Object.keys(parsed).forEach(function (k) {
        appMetaMem[k] = parsed[k];
      });
    }
  } catch (e) {
  }
}

function saveAppMetaCache() {
  try {
    GM_setValue(CONFIG.META_CACHE_KEY, JSON.stringify(appMetaMem));
  } catch (e) {
  }
}

function parseSteamId(raw) {
  const id = String(raw || "");
  if (!id) return null;
  if (id.charAt(0) === "s") return { type: "sub", id: id.slice(1), raw: id };
  if (id.charAt(0) === "b") return { type: "bundle", id: id.slice(1), raw: id };
  if (/^\d+$/.test(id)) return { type: "app", id: id, raw: id };
  return null;
}

function steamStoreUrl(raw) {
  const info = parseSteamId(raw);
  if (!info) return "#";
  if (info.type === "sub") return "https://store.steampowered.com/sub/" + info.id + "/";
  if (info.type === "bundle") return "https://store.steampowered.com/bundle/" + info.id + "/";
  return "https://store.steampowered.com/app/" + info.id + "/";
}

function steamCoverUrls(raw, mini) {
  const info = parseSteamId(raw);
  if (!info || info.type !== "app") return null;
  const file = mini ? "capsule_sm_120.jpg" : "header.jpg";
  return {
    primary: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" + info.id + "/" + file,
    fallback: "https://cdn.cloudflare.steamstatic.com/steam/apps/" + info.id + "/header.jpg",
  };
}

function getDisplayTitle(raw) {
  loadAppMetaCache();
  const info = parseSteamId(raw);
  if (!info) return "";
  if (info.type === "app") {
    const entry = appMetaMem[info.id];
    if (entry && entry.name) return entry.name;
    return "App #" + info.id;
  }
  if (info.type === "sub") return "Steam 订阅包 #" + info.id;
  return "Steam 捆绑包 #" + info.id;
}

function refreshTitleNodes() {
  document.querySelectorAll("[data-psplus-title-id]").forEach(function (el) {
    const raw = el.getAttribute("data-psplus-title-id");
    const name = getDisplayTitle(raw);
    if (name && el.textContent !== name) {
      el.textContent = name;
      el.title = name;
    }
  });
}

function fetchAppDetailsBatch(ids) {
  const url = "/api/appdetails?appids=" + encodeURIComponent(ids.join(",")) + "&filters=basic&l=schinese";
  return fetch(url, { credentials: "omit" })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .catch(function () {
      return null;
    });
}

function ensureSpotlightTitles(groups) {
  loadAppMetaCache();
  const now = Date.now();
  const missing = [];
  const seen = {};

  groups.forEach(function (grp) {
    grp.items.forEach(function (m) {
      const info = parseSteamId(m.steamAppId);
      if (!info || info.type !== "app") return;
      if (seen[info.id] || appMetaPending[info.id]) return;
      const entry = appMetaMem[info.id];
      if (entry && entry.name && now - (entry.ts || 0) < CONFIG.META_TTL_MS) return;
      seen[info.id] = true;
      missing.push(info.id);
    });
  });

  if (!missing.length) return;
  missing.forEach(function (id) {
    appMetaPending[id] = true;
  });

  function applyPayload(payload) {
    if (!payload || typeof payload !== "object") return false;
    let updated = false;
    Object.keys(payload).forEach(function (id) {
      const item = payload[id];
      if (item && item.success && item.data && item.data.name) {
        appMetaMem[id] = { name: item.data.name, ts: Date.now() };
        updated = true;
      }
    });
    if (updated) {
      saveAppMetaCache();
      refreshTitleNodes();
    }
    return updated;
  }

  fetchAppDetailsBatch(missing)
    .then(function (payload) {
      applyPayload(payload);
      const stillMissing = missing.filter(function (id) {
        return !(appMetaMem[id] && appMetaMem[id].name);
      });
      if (!stillMissing.length) return;

      let chain = Promise.resolve();
      stillMissing.forEach(function (id) {
        chain = chain.then(function () {
          return fetchAppDetailsBatch([id]).then(applyPayload);
        });
      });
      return chain;
    })
    .finally(function () {
      missing.forEach(function (id) {
        delete appMetaPending[id];
      });
    });
}

function buildSpotlightGroups(games) {
  const buckets = {
    t1_active: [],
    t1_upcoming: [],
    t2_upcoming: [],
    t2_leaving: [],
  };

  games.forEach(function (g) {
    if (!parseSteamId(g.steamAppId)) return;
    const tier = Number(g.tier);
    const status = g.statusName || "";
    if (tier === 1 && status === "领取中") {
      buckets.t1_active.push(g);
    } else if (tier === 1 && status === "即将会免") {
      buckets.t1_upcoming.push(g);
    } else if (tier >= 2 && status === "即将入库") {
      buckets.t2_upcoming.push(g);
    } else if (tier >= 2 && status === "即将出库") {
      buckets.t2_leaving.push(g);
    }
  });

  function tierPrefix(list) {
    const hasT2 = list.some(function (g) { return Number(g.tier) === 2; });
    const hasT3 = list.some(function (g) { return Number(g.tier) === 3; });
    if (hasT2 && hasT3) return "2/3档";
    if (hasT3) return "3档";
    return "2档";
  }

  function resolveGroupCat(items, defaultCat) {
    if (items.some(function (g) { return getUrgencyLevel(g) === "urgent"; })) return "urgent";
    if (items.some(function (g) { return getUrgencyLevel(g) === "soon"; })) return "leaving";
    return defaultCat;
  }

  const defs = [
    {
      key: "t1_active",
      label: "1档 · 会免领取中",
      shortLabel: "1档 领取中",
      cat: resolveGroupCat(buckets.t1_active, "active"),
      items: buckets.t1_active,
    },
    { key: "t1_upcoming", label: "1档 · 即将会免", shortLabel: "1档 即将会免", cat: "upcoming", items: buckets.t1_upcoming },
    {
      key: "t2_upcoming",
      label: tierPrefix(buckets.t2_upcoming) + " · 即将入库",
      shortLabel: tierPrefix(buckets.t2_upcoming) + " 即将入库",
      cat: "upcoming",
      items: buckets.t2_upcoming,
    },
    {
      key: "t2_leaving",
      label: tierPrefix(buckets.t2_leaving) + " · 即将出库",
      shortLabel: tierPrefix(buckets.t2_leaving) + " 即将出库",
      cat: resolveGroupCat(buckets.t2_leaving, "leaving"),
      items: buckets.t2_leaving,
    },
  ];

  return defs.filter(function (d) {
    return d.items.length > 0;
  });
}

function analyzeSpotlightUrgency(groups) {
  let mostUrgentItem = null;
  let minDays = Infinity;
  let hasSoon = false;
  let hasLeaving = false;
  const urgentDates = {};

  groups.forEach(function (grp) {
    if (grp.cat === "leaving" || grp.cat === "urgent") hasLeaving = true;
    grp.items.forEach(function (m) {
      const urg = getUrgencyLevel(m);
      const days = getDaysLeft(m);
      if (urg === "soon") hasSoon = true;
      if (urg === "urgent" && days !== null) {
        if (m.statusDate) urgentDates[m.statusDate] = true;
        if (days < minDays) {
          minDays = days;
          mostUrgentItem = m;
        }
      }
    });
  });

  if (!mostUrgentItem) {
    return {
      level: hasSoon || hasLeaving ? "leaving" : "normal",
      shortTag: "",
      ackKey: "",
      shouldPulse: false,
    };
  }

  const dateKeys = Object.keys(urgentDates).sort().join(",");
  const ackKey = dateKeys + (minDays <= 1 ? ":final" : "");
  const savedAck = GM_getValue(CONFIG.URGENT_ACK_KEY, "");

  return {
    level: "urgent",
    shortTag: formatCountdownText(mostUrgentItem, true),
    ackKey: ackKey,
    shouldPulse: savedAck !== ackKey,
  };
}

function createCoverImg(raw, mini) {
  const urls = steamCoverUrls(raw, mini);
  if (!urls) return null;
  const img = document.createElement("img");
  img.src = urls.primary;
  img.alt = "";
  img.loading = "lazy";
  img.addEventListener("error", function () {
    if (!img._psFallbackTried) {
      img._psFallbackTried = true;
      img.src = urls.fallback;
    } else {
      const parent = img.parentNode;
      img.remove();
      if (parent) {
        const fb = document.createElement("span");
        fb.className = "psplus-cover-fallback";
        fb.innerHTML = PS_ICON_MD;
        parent.appendChild(fb);
      }
    }
  });
  return img;
}

function commonGroupDate(items) {
  const dates = items.map(recordDateText).filter(Boolean);
  if (!dates.length) return "";
  const first = dates[0];
  const allSame = dates.length === items.length && dates.every(function (d) { return d === first; });
  return allSame ? first : "";
}

function findHeaderActionHost() {
  const menu = document.querySelector("#global_action_menu");
  if (!menu) return null;
  const before =
    menu.querySelector("#header_notification_area") ||
    menu.querySelector(".header_notification_btn") ||
    menu.querySelector("#account_pulldown") ||
    menu.firstElementChild;
  return { host: menu, before: before || null };
}

function formatUpdatedAt(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso).slice(0, 10);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function clearAppMetaCache() {
  Object.keys(appMetaMem).forEach(function (k) {
    delete appMetaMem[k];
  });
  appMetaLoaded = false;
  GM_deleteValue(CONFIG.META_CACHE_KEY);
}

function buildNavPanel(groups, totalCount, refreshNotice) {
  const panel = document.createElement("div");
  panel.className = "psplus-nav-panel";

  const head = document.createElement("div");
  head.className = "psplus-panel-head";

  const title = document.createElement("div");
  title.className = "psplus-panel-title";
  title.innerHTML = PS_ICON_SM + "<span>PlayStation Plus 当期动态</span>";
  head.appendChild(title);

  if (totalCount > 0) {
    const totalEl = document.createElement("span");
    totalEl.className = "psplus-panel-total";
    totalEl.textContent = "共 " + totalCount + " 款";
    head.appendChild(totalEl);
  }

  panel.appendChild(head);

  const body = document.createElement("div");
  body.className = "psplus-panel-body";

  if (!groups.length) {
    const empty = document.createElement("div");
    empty.className = "psplus-panel-empty";
    empty.textContent = "暂无当期会免或即将出入库动态";
    body.appendChild(empty);
  }

  groups.forEach(function (grp) {
    const sec = document.createElement("div");
    sec.className = "psplus-panel-group psplus-group-" + grp.cat;

    const gHead = document.createElement("div");
    gHead.className = "psplus-panel-group-head";

    const gTitle = document.createElement("div");
    gTitle.className = "psplus-panel-group-title";
    const pill = document.createElement("span");
    pill.className = "psplus-pill psplus-pill-" + grp.cat;
    pill.textContent = grp.label;
    gTitle.appendChild(pill);
    const cnt = document.createElement("span");
    cnt.style.color = "#8f98a0";
    cnt.style.fontWeight = "400";
    cnt.textContent = "(" + grp.items.length + ")";
    gTitle.appendChild(cnt);
    gHead.appendChild(gTitle);

    const sharedDate = commonGroupDate(grp.items);
    if (sharedDate) {
      const gDate = document.createElement("span");
      gDate.className = "psplus-panel-group-date";
      gDate.textContent = sharedDate;
      gHead.appendChild(gDate);
    }

    sec.appendChild(gHead);

    grp.items.forEach(function (m) {
      const itemCat = getVisualCategory(m);
      const row = document.createElement("div");
      row.className = "psplus-panel-row psplus-state-" + itemCat;

      const link = document.createElement("a");
      link.className = "psplus-panel-link";
      link.href = steamStoreUrl(m.steamAppId);

      const thumb = document.createElement("div");
      thumb.className = "psplus-panel-thumb";
      const img = createCoverImg(m.steamAppId, true);
      if (img) {
        thumb.appendChild(img);
      } else {
        thumb.innerHTML = PS_ICON_MD;
      }
      link.appendChild(thumb);

      const info = document.createElement("div");
      info.className = "psplus-panel-info";

      const nameEl = document.createElement("div");
      nameEl.className = "psplus-panel-name";
      nameEl.setAttribute("data-psplus-title-id", String(m.steamAppId));
      const titleText = getDisplayTitle(m.steamAppId);
      nameEl.textContent = titleText;
      nameEl.title = titleText;
      info.appendChild(nameEl);

      const meta = document.createElement("div");
      meta.className = "psplus-panel-meta";
      if (!sharedDate) {
        const d = recordDateText(m);
        if (d) {
          const dEl = document.createElement("span");
          dEl.className = "psplus-panel-meta-date";
          dEl.textContent = d;
          meta.appendChild(dEl);
        }
      }
      if (Array.isArray(m.versions)) {
        m.versions.forEach(function (v) {
          const tag = document.createElement("span");
          tag.className = "psplus-ver";
          tag.textContent = v;
          meta.appendChild(tag);
        });
      }
      if (meta.childNodes.length) {
        info.appendChild(meta);
      }

      link.appendChild(info);
      row.appendChild(link);

      if (m.psstore) {
        const psBtn = document.createElement("a");
        psBtn.className = "psplus-panel-psbtn";
        psBtn.href = m.psstore;
        psBtn.target = "_blank";
        psBtn.rel = "noopener noreferrer";
        psBtn.textContent = "PS ↗";
        psBtn.title = "前往 PlayStation Store";
        row.appendChild(psBtn);
      }

      sec.appendChild(row);
    });

    body.appendChild(sec);
  });

  panel.appendChild(body);

  const foot = document.createElement("div");
  foot.className = "psplus-panel-foot";

  const updEl = document.createElement("span");
  const updDate = formatUpdatedAt(activeUpdatedAt);
  updEl.textContent = updDate ? "数据更新：" + updDate : "本地缓存";
  foot.appendChild(updEl);

  const refreshBtn = document.createElement("button");
  refreshBtn.type = "button";
  refreshBtn.className = "psplus-refresh-btn";
  refreshBtn.innerHTML = REFRESH_ICON + "<span>刷新数据</span>";
  if (refreshNotice) {
    refreshBtn.classList.add("psplus-refresh-ok");
    const labelSpan = refreshBtn.querySelector("span");
    if (labelSpan) labelSpan.textContent = refreshNotice;
    setTimeout(function () {
      refreshBtn.classList.remove("psplus-refresh-ok");
      if (labelSpan) labelSpan.textContent = "刷新数据";
    }, 2200);
  }
  refreshBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (refreshBtn.disabled) return;
    refreshBtn.disabled = true;
    refreshBtn.classList.remove("psplus-refresh-ok", "psplus-refresh-err");
    refreshBtn.classList.add("psplus-spinning");
    const labelSpan = refreshBtn.querySelector("span");
    if (labelSpan) labelSpan.textContent = "刷新中...";

    const prevUpdated = activeUpdatedAt;
    GM_deleteValue(CONFIG.CACHE_KEY);
    clearAppMetaCache();

    fetchRemoteData(null, null, true).then(function (freshData) {
      if (freshData && Array.isArray(freshData.games)) {
        const notice = freshData.updatedAt && freshData.updatedAt !== prevUpdated ? "已更新" : "已是最新";
        applyData(freshData, { keepPanelOpen: true, refreshNotice: notice });
      } else {
        refreshBtn.disabled = false;
        refreshBtn.classList.remove("psplus-spinning");
        refreshBtn.classList.add("psplus-refresh-err");
        if (labelSpan) labelSpan.textContent = "刷新失败";
        setTimeout(function () {
          refreshBtn.classList.remove("psplus-refresh-err");
          if (labelSpan) labelSpan.textContent = "刷新数据";
        }, 2500);
      }
    });
  });
  foot.appendChild(refreshBtn);

  panel.appendChild(foot);
  return panel;
}

function positionNavPanel(btn, panel) {
  const rect = btn.getBoundingClientRect();
  const panelWidth = Math.min(430, window.innerWidth - 24);
  let left = rect.right - panelWidth;
  if (left < 12) left = 12;
  if (left + panelWidth > window.innerWidth - 12) {
    left = Math.max(12, window.innerWidth - panelWidth - 12);
  }
  panel.style.top = Math.round(rect.bottom + 6) + "px";
  panel.style.left = Math.round(left) + "px";
}

let navGlobalListenersBound = false;

function renderNavSpotlight(groups, forceRebuild, opts) {
  if (!groups) return false;
  if (!forceRebuild && document.querySelector(".psplus-nav-item")) return true;

  const target = findHeaderActionHost();
  if (!target || !target.host) return false;

  const wasOpen = !!(opts && opts.keepPanelOpen);
  const refreshNotice = (opts && opts.refreshNotice) || "";

  document.querySelectorAll(".psplus-nav-item, .psplus-nav-panel").forEach(function (el) {
    el.remove();
  });

  const totalCount = groups.reduce(function (sum, g) {
    return sum + g.items.length;
  }, 0);
  const urgency = analyzeSpotlightUrgency(groups);

  const item = document.createElement("div");
  item.className = "psplus-nav-item";

  const countClasses = ["psplus-nav-count"];
  if (urgency.level === "urgent") {
    countClasses.push("psplus-has-urgent");
    if (urgency.shouldPulse) countClasses.push("psplus-pulse");
  } else if (urgency.level === "leaving") {
    countClasses.push("psplus-has-leaving");
  }

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "psplus-nav-btn";
  btn.innerHTML =
    PS_ICON_SM +
    '<span>PS Plus</span>' +
    (totalCount > 0 ? '<span class="' + countClasses.join(" ") + '">' + totalCount + "</span>" : "") +
    (urgency.shortTag ? '<span class="psplus-nav-urgent-tag">· ' + urgency.shortTag + "</span>" : "") +
    '<span class="psplus-nav-caret">▾</span>';
  item.appendChild(btn);

  const panel = buildNavPanel(groups, totalCount, refreshNotice);
  document.body.appendChild(panel);

  function closePanel() {
    btn.classList.remove("psplus-open");
    panel.classList.remove("psplus-open");
  }

  function openPanel() {
    ensureSpotlightTitles(groups);
    positionNavPanel(btn, panel);
    btn.classList.add("psplus-open");
    panel.classList.add("psplus-open");
    if (urgency.ackKey) {
      GM_setValue(CONFIG.URGENT_ACK_KEY, urgency.ackKey);
      const badge = btn.querySelector(".psplus-nav-count");
      if (badge) badge.classList.remove("psplus-pulse");
    }
  }

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (panel.classList.contains("psplus-open")) {
      closePanel();
    } else {
      openPanel();
    }
  });

  if (!navGlobalListenersBound) {
    navGlobalListenersBound = true;
    document.addEventListener("click", function (e) {
      const openPanelEl = document.querySelector(".psplus-nav-panel.psplus-open");
      const openBtnEl = document.querySelector(".psplus-nav-btn.psplus-open");
      if (!openPanelEl) return;
      if (openPanelEl.contains(e.target) || (openBtnEl && openBtnEl.contains(e.target))) return;
      openPanelEl.classList.remove("psplus-open");
      if (openBtnEl) openBtnEl.classList.remove("psplus-open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      document.querySelectorAll(".psplus-nav-panel.psplus-open, .psplus-nav-btn.psplus-open").forEach(function (el) {
        el.classList.remove("psplus-open");
      });
    });
    window.addEventListener("resize", function () {
      const openPanelEl = document.querySelector(".psplus-nav-panel.psplus-open");
      const openBtnEl = document.querySelector(".psplus-nav-btn.psplus-open");
      if (openPanelEl && openBtnEl) {
        positionNavPanel(openBtnEl, openPanelEl);
      }
    });
  }

  if (target.before && target.before.parentNode === target.host) {
    target.host.insertBefore(item, target.before);
  } else {
    target.host.appendChild(item);
  }

  if (wasOpen) {
    openPanel();
  }
  return true;
}

function mountSpotlights(groups, forceRebuild, opts) {
  if (!groups) return;

  function tryMount(tries) {
    tries = tries || 0;
    if (renderNavSpotlight(groups, forceRebuild && tries === 0, tries === 0 ? opts : null) || tries >= 20) return;
    setTimeout(function () {
      tryMount(tries + 1);
    }, 300);
  }
  tryMount(0);
}

function runDynamicScan(maps) {
  scanCards(maps);
  if (activeSpotlight) {
    renderNavSpotlight(activeSpotlight, false);
  }
}

function applyData(data, opts) {
  if (!data || !data.games) return;
  activeUpdatedAt = data.updatedAt || "";
  activeMaps = buildMaps(data.games);
  activeSpotlight = buildSpotlightGroups(data.games);

  if (widgetAppId()) {
    renderWidgetBadge(activeMaps.app);
    return;
  }
  if (/^\/(?:app|sub|bundle)\//.test(location.pathname)) {
    renderStoreDetail(activeMaps.app, activeMaps.sub, activeMaps.bundle);
  }
  mountSpotlights(activeSpotlight, true, opts);
  scanCards(activeMaps);

  if (!bodyObserver && window.MutationObserver) {
    bodyObserver = new MutationObserver(function (mutations) {
      if (isOnlyOwnMutation(mutations)) return;
      if (activeMaps) {
        scheduleScan(activeMaps, runDynamicScan);
      }
    });
    bodyObserver.observe(document.body, { childList: true, subtree: true });
  }
}

(function () {
  GM_addStyle(CSS);

  loadData(function (freshData) {
    applyData(freshData);
  }).then(function (data) {
    applyData(data);
  });
})();
