:root {
  --bg: #091018;
  --panel-bg: rgba(9, 16, 24, 0.85);
  --panel-border: rgba(121, 171, 218, 0.55);
  --text: #dcecff;
  --muted: #8ea6c1;
  --accent: #5dc4ff;
  --danger: #ff4f5f;
  --ok: #89ff9a;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  width: 100%;
  height: 100%;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", "Trebuchet MS", sans-serif;
}

.app {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  border-bottom: 1px solid rgba(93, 196, 255, 0.45);
  background: rgba(6, 12, 19, 0.95);
  z-index: 1200;
}

.topbar h1 {
  margin: 0;
  font-size: 21px;
  letter-spacing: 0.04em;
  color: #b8dfff;
}

.topbar-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.topbar-btn {
  border: 1px solid rgba(151, 168, 179, 0.5);
  border-radius: 8px;
  padding: 7px 12px;
  background: rgba(65, 73, 80, 0.72);
  color: #e4edf2;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 180ms ease, border-color 180ms ease;
}

.topbar-btn:hover {
  background: rgba(86, 96, 104, 0.8);
  border-color: rgba(203, 211, 216, 0.55);
}

.day-chip {
  border: 1px solid rgba(117, 173, 220, 0.66);
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 14px;
  color: #d8edff;
  background: rgba(13, 34, 52, 0.86);
}

#dayValue {
  color: #fff3a0;
  font-weight: 700;
}

.phase-chip {
  margin-left: 6px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid rgba(141, 190, 230, 0.7);
  font-size: 9px;
  color: #dcefff;
}

.phase-chip.night {
  border-color: rgba(255, 159, 83, 0.75);
  color: #ffe5be;
  background: rgba(87, 52, 31, 0.5);
}

.map-shell {
  position: relative;
  flex: 1;
  min-height: 0;
}

.map-shell::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: rgba(5, 9, 16, 0);
  transition: background 260ms ease;
  z-index: 500;
}

.map-shell.night-mode::after {
  background: rgba(4, 8, 14, 0.36);
}

.start-menu {
  position: absolute;
  inset: 0;
  z-index: 1400;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 18px 0;
  background:
    radial-gradient(circle at top, rgba(154, 164, 170, 0.12), transparent 38%),
    linear-gradient(180deg, rgba(49, 56, 60, 0.96), rgba(18, 24, 28, 0.98) 55%, rgba(8, 12, 16, 1));
  display: grid;
  place-items: center;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.start-menu.hidden {
  display: none !important;
}

.support-thanks-modal {
  position: fixed;
  inset: 0;
  z-index: 8;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(5, 9, 13, 0.58);
}

.support-thanks-modal.hidden {
  display: none !important;
}

.support-thanks-card {
  width: min(460px, calc(100vw - 28px));
  padding: 24px;
  border: 1px solid rgba(129, 184, 221, 0.58);
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(23, 37, 48, 0.96), rgba(11, 19, 28, 0.98)),
    rgba(10, 18, 27, 0.96);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.48);
  color: #dcecff;
  position: relative;
}


.support-thanks-x {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 34px;
  height: 34px;
  display: inline-grid;
  place-items: center;
  border: 1px solid rgba(157, 213, 247, 0.38);
  border-radius: 12px;
  background: rgba(10, 24, 36, 0.72);
  color: #dff4ff;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.support-thanks-x:hover {
  border-color: rgba(157, 213, 247, 0.72);
  background: rgba(26, 54, 76, 0.88);
}
.support-thanks-kicker {
  display: inline-flex;
  margin-bottom: 8px;
  padding: 4px 9px;
  border: 1px solid rgba(118, 190, 235, 0.48);
  border-radius: 999px;
  color: #9bd8ff;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.support-thanks-card h3 {
  margin: 0 0 10px;
  color: #f0f8ff;
  font-size: 24px;
}

.support-thanks-card p {
  margin: 0 0 12px;
  color: #b9cee0;
  line-height: 1.45;
}

.update-log {
  margin: 14px 0 12px;
  padding: 12px;
  border: 1px solid rgba(129, 184, 221, 0.3);
  border-radius: 16px;
  background: rgba(7, 15, 23, 0.42);
}

.update-log-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #e9f5ff;
  font-weight: 900;
}

.update-log-head strong {
  color: #9bd8ff;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.update-log ul {
  margin: 10px 0 0;
  padding-left: 18px;
}

.update-log li {
  margin: 5px 0;
  color: #c6d7e6;
  line-height: 1.35;
}

.support-thanks-btn {
  width: 100%;
  margin-top: 8px;
}

.boot-splash {
  position: absolute;
  inset: 0;
  z-index: 1450;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 50% 18%, rgba(163, 173, 179, 0.12), transparent 24%),
    linear-gradient(180deg, rgba(38, 44, 48, 0.98), rgba(14, 18, 22, 0.99));
}

.boot-splash.hidden {
  display: none !important;
}

.boot-card {
  display: grid;
  justify-items: center;
  gap: 10px;
  min-width: min(320px, calc(100vw - 32px));
  padding: 26px 24px;
  border: 1px solid rgba(170, 181, 188, 0.24);
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(49, 57, 62, 0.9), rgba(18, 24, 28, 0.94));
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
  text-align: center;
}

.boot-card strong {
  color: #eef5f8;
  font-size: 22px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.boot-card span {
  color: #b7c4cc;
  font-size: 14px;
}

.boot-spinner {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 3px solid rgba(182, 193, 199, 0.18);
  border-top-color: rgba(234, 241, 244, 0.88);
  animation: bootSpin 920ms linear infinite;
}

.menu-atmosphere {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.menu-noise,
.menu-grid {
  position: absolute;
  inset: 0;
}

.menu-noise {
  background:
    radial-gradient(circle at 20% 24%, rgba(212, 218, 220, 0.08), transparent 18%),
    radial-gradient(circle at 75% 18%, rgba(166, 176, 182, 0.07), transparent 20%),
    radial-gradient(circle at 55% 68%, rgba(96, 106, 112, 0.08), transparent 24%);
  mix-blend-mode: screen;
}

.menu-grid {
  background-image:
    linear-gradient(rgba(185, 195, 202, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(185, 195, 202, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0));
}

.menu-drone {
  position: absolute;
  opacity: 0.28;
  filter: grayscale(1) brightness(1.25) contrast(1.1) drop-shadow(0 10px 24px rgba(0, 0, 0, 0.4));
}

.menu-drone img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

.drone-a {
  top: 12%;
  left: -20%;
  width: 220px;
  animation: menuFlyA 15s linear infinite;
}

.drone-b {
  top: 56%;
  left: -16%;
  width: 180px;
  opacity: 0.22;
  animation: menuFlyB 18s linear infinite;
  animation-delay: -6s;
}

.drone-c {
  top: 30%;
  left: -18%;
  width: 150px;
  opacity: 0.18;
  animation: menuFlyC 19s linear infinite;
  animation-delay: -10s;
}

.drone-d {
  top: 74%;
  left: -14%;
  width: 132px;
  opacity: 0.24;
  animation: menuFlyD 16s linear infinite;
  animation-delay: -8s;
}

.menu-trail {
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(234, 241, 244, 0.32), transparent);
  box-shadow: 0 0 16px rgba(211, 219, 224, 0.14);
}

.trail-a {
  top: 23%;
  left: -10%;
  width: 34%;
  transform: rotate(10deg);
  animation: menuTrailA 15s linear infinite;
}

.trail-b {
  top: 67%;
  left: -14%;
  width: 26%;
  transform: rotate(-5deg);
  animation: menuTrailB 18s linear infinite;
  animation-delay: -6s;
}

.trail-c {
  top: 40%;
  left: -18%;
  width: 24%;
  transform: rotate(6deg);
  animation: menuTrailC 19s linear infinite;
  animation-delay: -10s;
}

.trail-d {
  top: 80%;
  left: -15%;
  width: 28%;
  transform: rotate(-2deg);
  animation: menuTrailD 16s linear infinite;
  animation-delay: -8s;
}

.start-card {
  position: relative;
  width: min(560px, calc(100vw - 34px));
  max-height: calc(100vh - 36px);
  border: 1px solid rgba(154, 169, 179, 0.34);
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(31, 37, 42, 0.94), rgba(15, 20, 24, 0.96)),
    rgba(14, 19, 23, 0.94);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.54);
  padding: 26px;
  text-align: left;
  backdrop-filter: blur(10px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.start-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(187, 197, 203, 0.24);
  background: rgba(70, 79, 86, 0.3);
  color: #dfe8ed;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.start-card h2 {
  margin: 14px 0 10px;
  color: #eef4f7;
  font-size: clamp(30px, 5vw, 44px);
  letter-spacing: 0.03em;
  line-height: 1.02;
}

.start-card p {
  margin: 0 0 18px;
  color: #b9c8d2;
  font-size: 15px;
  line-height: 1.55;
}

.save-card {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 16px;
  border: 1px solid rgba(164, 178, 188, 0.18);
  background: linear-gradient(180deg, rgba(81, 90, 98, 0.22), rgba(31, 39, 45, 0.42));
  margin-bottom: 18px;
}

.save-label {
  color: #c0cdd5;
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

#saveStatusTitle {
  color: #f2f6f8;
  font-size: 18px;
}

#saveStatusMeta {
  color: #9fb0bb;
  font-size: 13px;
  line-height: 1.45;
}

.start-actions {
  display: grid;
  gap: 10px;
}

.start-btn {
  width: 100%;
  border: 1px solid rgba(176, 192, 201, 0.42);
  border-radius: 9px;
  padding: 13px 18px;
  background: linear-gradient(180deg, rgba(101, 113, 121, 0.7), rgba(58, 67, 74, 0.86));
  color: #eef4f7;
  font: inherit;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background 180ms ease;
}

.start-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: rgba(214, 223, 228, 0.56);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.28);
}

.start-btn:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.continue-btn {
  background: linear-gradient(180deg, rgba(164, 176, 184, 0.86), rgba(99, 109, 116, 0.96));
  color: #11181d;
}

.sandbox-btn {
  background: linear-gradient(180deg, rgba(109, 156, 190, 0.86), rgba(58, 104, 138, 0.96));
}

.ghost-btn {
  border: 1px solid rgba(172, 182, 188, 0.28);
  border-radius: 12px;
  padding: 11px 15px;
  background: rgba(77, 86, 93, 0.16);
  color: #d7e1e6;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 180ms ease, border-color 180ms ease;
}

.ghost-btn:hover {
  background: rgba(96, 108, 116, 0.24);
  border-color: rgba(197, 207, 213, 0.34);
}

.small-btn {
  padding: 8px 12px;
  font-size: 13px;
}

.danger-btn {
  border-color: rgba(214, 126, 126, 0.3);
  color: #ffd2d2;
}

.options-panel {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid rgba(154, 168, 176, 0.14);
}

.options-head,
.options-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.options-copy {
  margin: 10px 0 14px;
  color: #aebec8;
  font-size: 13px;
  line-height: 1.5;
}

.options-group {
  display: grid;
  gap: 8px;
}

.options-label {
  color: #dfe7ec;
  font-size: 13px;
  font-weight: 600;
}

.menu-speed-toggle {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.menu-speed-btn {
  min-width: 62px;
  border: 1px solid rgba(166, 179, 187, 0.22);
  border-radius: 10px;
  padding: 9px 12px;
  background: rgba(65, 74, 81, 0.22);
  color: #d7e2e8;
  font: inherit;
  cursor: pointer;
}

.menu-speed-btn.active {
  border-color: rgba(212, 221, 226, 0.54);
  background: rgba(133, 145, 153, 0.28);
  box-shadow: inset 0 0 0 1px rgba(226, 233, 236, 0.12);
}

.music-volume-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.music-volume-slider {
  width: 100%;
  accent-color: #9ad1f4;
}

.music-volume-value {
  min-width: 48px;
  text-align: right;
  color: #d7e2e8;
  font-size: 12px;
}

@keyframes menuFlyA {
  from {
    transform: translate3d(0, 0, 0) scale(0.88) rotate(174deg);
  }

  to {
    transform: translate3d(140vw, -16vh, 0) scale(1.05) rotate(174deg);
  }
}

@keyframes menuFlyB {
  from {
    transform: translate3d(0, 0, 0) scale(0.82) rotate(-48deg);
  }

  to {
    transform: translate3d(138vw, -8vh, 0) scale(1) rotate(-48deg);
  }
}

@keyframes menuFlyC {
  from {
    transform: translate3d(0, 0, 0) scale(0.72) rotate(185deg);
  }

  to {
    transform: translate3d(136vw, 12vh, 0) scale(0.95) rotate(185deg);
  }
}

@keyframes menuFlyD {
  from {
    transform: translate3d(0, 0, 0) scale(0.62) rotate(0deg);
  }

  to {
    transform: translate3d(144vw, -4vh, 0) scale(0.76) rotate(0deg);
  }
}

@keyframes menuTrailA {
  from {
    transform: translateX(0) rotate(10deg);
    opacity: 0;
  }

  12%,
  58% {
    opacity: 1;
  }

  to {
    transform: translateX(150vw) rotate(10deg);
    opacity: 0;
  }
}

@keyframes menuTrailB {
  from {
    transform: translateX(0) rotate(-5deg);
    opacity: 0;
  }

  14%,
  52% {
    opacity: 1;
  }

  to {
    transform: translateX(144vw) rotate(-5deg);
    opacity: 0;
  }
}

@keyframes menuTrailC {
  from {
    transform: translateX(0) rotate(6deg);
    opacity: 0;
  }

  20%,
  55% {
    opacity: 1;
  }

  to {
    transform: translateX(146vw) rotate(6deg);
    opacity: 0;
  }
}

@keyframes menuTrailD {
  from {
    transform: translateX(0) rotate(-2deg);
    opacity: 0;
  }

  16%,
  56% {
    opacity: 1;
  }

  to {
    transform: translateX(150vw) rotate(-2deg);
    opacity: 0;
  }
}

@keyframes bootSpin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

#map {
  width: 100%;
  height: 100%;
  background: #8c9293;
}

#map .leaflet-tile-pane {
  filter: none;
}

#map .leaflet-tile {
  filter: none;
}

.map-shell.night-mode #map .leaflet-tile-pane {
  filter: none;
  opacity: 0.78;
}

.map-shell.map-moving-lite .panel {
  box-shadow: none;
  backdrop-filter: none;
}

.map-shell.map-moving-lite .city-ring {
  stroke-opacity: 0.22 !important;
  fill-opacity: 0.012 !important;
}

.map-shell.map-moving-lite .city-hp-marker {
  display: none !important;
}

.map-shell.map-moving-lite .enemy-s300-radius,
.map-shell.map-moving-lite .enemy-s300-hp,
.map-shell.map-moving-lite .launch-site-hp-marker,
.map-shell.map-moving-lite .rf-delivery-line {
  display: none !important;
}

.map-shell.map-moving-lite .city-badge {
  box-shadow: none;
  border-color: rgba(73, 180, 155, 0.28);
  background: rgba(128, 202, 183, 0.08);
}

.map-shell.map-moving-lite .leaflet-marker-icon,
.map-shell.map-moving-lite .leaflet-interactive {
  transition: none !important;
}

.phase-notice {
  position: absolute;
  left: 50%;
  top: 14px;
  transform: translateX(-50%);
  z-index: 1300;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 170, 120, 0.8);
  background: rgba(47, 25, 15, 0.86);
  color: #ffe0c1;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
}

#map .leaflet-control-zoom a {
  background: rgba(8, 18, 26, 0.9);
  border-bottom-color: rgba(80, 109, 142, 0.45);
  color: #c0e4ff;
}

.panel {
  position: absolute;
  z-index: 1000;
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  padding: 10px;
}

.panel h2 {
  margin: 0 0 8px;
  font-size: 14px;
  letter-spacing: 0.05em;
  color: #cde7ff;
  text-transform: uppercase;
}

.panel-drag-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: -2px -2px 8px;
  padding: 2px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.panel-drag-header h2 {
  margin: 0;
}

.panel.dragging .panel-drag-header {
  cursor: grabbing;
}

.panel-mini-btn {
  width: 28px;
  height: 24px;
  border: 1px solid rgba(141, 201, 243, 0.46);
  border-radius: 8px;
  background: rgba(18, 48, 70, 0.78);
  color: #d9efff;
  font: inherit;
  font-size: 18px;
  line-height: 1;
  font-weight: 800;
  cursor: pointer;
}

.panel-mini-btn:hover {
  background: rgba(34, 91, 130, 0.88);
}

.panel-left {
  position: fixed;
  left: 10px;
  top: 66px;
  width: min(320px, calc(100vw - 20px));
  height: min(62vh, 560px);
  max-height: min(62vh, 560px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  pointer-events: auto;
}

.panel-right {
  right: 10px;
  top: 10px;
  width: min(300px, calc(100vw - 20px));
  max-height: min(62vh, 560px);
  overflow: auto;
}

.panel-bottom-left {
  left: 10px;
  bottom: 10px;
  width: min(320px, calc(100vw - 20px));
  max-height: min(36vh, 320px);
  overflow: auto;
}

.panel-events {
  max-height: min(30vh, 230px);
}

.panel-bottom-right {
  right: 10px;
  bottom: 10px;
  width: min(300px, calc(100vw - 20px));
}

.panel-sandbox {
  left: clamp(330px, 58vw, calc(100vw - 320px));
  right: auto;
  top: 92px;
  bottom: auto;
  width: min(300px, calc(100vw - 20px));
  max-height: min(30vh, 250px);
  overflow: auto;
}

.panel-sandbox.collapsed {
  width: min(220px, calc(100vw - 20px));
  max-height: none;
  overflow: hidden;
}

.panel-sandbox.collapsed .sandbox-grid {
  display: none;
}

.panel-sandbox.collapsed .panel-drag-header {
  margin-bottom: 0;
}

.panel-airport {
  left: 50%;
  top: 78px;
  transform: translateX(-50%);
  width: min(360px, calc(100vw - 20px));
  max-height: min(68vh, 560px);
  overflow: auto;
  z-index: 1200;
}

.airport-aircraft-preview {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.airport-mig-image {
  width: 100%;
  height: 122px;
  object-fit: contain;
  border-radius: 8px;
  background: rgba(15, 28, 40, 0.7);
  border: 1px solid rgba(141, 201, 243, 0.42);
}

.airport-mi8-image {
  padding: 6px;
}

.airport-menu-info {
  margin-top: 8px;
}

.airport-menu-actions {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}

.sandbox-grid {
  display: grid;
  gap: 8px;
}

.sandbox-field {
  display: grid;
  gap: 4px;
  color: #cfe3f6;
  font-size: 12px;
}

.sandbox-field select,
.sandbox-field input {
  border: 1px solid rgba(132, 176, 214, 0.42);
  border-radius: 8px;
  background: rgba(12, 24, 34, 0.84);
  color: #e0edf8;
  font: inherit;
  padding: 8px 9px;
}

.sandbox-launch-btn {
  margin-top: 2px;
}

.hidden {
  display: none !important;
}

.app.preboot .topbar,
.app.preboot .panel {
  display: none !important;
}

.telegram-channel-link {
  position: fixed;
  left: 10px;
  bottom: 10px;
  z-index: 1450;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  border-radius: 999px;
  border: 1px solid rgba(126, 194, 245, 0.56);
  background: rgba(19, 43, 65, 0.86);
  color: #d9f0ff;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.34);
}

.telegram-channel-link:hover {
  background: rgba(28, 63, 93, 0.92);
}
.fps-counter {
  position: fixed;
  left: 14px;
  bottom: 58px;
  z-index: 1451;
  min-width: 62px;
  padding: 6px 10px;
  border: 1px solid rgba(126, 194, 245, 0.42);
  border-radius: 999px;
  background: rgba(7, 20, 31, 0.78);
  color: #d8f1ff;
  font-size: 12px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0.08em;
  pointer-events: none;
  user-select: none;
}

.fps-counter.fps-mid {
  border-color: rgba(255, 216, 116, 0.52);
  color: #ffe39a;
}

.fps-counter.fps-low {
  border-color: rgba(255, 118, 112, 0.58);
  color: #ffaaa0;
}

.telegram-icon {
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #29a6e0;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}

.telegram-label {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.balance-row {
  font-size: 18px;
  margin-bottom: 10px;
}

#moneyValue {
  color: #fff4a8;
  font-weight: 700;
}

.shop-card {
  border: 1px solid rgba(126, 176, 224, 0.45);
  border-radius: 10px;
  padding: 8px;
  background: rgba(17, 31, 44, 0.65);
  display: grid;
  gap: 8px;
}

.shop-section {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}

.shop-section-head {
  display: grid;
  gap: 2px;
  width: 100%;
  padding: 8px 10px;
  border-left: 3px solid rgba(122, 186, 235, 0.85);
  border-top: 0;
  border-right: 0;
  border-bottom: 0;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(20, 42, 59, 0.82), rgba(14, 25, 36, 0.3));
  text-align: left;
  cursor: pointer;
  position: relative;
}

.shop-section-head strong {
  color: #e6f3ff;
  font-size: 14px;
  letter-spacing: 0.03em;
}

.shop-section-head::after {
  content: "?";
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #d9ecff;
  font-size: 22px;
  line-height: 1;
}

.shop-section:not(.open) .shop-section-head::after {
  content: "+";
}

.shop-section-kicker {
  color: #86a8c4;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.shop-section-body {
  display: block;
}

.shop-section:not(.open) .shop-section-body {
  display: none;
}

.shop-pvo-image {
  width: 100%;
  height: 118px;
  object-fit: contain;
  border-radius: 8px;
  background: transparent;
}

.shop-bm30-image {
  width: 100%;
  height: 120px;
  object-fit: contain;
  border-radius: 8px;
  background: rgba(27, 45, 61, 0.56);
  border: 1px solid rgba(167, 204, 149, 0.4);
}

.bm30-btn {
  border-color: rgba(193, 230, 150, 0.78);
  background: rgba(53, 88, 42, 0.72);
}

.patriot-btn {
  border-color: rgba(142, 220, 255, 0.82);
  background: rgba(34, 82, 109, 0.78);
}

.reb-btn {
  border-color: rgba(206, 154, 255, 0.86);
  background: rgba(82, 42, 118, 0.78);
}

.aes-btn {
  border-color: rgba(255, 216, 120, 0.86);
  background: rgba(122, 98, 28, 0.78);
}

.patriot-shop-image {
  background: rgba(22, 38, 49, 0.54);
  border: 1px solid rgba(140, 211, 246, 0.34);
}

.reb-shop-image {
  background: rgba(49, 28, 74, 0.58);
  border: 1px solid rgba(192, 132, 255, 0.46);
}

.aes-shop-image {
  background: rgba(58, 58, 58, 0.5);
  border: 1px solid rgba(255, 219, 126, 0.52);
}

.mig-shop-image {
  background: rgba(18, 34, 48, 0.52);
  border: 1px solid rgba(139, 199, 241, 0.36);
}

.shop-meta {
  display: grid;
  gap: 4px;
  font-size: 13px;
  color: #c8dcf2;
}

.shop-meta strong {
  color: #e0f0ff;
}

.action-btn {
  width: 100%;
  border: 1px solid rgba(159, 210, 255, 0.75);
  border-radius: 8px;
  padding: 8px;
  font: inherit;
  color: #dff2ff;
  background: rgba(19, 56, 92, 0.62);
  cursor: pointer;
}

.action-btn:hover {
  background: rgba(27, 74, 120, 0.74);
}

.action-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--muted);
}

.selected-unit-panel {
  margin-top: 10px;
  border: 1px solid rgba(116, 165, 209, 0.5);
  border-radius: 8px;
  padding: 8px;
  background: rgba(14, 29, 43, 0.7);
}

.selected-unit-meta {
  margin-bottom: 8px;
  font-size: 12px;
  color: #d5ebff;
}

.reload-btn {
  border-color: rgba(194, 226, 141, 0.75);
  background: rgba(62, 88, 39, 0.68);
}

.mig-btn {
  border-color: rgba(170, 212, 255, 0.8);
  background: rgba(32, 75, 112, 0.74);
}

#selectedSecondaryBtn {
  margin-top: 6px;
}

.inventory-list {
  display: grid;
  gap: 6px;
}

.inventory-item {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 7px;
  border-radius: 7px;
  border: 1px solid rgba(115, 146, 176, 0.58);
  background: rgba(15, 28, 39, 0.72);
}

.inventory-item.selected {
  border-color: #78c8ff;
  box-shadow: inset 0 0 0 1px rgba(120, 200, 255, 0.4);
}

.inventory-label {
  font-size: 13px;
  color: #d4e8ff;
}

.inventory-deploy {
  border: 1px solid rgba(125, 177, 221, 0.72);
  background: rgba(29, 65, 98, 0.72);
  color: #d7ecff;
  border-radius: 6px;
  font-size: 9px;
  padding: 5px 8px;
  cursor: pointer;
}

.inventory-deploy:hover {
  background: rgba(39, 82, 123, 0.78);
}

.launch-list {
  display: grid;
  gap: 6px;
}

.event-feed {
  display: grid;
  gap: 6px;
}

.event-row {
  border: 1px solid rgba(121, 167, 204, 0.45);
  border-radius: 7px;
  background: rgba(14, 30, 43, 0.72);
  color: #d2e8ff;
  padding: 6px 8px;
  font-size: 12px;
  line-height: 1.32;
}

.event-row.alert {
  border-color: rgba(255, 132, 132, 0.7);
  background: rgba(63, 24, 30, 0.72);
}

.bot-eco-row {
  border: 1px solid rgba(126, 161, 194, 0.46);
  border-radius: 7px;
  background: rgba(21, 36, 49, 0.75);
  padding: 7px;
  margin-bottom: 8px;
  font-size: 12px;
  color: #cce6ff;
}

.launch-row {
  border: 1px solid rgba(140, 87, 87, 0.5);
  border-radius: 7px;
  background: rgba(43, 19, 24, 0.7);
  padding: 6px;
  font-size: 12px;
  display: grid;
  gap: 4px;
}

.launch-row.active {
  animation: launchBlink 900ms infinite;
  border-color: rgba(255, 112, 112, 0.92);
}

.launch-row .name {
  color: #ffd7dc;
}

.launch-row .meta {
  color: #d6afb7;
}

@keyframes launchBlink {
  0% {
    box-shadow: 0 0 0 rgba(255, 90, 102, 0);
  }

  50% {
    box-shadow: 0 0 12px rgba(255, 90, 102, 0.74);
  }

  100% {
    box-shadow: 0 0 0 rgba(255, 90, 102, 0);
  }
}

.info-body {
  font-size: 13px;
  line-height: 1.45;
  color: #d0e6ff;
}

.speed-toggle {
  display: flex;
  gap: 6px;
}

.speed-btn {
  border: 1px solid rgba(108, 162, 206, 0.66);
  border-radius: 6px;
  background: rgba(17, 43, 69, 0.8);
  color: #cae8ff;
  padding: 5px 9px;
  cursor: pointer;
  font: inherit;
}

.speed-btn.active {
  border-color: #7fd1ff;
  box-shadow: 0 0 12px rgba(127, 209, 255, 0.45);
}

.shahed-icon,
.pvo-icon,
.warship-icon {
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  position: relative;
}

.leaflet-div-icon {
  background: transparent;
  border: 0;
}

.shahed-icon,
.warship-icon {
  transform-origin: 50% 50%;
}

.shahed-icon img,
.pvo-icon img,
.warship-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

.bm30-icon svg {
  width: 100%;
  height: 100%;
  fill: rgba(171, 203, 141, 0.95);
  stroke: rgba(79, 105, 63, 0.9);
  stroke-width: 2;
}

.shahed-icon.far-blueized img {
  filter: none;
}

.pvo-icon.far-blueized img {
  filter:
    grayscale(1)
    brightness(0.35)
    sepia(1)
    hue-rotate(165deg)
    saturate(14)
    brightness(1.35)
    drop-shadow(0 0 3px rgba(78, 168, 255, 0.8));
}

.bm30-icon.far-blueized svg {
  filter:
    grayscale(1)
    brightness(0.45)
    sepia(1)
    hue-rotate(160deg)
    saturate(15)
    brightness(1.32);
}

.pvo-icon img {
  filter: none;
}

.shahed-icon img {
  filter: none;
}

.warship-icon {
  display: grid;
  place-items: center;
}

.warship-core {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 40, 40, 0.96);
  box-shadow:
    0 0 0 2px rgba(120, 0, 0, 0.38),
    0 0 12px rgba(255, 62, 62, 0.78);
  animation: warshipBlink 820ms ease-in-out infinite;
}

.pvo-icon.selected img {
  filter: drop-shadow(0 0 8px rgba(115, 206, 255, 0.95)) brightness(1.15);
}

.bm30-icon.selected img {
  filter: drop-shadow(0 0 9px rgba(122, 225, 255, 0.96)) brightness(1.16);
}

.patriot-icon.selected img {
  filter: drop-shadow(0 0 9px rgba(122, 225, 255, 0.96)) brightness(1.16);
}

.reb-icon img {
  filter: drop-shadow(0 0 7px rgba(197, 129, 255, 0.74));
}

.reb-icon.selected img {
  filter: drop-shadow(0 0 12px rgba(216, 170, 255, 0.92)) brightness(1.16);
}

.pvo-icon.destroyed img {
  filter: grayscale(1) brightness(0.6) sepia(0.35) hue-rotate(-18deg) saturate(0.6);
  opacity: 0.7;
}

.molnya-radar-ring {
  animation: molnyaRadarPulse 1800ms ease-in-out infinite;
}

.warship-alert-ring {
  animation: warshipAlertPulse 950ms ease-in-out infinite;
}

.airport-zone {
  opacity: 0.86;
}

.airport-runway-landing-zone {
  opacity: 0.72;
}

.airport-runway {
  filter: none;
}

.airport-runway-center {
  filter: none;
}

.airport-apron {
  filter: none;
}

.airport-parking-slot {
  filter: none;
}

.mig-cone {
  filter: none;
  mix-blend-mode: normal;
}

.mig-radar-beam {
  filter: none;
  mix-blend-mode: normal;
}

.mi8-gun-cone,
.mi8-front-cone {
  filter: none;
  mix-blend-mode: normal;
}

.mig-icon {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
  position: relative;
}


.aircraft-body {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
  transition: transform 120ms linear;
  will-change: transform;
}

.mig-icon.takeoff .aircraft-body {
  transition-duration: 80ms;
}
.mig-icon.selected {
  border-radius: 0;
  box-shadow: none;
  background: transparent;
}

.mig-icon img {
  display: block;
  width: var(--mig-visual-size, 50px);
  height: var(--mig-visual-size, 50px);
  object-fit: contain;
  filter: drop-shadow(0 0 4px rgba(130, 205, 255, 0.5));
}


.aircraft-shadow {
  position: absolute;
  left: 50%;
  top: 64%;
  z-index: 0;
  width: calc(var(--mig-visual-size, 50px) * 1.18);
  height: calc(var(--mig-visual-size, 50px) * 0.36);
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.48);
  filter: blur(var(--aircraft-shadow-blur, 2px));
  opacity: var(--aircraft-shadow-opacity, 0);
  transform: translate(-50%, -50%) scale(var(--aircraft-shadow-scale, 0.96));
  transition: opacity 120ms linear, transform 120ms linear, filter 120ms linear;
  pointer-events: none;
}

.mig-icon.airborne .aircraft-shadow {
  opacity: var(--aircraft-shadow-opacity, 0.74);
  transform: translate(-50%, -50%) scale(var(--aircraft-shadow-scale, 1.78));
}

.mig-icon img {
  position: relative;
  z-index: 2;
}


.mig-icon.shot-down img {
  filter: brightness(0.32) saturate(0.7) drop-shadow(0 0 6px rgba(255, 82, 28, 0.72));
  opacity: calc(1 - var(--aircraft-crash-p, 0) * 0.36);
}

.mig-icon.shot-down::before,
.mig-icon.shot-down::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 56%;
  pointer-events: none;
  transform: translate(-50%, -50%) rotate(calc(var(--aircraft-crash-p, 0) * 38deg));
  z-index: 1;
}

.mig-icon.shot-down::before {
  width: calc(var(--mig-visual-size, 22px) * 0.58);
  height: calc(var(--mig-visual-size, 22px) * 0.58);
  border-radius: 999px;
  background: radial-gradient(circle, rgba(255,245,178,0.95) 0 18%, rgba(255,112,31,0.78) 34%, rgba(156,21,9,0.28) 62%, transparent 72%);
  opacity: calc(0.85 - var(--aircraft-crash-p, 0) * 0.34);
  animation: aircraftFirePulse 380ms ease-in-out infinite alternate;
}

.mig-icon.shot-down::after {
  width: calc(var(--mig-visual-size, 22px) * 0.42);
  height: calc(var(--mig-visual-size, 22px) * 2.8);
  border-radius: 999px;
  background: linear-gradient(to bottom, rgba(28,28,28,0.78), rgba(54,54,54,0.42), rgba(96,96,96,0.14), transparent);
  opacity: calc(0.72 - var(--aircraft-crash-p, 0) * 0.18);
  transform-origin: center 10%;
  transform: translate(-50%, -8%) rotate(180deg) scaleX(calc(1 + var(--aircraft-crash-p, 0) * 0.8));
  filter: blur(1.4px);
}

@keyframes aircraftFirePulse {
  from { transform: translate(-50%, -50%) scale(0.82); }
  to { transform: translate(-50%, -50%) scale(1.12); }
}

.mi8-rotor {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 3;
  width: calc(var(--mig-visual-size, 50px) * 0.9);
  height: calc(var(--mig-visual-size, 50px) * 0.12);
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, rgba(210, 246, 255, 0.42), transparent);
  opacity: 0.28;
  transform-origin: center;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.mi8-icon.airborne .mi8-rotor,
.mi8-icon:not(.airborne) .mi8-rotor {
  animation: mi8RotorSpin 130ms linear infinite;
}

@keyframes mi8RotorSpin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.mi8-icon img {
  filter: drop-shadow(0 0 4px rgba(133, 232, 255, 0.42));
}

.mig-icon.selected img {
  filter:
    drop-shadow(0 0 5px rgba(96, 222, 255, 0.88))
    brightness(1.18)
    saturate(1.16)
    contrast(1.1);
}

.molnya-radar-beam {
  filter: drop-shadow(0 0 8px rgba(120, 238, 255, 0.2));
}

.shahed-icon.reb-jammed img {
  filter:
    hue-rotate(-42deg)
    saturate(1.8)
    brightness(1.05)
    drop-shadow(0 0 9px rgba(255, 64, 64, 0.85));
}

.shahed-icon.falling img {
  filter:
    grayscale(1)
    brightness(0.06)
    contrast(1.8)
    drop-shadow(0 0 4px rgba(0, 0, 0, 1))
    drop-shadow(0 0 8px rgba(0, 0, 0, 0.85));
}

.shahed-icon.falling::after {
  display: none;
}

.shahed-icon.near-region-threat img {
  filter:
    brightness(1.08)
    saturate(1.1)
    drop-shadow(0 0 10px rgba(255, 54, 72, 0.95))
    drop-shadow(0 0 18px rgba(255, 54, 72, 0.62));
}

.shahed-icon.falling.near-region-threat img {
  filter:
    grayscale(1)
    brightness(0.06)
    contrast(1.8)
    drop-shadow(0 0 4px rgba(0, 0, 0, 1))
    drop-shadow(0 0 8px rgba(0, 0, 0, 0.85));
}

.city-ring {
  stroke: rgba(52, 132, 111, 0.86);
  stroke-width: 1.8;
  fill: rgba(145, 219, 199, 0.24);
}

.city-ring.alarm {
  stroke: rgba(255, 83, 96, 0.92);
  fill: rgba(217, 49, 78, 0.22);
  animation: cityAlarm 1300ms ease-in-out infinite;
}

.city-ring.recon {
  stroke: rgba(255, 203, 105, 0.86);
  fill: rgba(255, 190, 92, 0.14);
  animation: cityReconPulse 1800ms ease-in-out infinite;
}

@keyframes cityAlarm {
  0% {
    stroke-width: 2;
  }

  50% {
    stroke-width: 4;
  }

  100% {
    stroke-width: 2;
  }
}

@keyframes cityReconPulse {
  0% {
    stroke-opacity: 0.38;
    fill-opacity: 0.06;
    stroke-width: 1.2;
  }

  50% {
    stroke-opacity: 0.86;
    fill-opacity: 0.18;
    stroke-width: 2.6;
  }

  100% {
    stroke-opacity: 0.38;
    fill-opacity: 0.06;
    stroke-width: 1.2;
  }
}

@keyframes molnyaRadarPulse {
  0% {
    opacity: 0.45;
  }

  50% {
    opacity: 0.9;
  }

  100% {
    opacity: 0.45;
  }
}

@keyframes warshipAlertPulse {
  0% {
    opacity: 0.38;
  }

  50% {
    opacity: 0.95;
  }

  100% {
    opacity: 0.38;
  }
}

@keyframes airportPulse {
  0% { opacity: 0.52; }
  50% { opacity: 0.95; }
  100% { opacity: 0.52; }
}

@keyframes warshipBlink {
  0% {
    opacity: 0.64;
    filter:
      brightness(1.05)
      contrast(1.12)
      saturate(0.92)
      drop-shadow(0 0 4px rgba(255, 86, 86, 0.2));
  }

  50% {
    opacity: 1;
    filter:
      brightness(1.18)
      contrast(1.18)
      saturate(0.98)
      drop-shadow(0 0 10px rgba(255, 86, 86, 0.46));
  }

  100% {
    opacity: 0.64;
    filter:
      brightness(1.05)
      contrast(1.12)
      saturate(0.92)
      drop-shadow(0 0 4px rgba(255, 86, 86, 0.2));
  }
}

.city-hp-marker {
  pointer-events: none;
}

.city-badge {
  width: 40px;
  height: 10px;
  display: grid;
  place-items: center;
  padding: 1px 3px;
  border-radius: 5px;
  border: 1px solid rgba(43, 118, 100, 0.3);
  background: rgba(63, 135, 118, 0.08);
}

.city-badge-bars {
  width: 34px;
  height: 4px;
  border-radius: 1px;
  background: linear-gradient(90deg,
    rgba(48, 86, 76, 0.28) 0 30%,
    transparent 30% 35%,
    rgba(48, 86, 76, 0.28) 35% 65%,
    transparent 65% 70%,
    rgba(48, 86, 76, 0.28) 70% 100%);
}

.city-badge.hp-1 .city-badge-bars {
  background: linear-gradient(90deg,
    rgba(63, 226, 202, 0.55) 0 30%,
    transparent 30% 35%,
    rgba(48, 86, 76, 0.26) 35% 65%,
    transparent 65% 70%,
    rgba(48, 86, 76, 0.26) 70% 100%);
}

.city-badge.hp-2 .city-badge-bars {
  background: linear-gradient(90deg,
    rgba(63, 226, 202, 0.55) 0 30%,
    transparent 30% 35%,
    rgba(63, 226, 202, 0.55) 35% 65%,
    transparent 65% 70%,
    rgba(48, 86, 76, 0.26) 70% 100%);
}

.city-badge.hp-3 .city-badge-bars {
  background: linear-gradient(90deg,
    rgba(63, 226, 202, 0.55) 0 30%,
    transparent 30% 35%,
    rgba(63, 226, 202, 0.55) 35% 65%,
    transparent 65% 70%,
    rgba(63, 226, 202, 0.55) 70% 100%);
}

.city-badge-name {
  font-size: 29px;
  line-height: 0.95;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: rgba(26, 76, 70, 0.9);
  font-weight: 700;
  text-shadow: 0 1px 0 rgba(216, 255, 248, 0.48);
}

.city-badge.destroyed {
  border-color: rgba(196, 88, 106, 0.32);
  background: rgba(166, 82, 98, 0.08);
}

.far-city-hp .city-badge {
  width: 30px;
  height: 6px;
  padding: 1px 2px;
  border-radius: 4px;
  border-color: rgba(52, 132, 111, 0.2);
  background: rgba(128, 202, 183, 0.06);
}

.far-city-hp .city-badge-bars {
  width: 25px;
  height: 3px;
}

.city-hp {
  display: grid;
  gap: 3px;
  width: 48px;
  padding: 4px;
  border-radius: 6px;
  border: 1px solid rgba(122, 187, 223, 0.62);
  background: rgba(9, 20, 28, 0.78);
}

.city-hp span {
  height: 5px;
  border-radius: 999px;
  background: rgba(51, 90, 122, 0.6);
}

.city-hp span.on {
  background: linear-gradient(90deg, #8dff9d, #e8ff72);
}

.city-hp span.off {
  background: rgba(83, 42, 46, 0.85);
}

.city-label {
  background: rgba(8, 18, 26, 0.76);
  border: 1px solid rgba(129, 179, 220, 0.6);
  color: #d6ecff;
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 9px;
}

.tracer-line {
  stroke: rgba(255, 238, 180, 0.95);
  stroke-width: 2.4;
  stroke-dasharray: 4 4;
  animation: tracerFlow 260ms linear infinite;
}

.missile-smoke-trail {
  stroke-dasharray: 14 7;
  animation: smokeFlow 520ms linear infinite;
  filter: blur(0.4px);
}

.bm30-missile {
  width: 32px;
  height: 6px;
  transform-origin: 50% 50%;
  pointer-events: none;
}

.bm30-missile svg {
  width: 100%;
  height: 100%;
  fill: rgba(238, 238, 238, 0.98);
  stroke: rgba(122, 122, 122, 0.92);
  stroke-width: 1.1;
  filter: drop-shadow(0 0 3px rgba(255, 209, 147, 0.82));
}

.patriot-missile {
  width: 24px;
  height: 5px;
}

.patriot-missile svg {
  fill: rgba(196, 236, 255, 0.98);
  stroke: rgba(92, 146, 176, 0.92);
  stroke-width: 1.2;
  filter: drop-shadow(0 0 4px rgba(152, 223, 255, 0.88));
}


.s300-missile {
  width: 14px;
  height: 14px;
  display: grid;
  place-items: center;
  transform: none !important;
}

.s300-missile-core {
  width: 8px;
  height: 6px;
  border-radius: 999px;
  background: #fff7c8;
  box-shadow: 0 0 7px rgba(255, 249, 205, 0.98), 0 0 14px rgba(255, 225, 135, 0.82);
}
.mig-missile {
  width: 28px;
  height: 6px;
}

.mig-missile svg {
  fill: rgba(219, 240, 255, 0.98);
  stroke: rgba(89, 131, 165, 0.95);
  stroke-width: 1.1;
  filter: drop-shadow(0 0 4px rgba(153, 216, 255, 0.86));
}

.combat-text {
  font-family: "Segoe UI", "Trebuchet MS", sans-serif;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.04em;
  animation: missPop 950ms ease-out forwards;
  pointer-events: none;
}

.combat-text.miss {
  color: #ff9090;
  text-shadow: 0 0 4px rgba(255, 80, 80, 0.95), 0 0 10px rgba(255, 80, 80, 0.7);
}

.combat-text.success {
  color: #b7ff9b;
  text-shadow: 0 0 4px rgba(162, 255, 104, 0.95), 0 0 10px rgba(162, 255, 104, 0.7);
}

@keyframes missPop {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-14px);
  }
}

@keyframes tracerFlow {
  to {
    stroke-dashoffset: -8;
  }
}

@keyframes smokeFlow {
  to {
    stroke-dashoffset: -18;
  }
}

.hit-flash {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 215, 111, 0.95);
  box-shadow: 0 0 14px rgba(255, 215, 111, 0.96);
  animation: hitFlash 420ms ease-out forwards;
}

.explosion-burst {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid rgba(255, 208, 116, 0.9);
  background: radial-gradient(circle, rgba(255, 236, 166, 0.86) 0%, rgba(255, 144, 69, 0.64) 42%, rgba(255, 94, 30, 0) 72%);
  box-shadow: 0 0 16px rgba(255, 170, 92, 0.7);
  animation: explosionPop 580ms ease-out forwards;
}

.explosion-burst.miss {
  border-color: rgba(174, 210, 228, 0.86);
  background: radial-gradient(circle, rgba(218, 239, 249, 0.8) 0%, rgba(126, 170, 194, 0.54) 44%, rgba(74, 118, 142, 0) 74%);
  box-shadow: 0 0 12px rgba(122, 178, 206, 0.58);
}

.aim-timer-wrap {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: conic-gradient(rgba(119, 221, 255, 0.94) calc(var(--p) * 1%), rgba(17, 31, 46, 0.22) 0);
  display: grid;
  place-items: center;
  box-shadow: 0 0 12px rgba(108, 201, 255, 0.62);
}

.aim-timer-core {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(120, 207, 255, 0.7);
  background: rgba(8, 18, 27, 0.85);
  color: #dcf0ff;
  font-size: 9px;
  font-weight: 700;
  display: grid;
  place-items: center;
}

@keyframes hitFlash {
  0% {
    opacity: 1;
    transform: scale(0.5);
  }

  100% {
    opacity: 0;
    transform: scale(2.4);
  }
}

@keyframes explosionPop {
  0% {
    opacity: 0.92;
    transform: scale(0.45);
  }
  70% {
    opacity: 0.8;
    transform: scale(1.2);
  }
  100% {
    opacity: 0;
    transform: scale(1.5);
  }
}

@media (max-width: 960px) {
  .topbar {
    height: auto;
    min-height: 56px;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 10px;
  }

  .topbar h1 {
    width: 100%;
    font-size: 17px;
    letter-spacing: 0.02em;
  }

  .topbar-controls {
    width: 100%;
    flex-wrap: wrap;
    gap: 8px;
  }

  .speed-toggle {
    flex-wrap: wrap;
  }

  .topbar-btn,
  .speed-btn {
    padding: 6px 8px;
    font-size: 13px;
  }

  .day-chip {
    padding: 3px 5px;
    font-size: 13px;
  }

  .start-card {
    width: min(92vw, 560px);
    max-height: calc(100vh - 24px);
    padding: 20px;
  }

  .start-card h2 {
    font-size: 32px;
  }

  .drone-c,
  .trail-c {
    display: none;
  }

  .panel-left,
  .panel-right,
  .panel-sandbox,
  .panel-airport,
  .panel-bottom-left,
  .panel-bottom-right {
    width: min(300px, calc(100vw - 16px));
  }

  .panel-left {
    left: 8px;
    top: 118px;
    height: min(44vh, 420px);
    max-height: min(44vh, 420px);
  }

  .panel-right {
    right: 8px;
    top: 118px;
    bottom: auto;
    max-height: min(34vh, 280px);
  }

  .panel-sandbox {
    right: 8px;
    top: calc(118px + min(34vh, 280px) + 8px);
    bottom: auto;
    max-height: min(24vh, 210px);
  }

  .panel-airport {
    top: 118px;
    left: 50%;
    transform: translateX(-50%);
    max-height: min(40vh, 280px);
  }

  .panel-bottom-right {
    right: 8px;
    left: auto;
    bottom: 8px;
  }

  .panel-bottom-left {
    left: 8px;
    bottom: 8px;
  }
}

@media (max-width: 700px) {
  .topbar {
    padding: 8px;
    gap: 6px;
  }

  .topbar h1 {
    font-size: 15px;
  }

  .topbar-controls {
    gap: 6px;
  }

  .speed-btn {
    min-width: 48px;
    padding: 5px 7px;
    font-size: 12px;
  }

  .panel-left,
  .panel-right,
  .panel-sandbox,
  .panel-airport,
  .panel-bottom-left,
  .panel-bottom-right {
    left: 8px;
    right: 8px;
    width: auto;
  }

  .panel-left {
    top: 132px;
    height: min(34vh, 310px);
    max-height: min(34vh, 310px);
  }

  .panel-right {
    top: calc(132px + min(34vh, 310px) + 8px);
    max-height: min(20vh, 160px);
  }

  .panel-sandbox {
    top: calc(132px + min(34vh, 310px) + min(20vh, 160px) + 16px);
    max-height: min(18vh, 150px);
  }

  .panel-airport {
    top: 132px;
    transform: none;
    max-height: min(28vh, 220px);
  }

  .panel-bottom-left {
    bottom: 8px;
    max-height: min(16vh, 120px);
  }

  .panel-bottom-right {
    bottom: calc(min(16vh, 120px) + 16px);
    max-height: min(12vh, 100px);
  }
}

.shop-airport-preview {
  height: 92px;
  border-radius: 12px;
  border: 1px solid rgba(91, 196, 126, 0.5);
  background: linear-gradient(135deg, rgba(19, 62, 38, 0.55), rgba(12, 28, 24, 0.38));
  position: relative;
  overflow: hidden;
}

.shop-airport-preview::before {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  top: 44px;
  height: 9px;
  border-radius: 999px;
  background: rgba(102, 221, 139, 0.66);
  box-shadow: inset 0 0 0 1px rgba(211, 255, 221, 0.35);
}

.shop-airport-preview span {
  position: absolute;
  left: 50%;
  top: 18px;
  width: 34px;
  height: 56px;
  transform: translateX(-50%) rotate(82deg);
  border-radius: 999px;
  background: rgba(156, 236, 171, 0.16);
  border: 1px solid rgba(154, 232, 164, 0.46);
}

.air-target-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.air-target-hp {
  position: absolute;
  left: 50%;
  bottom: -7px;
  width: 22px;
  height: 3px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(45, 15, 18, 0.56);
  border: 1px solid rgba(20, 8, 10, 0.42);
  overflow: hidden;
  opacity: 0.82;
  pointer-events: none;
}

.air-target-hp.type-kalibr {
  bottom: -11px;
  width: 15px;
  height: 2px;
  border-width: 0;
  opacity: 0.9;
  background: rgba(20, 8, 10, 0.5);
}

.air-target-hp.type-iskander {
  bottom: -13px;
  width: 28px;
  height: 3px;
  opacity: 0.9;
}

.air-target-hp.type-molnya1,
.air-target-hp.type-bm35,
.air-target-hp.type-shahed {
  bottom: -8px;
}

.air-target-hp-fill {
  display: block;
  height: 100%;
  width: calc(var(--hp-ratio, 1) * 100%);
  border-radius: inherit;
  background: linear-gradient(90deg, rgba(64, 235, 172, 0.96), rgba(166, 255, 128, 0.92));
  transition: width 180ms ease-out, opacity 160ms ease-out;
}

.air-target-hp.low .air-target-hp-fill {
  background: linear-gradient(90deg, rgba(91, 255, 156, 0.96), rgba(46, 211, 141, 0.9));
}
/* Cleaner shop/menu pass: fewer heavy effects, clearer cards, better mobile reach. */
.start-card {
  width: min(680px, calc(100vw - 34px));
  border-radius: 26px;
  background:
    linear-gradient(135deg, rgba(44, 53, 59, 0.96), rgba(13, 18, 22, 0.98) 54%),
    rgba(14, 19, 23, 0.96);
}

.start-card h2 {
  max-width: 11ch;
  font-size: clamp(34px, 6vw, 58px);
  letter-spacing: 0.01em;
}

.start-actions {
  grid-template-columns: 1fr 1fr;
}

.start-actions .continue-btn,
.start-actions .sandbox-btn,
.start-actions .ghost-btn {
  grid-column: 1 / -1;
}

.start-btn,
.ghost-btn {
  min-height: 48px;
}

.save-card,
.options-panel {
  background: rgba(9, 16, 22, 0.48);
  border: 1px solid rgba(173, 188, 198, 0.18);
  border-radius: 18px;
}

.options-panel {
  padding: 14px;
}

.panel-shop {
  width: min(390px, calc(100vw - 20px));
  height: auto;
  max-height: calc(100dvh - 82px);
  padding: 0;
  border-radius: 18px;
  background:
    linear-gradient(180deg, rgba(12, 21, 30, 0.92), rgba(8, 14, 21, 0.86)),
    rgba(8, 14, 21, 0.88);
  border-color: rgba(128, 188, 230, 0.44);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.28);
}

.panel-shop h2 {
  position: sticky;
  top: 0;
  z-index: 4;
  margin: 0;
  padding: 14px 16px 4px;
  border-radius: 18px 18px 0 0;
  background: linear-gradient(180deg, rgba(13, 24, 34, 0.98), rgba(13, 24, 34, 0.9));
  font-size: 17px;
  letter-spacing: 0.08em;
}

.panel-shop .balance-row {
  position: sticky;
  top: 37px;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 0 0 6px;
  padding: 8px 16px 12px;
  background: linear-gradient(180deg, rgba(13, 24, 34, 0.9), rgba(13, 24, 34, 0.72));
  border-bottom: 1px solid rgba(128, 188, 230, 0.16);
  color: #b9cee0;
}

.panel-shop #moneyValue {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 235, 139, 0.12);
  font-size: 21px;
}

.panel-shop .hint {
  margin: 10px 14px 14px;
  padding: 10px 12px;
  border: 1px solid rgba(128, 188, 230, 0.2);
  border-radius: 14px;
  background: rgba(11, 22, 31, 0.46);
}

.shop-section {
  margin: 10px 12px;
  border: 1px solid rgba(128, 188, 230, 0.16);
  border-radius: 16px;
  background: rgba(7, 16, 25, 0.34);
  overflow: hidden;
}

.shop-section-head {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 54px;
  padding: 10px 42px 10px 12px;
  border: 0;
  border-radius: 0;
  background: linear-gradient(90deg, rgba(23, 54, 75, 0.74), rgba(11, 24, 35, 0.42));
}

.shop-section-head::before {
  content: "";
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  border-radius: 11px;
  background:
    linear-gradient(135deg, rgba(117, 218, 255, 0.95), rgba(57, 142, 179, 0.62)),
    rgba(78, 156, 194, 0.34);
  box-shadow: inset 0 0 0 1px rgba(215, 244, 255, 0.25);
}

.shop-section:nth-of-type(2) .shop-section-head::before {
  background:
    linear-gradient(135deg, rgba(156, 255, 185, 0.95), rgba(51, 145, 96, 0.62)),
    rgba(76, 180, 123, 0.34);
}

.shop-section:nth-of-type(3) .shop-section-head::before {
  background:
    linear-gradient(135deg, rgba(255, 213, 119, 0.95), rgba(184, 105, 49, 0.62)),
    rgba(196, 139, 66, 0.34);
}

.shop-section-head strong {
  font-size: 15px;
}

.shop-section-head::after {
  content: "\2212";
  right: 14px;
  font-size: 22px;
}

.shop-section:not(.open) .shop-section-head::after {
  content: "+";
}

.shop-section-kicker {
  font-size: 10px;
  color: #9bb9d1;
}

.shop-section-body {
  display: grid;
  gap: 10px;
  padding: 10px;
}

.shop-card {
  grid-template-columns: 104px 1fr;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 15px;
  background: rgba(12, 25, 36, 0.72);
  border-color: rgba(128, 188, 230, 0.26);
}

.shop-card > img,
.shop-card > .shop-airport-preview {
  grid-column: 1;
  grid-row: 1 / span 2;
  width: 104px;
  height: 84px;
  margin: 0;
}

.shop-card > .shop-meta {
  grid-column: 2;
}

.shop-card > .action-btn {
  grid-column: 1 / -1;
}

.shop-pvo-image,
.shop-bm30-image {
  padding: 4px;
  background: rgba(5, 12, 18, 0.32);
  border: 1px solid rgba(128, 188, 230, 0.18);
}

.shop-meta {
  gap: 3px;
  font-size: 12px;
}

.shop-meta strong {
  font-size: 14px;
}

.action-btn {
  min-height: 42px;
  border-radius: 12px;
  font-weight: 800;
  background: linear-gradient(180deg, rgba(26, 78, 119, 0.76), rgba(17, 48, 78, 0.78));
}

.action-btn:hover {
  background: linear-gradient(180deg, rgba(42, 102, 147, 0.86), rgba(23, 62, 98, 0.88));
}

@media (max-width: 900px) {
  .panel-shop {
    width: min(360px, calc(100vw - 16px));
    max-height: calc(100dvh - 130px);
  }
}

@media (max-width: 700px) {
  .start-menu {
    padding: 10px 0;
    place-items: start center;
  }

  .start-card {
    width: calc(100vw - 18px);
    padding: 18px;
    border-radius: 22px;
  }

  .start-actions {
    grid-template-columns: 1fr;
  }

  .panel-shop {
    left: 8px;
    right: 8px;
    top: 78px;
    bottom: auto;
    width: auto;
    max-height: calc(100dvh - 92px);
  }

  .shop-card {
    grid-template-columns: 82px 1fr;
  }

  .shop-card > img,
  .shop-card > .shop-airport-preview {
    width: 82px;
    height: 68px;
  }

  .shop-meta {
    font-size: 9px;
  }

  .shop-meta strong {
    font-size: 13px;
  }
}

/* Keep shop accordion behavior after the redesign overrides. */
.panel-shop .shop-section:not(.open) .shop-section-body {
  display: none;
}

.panel-shop .shop-section .shop-section-head::before {
  background:
    linear-gradient(135deg, rgba(117, 218, 255, 0.95), rgba(57, 142, 179, 0.62)),
    rgba(78, 156, 194, 0.34);
}

.panel-shop .shop-section:nth-of-type(3) .shop-section-head::before {
  background:
    linear-gradient(135deg, rgba(156, 255, 185, 0.95), rgba(51, 145, 96, 0.62)),
    rgba(76, 180, 123, 0.34);
}

.panel-shop .shop-section:nth-of-type(4) .shop-section-head::before {
  background:
    linear-gradient(135deg, rgba(255, 213, 119, 0.95), rgba(184, 105, 49, 0.62)),
    rgba(196, 139, 66, 0.34);
}

/* Global tactical UI refresh: unified panels, menu, loading, fields and modals. */
:root {
  --ui-bg: rgba(8, 17, 25, 0.88);
  --ui-bg-strong: rgba(9, 19, 28, 0.94);
  --ui-card: rgba(12, 28, 40, 0.78);
  --ui-card-soft: rgba(14, 31, 44, 0.58);
  --ui-line: rgba(105, 165, 210, 0.34);
  --ui-line-hot: rgba(139, 205, 255, 0.68);
  --ui-text: #d9efff;
  --ui-muted: #9fb7cb;
  --ui-accent: #72cbff;
  --ui-green: #73f0b0;
  --ui-gold: #ffd36d;
}

.topbar {
  height: 68px;
  padding: 10px 16px;
  background: linear-gradient(180deg, rgba(5, 12, 19, 0.98), rgba(4, 10, 16, 0.94));
  border-bottom: 1px solid rgba(117, 190, 240, 0.34);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.22);
}

.topbar h1 {
  color: #c9e8ff;
  font-size: clamp(17px, 2vw, 24px);
  font-weight: 900;
  letter-spacing: 0.07em;
  text-shadow: 0 0 18px rgba(114, 203, 255, 0.18);
}

.topbar-controls {
  gap: 12px;
}

.topbar-btn,
.speed-btn,
.day-chip,
.phase-chip,
.panel-mini-btn,
.start-btn,
.ghost-btn,
.action-btn,
.inventory-deploy {
  border-radius: 12px;
  border: 1px solid rgba(126, 194, 245, 0.58);
  background: linear-gradient(180deg, rgba(27, 64, 94, 0.86), rgba(13, 34, 54, 0.9));
  color: var(--ui-text);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.topbar-btn:hover,
.speed-btn:hover,
.panel-mini-btn:hover,
.start-btn:hover:not(:disabled),
.ghost-btn:hover,
.action-btn:hover:not(:disabled),
.inventory-deploy:hover {
  border-color: rgba(171, 224, 255, 0.9);
  background: linear-gradient(180deg, rgba(38, 84, 122, 0.94), rgba(18, 48, 76, 0.96));
}

.speed-btn.active,
.menu-speed-btn.active {
  color: #07131d;
  background: linear-gradient(180deg, #bce7ff, #70caff);
  border-color: rgba(219, 246, 255, 0.95);
}

.day-chip {
  font-weight: 800;
}

#dayValue,
#moneyValue {
  color: #fff2a2;
  font-weight: 950;
}

.panel,
.support-thanks-card,
.options-panel,
.save-card,
.update-log {
  background:
    linear-gradient(180deg, rgba(15, 29, 41, 0.91), rgba(8, 17, 25, 0.88)),
    rgba(8, 17, 25, 0.88);
  border: 1px solid var(--ui-line);
  border-radius: 18px;
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.26);
  backdrop-filter: blur(3px);
}

.panel h2,
.panel-drag-header h2,
.support-thanks-card h3 {
  color: #d4ecff;
  font-weight: 950;
  letter-spacing: 0.055em;
  text-transform: uppercase;
}

.panel h2::after,
.panel-drag-header h2::after {
  content: "";
  display: block;
  width: 38px;
  height: 2px;
  margin-top: 6px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(114, 203, 255, 0.95), transparent);
}

.panel-right,
.panel-bottom-left,
.panel-bottom-right,
.panel-sandbox,
.panel-airport {
  padding: 14px;
}

.panel-right,
.panel-bottom-left,
.panel-bottom-right,
.panel-sandbox {
  background:
    linear-gradient(180deg, rgba(15, 28, 39, 0.9), rgba(9, 17, 25, 0.86)),
    rgba(9, 17, 25, 0.86);
}

.panel-airport {
  width: min(450px, calc(100vw - 20px));
  border-radius: 18px;
}

.airport-aircraft-preview {
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.airport-mig-image {
  height: 126px;
  padding: 8px;
  border-radius: 12px;
  background: rgba(8, 18, 27, 0.62);
  border: 1px solid rgba(126, 194, 245, 0.32);
}

.airport-menu-actions {
  gap: 10px;
}

.panel-sandbox {
  border-radius: 16px;
}

.sandbox-field {
  gap: 6px;
  color: #bdd4e8;
  font-weight: 700;
}

.sandbox-field select,
.sandbox-field input,
.music-volume-slider {
  min-height: 44px;
  border: 1px solid rgba(126, 194, 245, 0.42);
  border-radius: 12px;
  background: rgba(8, 20, 31, 0.9);
  color: #e8f6ff;
  outline: none;
}

.sandbox-field select:focus,
.sandbox-field input:focus {
  border-color: rgba(153, 219, 255, 0.88);
  box-shadow: 0 0 0 3px rgba(114, 203, 255, 0.12);
}

.inventory-list,
.event-feed,
.info-body,
.selected-unit-panel,
.airport-menu-info {
  border-radius: 14px;
}

.inventory-item,
.selected-unit-panel,
.event-item,
.info-body,
.airport-menu-info {
  background: rgba(8, 20, 31, 0.62);
  border: 1px solid rgba(126, 194, 245, 0.2);
}

.inventory-item {
  padding: 9px;
  border-radius: 12px;
}

.inventory-item.selected {
  border-color: rgba(116, 240, 176, 0.72);
  background: rgba(27, 72, 55, 0.38);
}

.panel-bottom-left .event-feed {
  display: grid;
  gap: 7px;
}

.panel-bottom-left .event-feed > * {
  border-radius: 11px !important;
  background: rgba(10, 25, 37, 0.7) !important;
  border-color: rgba(126, 194, 245, 0.24) !important;
}

.panel-bottom-right {
  border-color: rgba(126, 194, 245, 0.46);
}

.info-body {
  padding: 10px;
  color: #d4e8f8;
}

.start-menu {
  padding: 20px;
  background:
    radial-gradient(circle at 20% 14%, rgba(114, 203, 255, 0.18), transparent 24%),
    radial-gradient(circle at 82% 70%, rgba(116, 240, 176, 0.08), transparent 30%),
    linear-gradient(135deg, rgba(5, 12, 19, 0.98), rgba(10, 20, 29, 0.98) 55%, rgba(3, 8, 13, 1));
}

.start-card {
  width: min(760px, calc(100vw - 34px));
  padding: 30px;
  border: 1px solid rgba(126, 194, 245, 0.36);
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(16, 34, 48, 0.95), rgba(7, 15, 22, 0.96) 58%),
    rgba(7, 15, 22, 0.94);
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.5);
}

.start-badge,
.support-thanks-kicker {
  border-color: rgba(114, 203, 255, 0.36);
  background: rgba(18, 48, 70, 0.56);
  color: #9edcff;
}

.start-card h2 {
  max-width: 12ch;
  color: #e8f6ff;
  font-size: clamp(36px, 6vw, 64px);
  line-height: 0.98;
  text-shadow: 0 0 32px rgba(114, 203, 255, 0.18);
}

.start-card p,
.options-copy,
.support-thanks-card p,
.hint {
  color: #a9bfd1;
}

.start-actions {
  grid-template-columns: 1.25fr 1fr;
  gap: 12px;
}

.start-actions .continue-btn {
  grid-column: 1 / -1;
  min-height: 58px;
  color: #06121b;
  background: linear-gradient(180deg, #d5efff, #7acfff);
}

.start-actions .sandbox-btn,
.start-actions .ghost-btn {
  grid-column: auto;
}

.options-group + .options-group,
.options-actions {
  margin-top: 12px;
}

.boot-splash {
  background:
    radial-gradient(circle at 50% 20%, rgba(114, 203, 255, 0.18), transparent 28%),
    radial-gradient(circle at 30% 78%, rgba(116, 240, 176, 0.08), transparent 28%),
    linear-gradient(135deg, #050c13, #0b1823 54%, #03070b);
}

.boot-splash::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(126, 194, 245, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(126, 194, 245, 0.06) 1px, transparent 1px);
  background-size: 54px 54px;
  animation: bootGridMove 4.8s linear infinite;
  mask-image: radial-gradient(circle at center, rgba(0,0,0,0.85), transparent 72%);
}

.boot-card {
  position: relative;
  min-width: min(430px, calc(100vw - 34px));
  padding: 34px 30px 30px;
  gap: 14px;
  border-radius: 28px;
  border: 1px solid rgba(126, 194, 245, 0.38);
  background:
    linear-gradient(180deg, rgba(14, 31, 44, 0.88), rgba(6, 14, 21, 0.94)),
    rgba(6, 14, 21, 0.9);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55), 0 0 80px rgba(114, 203, 255, 0.12);
  overflow: hidden;
}

.boot-card::before {
  content: "";
  position: absolute;
  inset: -40% -80%;
  background: linear-gradient(115deg, transparent 40%, rgba(158, 220, 255, 0.18), transparent 60%);
  animation: bootShine 2.8s ease-in-out infinite;
}

.boot-logo {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  font-size: clamp(42px, 9vw, 76px);
  font-weight: 950;
  letter-spacing: 0.03em;
  color: #dff4ff;
}

.boot-logo span {
  display: inline-block;
  animation: bootLetter 1.4s ease-in-out infinite;
  text-shadow: 0 0 24px rgba(114, 203, 255, 0.28);
}

.boot-logo span:nth-child(2) {
  animation-delay: 0.14s;
}

.boot-logo span:nth-child(3) {
  animation-delay: 0.28s;
}

.boot-title {
  position: relative;
  z-index: 1;
  color: #9edcff !important;
  font-size: 18px !important;
  letter-spacing: 0.18em !important;
}

.boot-scan {
  position: relative;
  z-index: 1;
  width: min(290px, 70vw);
  height: 5px;
  border-radius: 999px;
  background: rgba(126, 194, 245, 0.12);
  overflow: hidden;
}

.boot-scan::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -45%;
  width: 45%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, #83d8ff, #74f0b0, transparent);
  animation: bootScan 1.25s ease-in-out infinite;
}

.boot-card #bootStatus {
  position: relative;
  z-index: 1;
  color: #aec5d8;
  font-weight: 700;
}

.boot-spinner {
  display: none;
}

@keyframes bootGridMove {
  from { background-position: 0 0, 0 0; }
  to { background-position: 54px 54px, 54px 54px; }
}

@keyframes bootShine {
  0% { transform: translateX(-35%); opacity: 0; }
  35% { opacity: 1; }
  70%, 100% { transform: translateX(35%); opacity: 0; }
}

@keyframes bootLetter {
  0%, 100% { transform: translateY(0); color: #dff4ff; }
  45% { transform: translateY(-5px); color: #8cdaff; }
}

@keyframes bootScan {
  0% { left: -45%; }
  100% { left: 100%; }
}

@media (max-width: 900px) {
  .topbar {
    height: auto;
    min-height: 68px;
    flex-wrap: wrap;
  }

  .panel-right,
  .panel-sandbox,
  .panel-airport,
  .panel-bottom-left,
  .panel-bottom-right {
    border-radius: 16px;
  }
}

@media (max-width: 700px) {
  .topbar {
    align-items: flex-start;
  }

  .topbar-controls {
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .topbar-btn,
  .speed-btn,
  .day-chip {
    min-height: 40px;
    padding: 7px 10px;
  }

  .start-card {
    width: calc(100vw - 18px);
    padding: 20px;
  }

  .start-actions {
    grid-template-columns: 1fr;
  }

  .start-actions .sandbox-btn,
  .start-actions .ghost-btn {
    grid-column: 1 / -1;
  }

  .boot-card {
    min-width: calc(100vw - 28px);
  }
}

/* Unified tactical scrollbars for every scrollable UI block. */
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(127, 184, 215, 0.72) rgba(5, 13, 20, 0.72);
}

::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}

::-webkit-scrollbar-track {
  background:
    linear-gradient(180deg, rgba(5, 13, 20, 0.92), rgba(9, 19, 28, 0.86));
  border-left: 1px solid rgba(126, 194, 245, 0.16);
  border-radius: 999px;
}

::-webkit-scrollbar-thumb {
  min-height: 48px;
  border: 3px solid rgba(5, 13, 20, 0.92);
  border-radius: 999px;
  background:
    linear-gradient(180deg, rgba(187, 232, 255, 0.9), rgba(94, 157, 190, 0.78));
  box-shadow: inset 0 0 0 1px rgba(233, 248, 255, 0.18);
}

::-webkit-scrollbar-thumb:hover {
  background:
    linear-gradient(180deg, rgba(219, 246, 255, 0.96), rgba(122, 203, 244, 0.86));
}

::-webkit-scrollbar-corner {
  background: rgba(5, 13, 20, 0.9);
}

.panel,
.start-card,
.start-menu,
.support-thanks-card,
.options-panel,
.event-feed,
.inventory-list,
.panel-shop,
.panel-sandbox,
.panel-airport,
.panel-bottom-left {
  scrollbar-width: thin;
  scrollbar-color: rgba(127, 184, 215, 0.72) rgba(5, 13, 20, 0.72);
}

.panel::-webkit-scrollbar,
.start-card::-webkit-scrollbar,
.start-menu::-webkit-scrollbar,
.support-thanks-card::-webkit-scrollbar,
.options-panel::-webkit-scrollbar,
.event-feed::-webkit-scrollbar,
.inventory-list::-webkit-scrollbar,
.panel-shop::-webkit-scrollbar,
.panel-sandbox::-webkit-scrollbar,
.panel-airport::-webkit-scrollbar,
.panel-bottom-left::-webkit-scrollbar {
  width: 11px;
  height: 11px;
}

.panel::-webkit-scrollbar-track,
.start-card::-webkit-scrollbar-track,
.start-menu::-webkit-scrollbar-track,
.support-thanks-card::-webkit-scrollbar-track,
.options-panel::-webkit-scrollbar-track,
.event-feed::-webkit-scrollbar-track,
.inventory-list::-webkit-scrollbar-track,
.panel-shop::-webkit-scrollbar-track,
.panel-sandbox::-webkit-scrollbar-track,
.panel-airport::-webkit-scrollbar-track,
.panel-bottom-left::-webkit-scrollbar-track {
  margin: 8px 3px;
  border-radius: 999px;
  background: rgba(4, 12, 19, 0.72);
  border: 1px solid rgba(126, 194, 245, 0.12);
}

.panel::-webkit-scrollbar-thumb,
.start-card::-webkit-scrollbar-thumb,
.start-menu::-webkit-scrollbar-thumb,
.support-thanks-card::-webkit-scrollbar-thumb,
.options-panel::-webkit-scrollbar-thumb,
.event-feed::-webkit-scrollbar-thumb,
.inventory-list::-webkit-scrollbar-thumb,
.panel-shop::-webkit-scrollbar-thumb,
.panel-sandbox::-webkit-scrollbar-thumb,
.panel-airport::-webkit-scrollbar-thumb,
.panel-bottom-left::-webkit-scrollbar-thumb {
  border: 3px solid rgba(4, 12, 19, 0.95);
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(179, 229, 255, 0.86), rgba(87, 151, 184, 0.76));
}
.su24-icon .aircraft-body img {
  width: calc(var(--mig-visual-size) * 1.5);
  height: calc(var(--mig-visual-size) * 1.5);
  object-fit: contain;
  filter: drop-shadow(0 1px 3px rgba(150, 210, 255, 0.5));
}

.airport-su24-image {
  object-fit: contain;
  background: rgba(12, 24, 34, 0.48);
}

.su24-strike-panel {
  display: grid;
  gap: 8px;
  margin: 8px 0 10px;
  padding: 10px;
  border: 1px solid rgba(99, 170, 222, 0.42);
  border-radius: 14px;
  background: rgba(8, 20, 30, 0.68);
}

.su24-strike-panel.hidden {
  display: none !important;
}

.su24-loadout-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.su24-loadout-row span {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 42px;
  border: 1px solid rgba(122, 187, 223, 0.38);
  border-radius: 10px;
  background: rgba(12, 32, 46, 0.72);
  color: #d9efff;
  font-weight: 800;
  font-size: 12px;
}

.su24-loadout-row img {
  width: 32px;
  height: 22px;
  object-fit: contain;
  transform: rotate(90deg);
}

.su24-btn {
  border-color: rgba(133, 198, 255, 0.58);
  background: linear-gradient(180deg, rgba(28, 77, 116, 0.88), rgba(14, 48, 76, 0.9));
}

.stormshadow-missile {
  width: 9px;
  height: 16px;
}

.stormshadow-missile img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 0 5px rgba(154, 218, 255, 0.85));
}

.launch-site-hp-marker {
  pointer-events: none;
  opacity: 0.64;
}

.launch-site-hp {
  width: 88px;
  height: 6px;
  padding: 1px;
  border-radius: 999px;
  border: 1px solid rgba(255, 114, 114, 0.24);
  background: rgba(35, 10, 12, 0.28);
  overflow: hidden;
}

.launch-site-hp-fill {
  height: 100%;
  border-radius: inherit;
  background: rgba(255, 72, 72, 0.7);
}

.launch-site-hp.destroyed {
  border-color: rgba(120, 130, 140, 0.35);
  background: rgba(25, 30, 36, 0.48);
}

.launch-site-hp.destroyed .launch-site-hp-fill {
  background: rgba(90, 96, 104, 0.7);
}
/* Su-24M strike UI polish */
.airport-section {
  display: grid;
  gap: 4px;
  padding: 10px;
  border: 1px solid rgba(122, 187, 223, 0.28);
  border-radius: 12px;
  background: rgba(7, 18, 28, 0.48);
}

.airport-section + .airport-section {
  margin-top: 8px;
}

.airport-section strong {
  color: #d9efff;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}


.su24-icon.selected img {
  filter: drop-shadow(0 0 8px rgba(88, 215, 255, 0.95)) brightness(1.22) saturate(1.14);
}

.su24-missile-card {
  display: grid;
  grid-template-columns: 40px 1fr;
  grid-template-rows: auto auto auto;
  gap: 4px 8px;
  align-items: center;
  padding: 8px;
  border: 1px solid rgba(122, 187, 223, 0.38);
  border-radius: 12px;
  background: rgba(12, 32, 46, 0.72);
}

.su24-missile-card img {
  grid-row: 1 / 4;
  width: 34px;
  height: 34px;
  object-fit: contain;
  transform: rotate(-90deg);
}

.su24-missile-card strong {
  color: #e6f4ff;
  font-size: 12px;
}

.su24-missile-card span {
  color: #a9c4d8;
  font-size: 9px;
  line-height: 1.2;
}

.su24-assign-btn {
  min-height: 30px;
  padding: 5px 8px;
  font-size: 12px;
}

.su24-assign-btn.assigning {
  border-color: rgba(255, 226, 130, 0.86);
  background: linear-gradient(180deg, rgba(128, 96, 28, 0.9), rgba(78, 56, 16, 0.92));
}

.su24-target-hint {
  color: #a9c4d8;
  font-size: 12px;
  line-height: 1.25;
}

.stormshadow-missile img {
  transform: scale(1);
}
.su24-missile-card span {
  display: block;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  font-weight: 600;
  justify-content: flex-start;
}


/* Airport action grouping and aircraft selection readability */
.airport-action-section {
  display: grid;
  gap: 8px;
  padding: 10px;
  border: 1px solid rgba(122, 187, 223, 0.28);
  border-radius: 14px;
  background: rgba(7, 18, 28, 0.42);
}

.airport-action-section > span {
  color: #a9c4d8;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}



/* Su-24 source orientation fix */
.su24-icon .aircraft-body img {
  transform: rotate(var(--aircraft-image-fix, 0deg));
}


.su24-target-line {
  stroke-linecap: round;
  filter: drop-shadow(0 0 4px rgba(255, 40, 40, 0.52));
  animation: su24TargetDash 900ms linear infinite;
}

@keyframes su24TargetDash {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: -17; }
}

.su24-launch-smoke {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--smoke-size, 30px);
  height: var(--smoke-size, 30px);
  border-radius: 50%;
  background:
    radial-gradient(circle, rgba(235, 240, 242, 0.74) 0%, rgba(211, 219, 222, 0.48) 42%, rgba(190, 198, 202, 0.18) 68%, rgba(180, 188, 194, 0) 100%);
  filter: blur(2.6px);
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.28);
  animation: su24SmokeSpread 2.8s ease-out var(--smoke-delay, 0ms) forwards;
  pointer-events: none;
}

@keyframes su24SmokeSpread {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.24); }
  12% { opacity: 0.72; }
  58% { opacity: 0.42; transform: translate(-50%, -50%) scale(1.15); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(2.35); }
}


/* Compact event feed so Recon stays as a small status strip. */
.panel-events {
  left: 414px;
  bottom: 10px;
  width: min(230px, calc(100vw - 850px));
  min-width: 190px;
  max-height: min(15vh, 104px);
  padding: 7px 8px;
}

.panel-events h2 {
  margin-bottom: 4px;
  font-size: 12.5px;
  letter-spacing: 0.035em;
}

.panel-events .event-feed {
  max-height: 58px;
  overflow-y: auto;
  gap: 3px;
}

.panel-events .event-row {
  padding: 3px 6px;
  font-size: 10px;
  line-height: 1.15;
  border-radius: 7px !important;
}

@media (max-width: 1100px) {
  .panel-events {
    left: 414px;
    right: 318px;
    width: auto;
    min-width: 0;
    max-height: min(14vh, 96px);
  }
}

@media (max-width: 900px) {
  .panel-events {
    left: 8px;
    right: auto;
    bottom: 8px;
    width: min(210px, calc(100vw - 16px));
    max-height: min(13vh, 88px);
    padding: 7px;
  }

  .panel-events h2 {
    font-size: 12px;
  }

  .panel-events .event-feed {
    max-height: 46px;
  }
}

.panel-karayel {
  left: 50%;
  top: 18%;
  transform: translateX(-50%);
  width: min(380px, calc(100vw - 24px));
  z-index: 880;
}

.karayel-preview {
  min-height: 92px;
}

.karayel-menu-image {
  width: min(260px, 78vw);
  object-fit: contain;
  background: rgba(10, 24, 34, 0.42);
}

.karayel-launch-marker {
  position: relative;
  width: 44px;
  height: 30px;
  display: grid;
  place-items: center;
  color: #d9fbff;
  filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.22));
}

.karayel-launch-dot {
  width: 32px;
  height: 15px;
  border: 1px solid rgba(94, 238, 255, 0.48);
  border-radius: 999px;
  background: rgba(48, 194, 210, 0.52);
}

.karayel-launch-marker.producing .karayel-launch-dot {
  width: 32px;
  height: 15px;
  border: 1px solid rgba(94, 238, 255, 0.48);
  border-radius: 999px;
  background: rgba(48, 194, 210, 0.52);
}

.karayel-launch-stock {
  position: absolute;
  right: 2px;
  bottom: 1px;
  min-width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(202, 249, 255, 0.45);
  background: rgba(5, 18, 29, 0.72);
  font-size: 9px;
  font-weight: 900;
}

.karayel-launch-label {
  border: 1px solid rgba(86, 211, 228, 0.48);
  border-radius: 9px;
  background: rgba(7, 22, 32, 0.52);
  color: #d8fbff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
  font-weight: 800;
}

.karayel-icon .aircraft-body img {
  width: calc(var(--mig-visual-size) * 1.18);
  height: calc(var(--mig-visual-size) * 1.18);
  object-fit: contain;
  filter: drop-shadow(0 0 5px rgba(120, 235, 255, 0.78));
}

.karayel-icon.selected img {
  filter: drop-shadow(0 0 9px rgba(108, 238, 255, 0.98)) brightness(1.18);
}

@keyframes karayelPulse {
  0%, 100% { transform: scale(1); opacity: 0.88; }
  50% { transform: scale(1.08); opacity: 1; }
}
.enemy-s300-icon {
  position: relative;
  width: 28px !important;
  height: 18px !important;
  max-width: 28px !important;
  max-height: 18px !important;
  display: grid;
  place-items: center;
  pointer-events: auto;
  filter: none;
}

.enemy-s300-icon img {
  width: 28px !important;
  height: 18px !important;
  max-width: 28px !important;
  max-height: 18px !important;
  object-fit: contain;
  filter: none;
  pointer-events: none;
}

.enemy-s300-icon.destroyed img {
  filter: grayscale(1) brightness(0.55);
  opacity: 0.68;
}

.enemy-s300-badge {
  position: absolute;
  right: -6px;
  bottom: -5px;
  min-width: 12px;
  height: 12px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(255, 180, 180, 0.8);
  background: rgba(47, 8, 10, 0.86);
  color: #ffd7d7;
  font-size: 8px;
  font-weight: 900;
}

.enemy-s300-icon.low-ammo .enemy-s300-badge {
  background: rgba(70, 55, 8, 0.9);
  color: #fff3ad;
}

.enemy-s300-radius {
  stroke-dasharray: 5 6;
}

.enemy-s300-hp {
  width: 72px;
  height: 5px;
  padding: 1px;
  border-radius: 999px;
  border: 1px solid rgba(255, 92, 92, 0.52);
  background: rgba(38, 7, 8, 0.6);
  overflow: hidden;
  pointer-events: none;
}

.enemy-s300-hp-fill {
  height: 100%;
  border-radius: inherit;
  background: rgba(255, 54, 54, 0.92);
}

.enemy-s300-hp.destroyed {
  border-color: rgba(120, 125, 132, 0.34);
  background: rgba(25, 28, 34, 0.48);
}

.enemy-s300-hp.destroyed .enemy-s300-hp-fill {
  background: rgba(95, 100, 108, 0.7);
}




.victory-score {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: 1px solid rgba(126, 194, 245, 0.42);
  border-radius: 12px;
  background: rgba(12, 30, 45, 0.74);
  color: #cfe9fb;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.victory-score span:first-child b { color: #7ff7d7; }
.victory-score span:last-child b { color: #ff9b92; }

.panel-factory {
  left: 50%;
  top: 15%;
  transform: translateX(-50%);
  width: min(430px, calc(100vw - 24px));
  z-index: 910;
}

.factory-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin: 10px 0;
}

.factory-card {
  display: grid;
  grid-template-rows: 74px auto auto auto;
  align-items: center;
  justify-items: center;
  gap: 5px;
  min-width: 0;
  padding: 8px;
  border: 1px solid rgba(126, 194, 245, 0.28);
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(13, 31, 46, 0.82), rgba(8, 21, 33, 0.84));
}

.factory-card img {
  width: 100%;
  height: 72px;
  object-fit: contain;
  filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.28));
}

.factory-card strong {
  max-width: 100%;
  color: #e8f5ff;
  font-size: 13px;
  line-height: 1.05;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.factory-card .factory-produce-btn {
  min-height: 0;
  width: 100%;
  padding: 6px 8px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1.05;
}

.factory-stock {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 18px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(112, 245, 207, 0.1);
  color: #bfffee;
  font-size: 11px;
  font-weight: 900;
  text-align: center;
}

.factory-card.is-producing {
  border-color: rgba(125, 205, 255, 0.56);
  box-shadow: inset 0 0 0 1px rgba(125, 205, 255, 0.1);
}

.factory-card.is-delivering .factory-stock {
  background: rgba(255, 211, 118, 0.12);
  color: #ffe3a0;
}

.factory-delivery-section {
  margin: 8px 0 10px;
}

.factory-marker {
  position: relative;
  width: 42px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(127, 245, 201, 0.52);
  border-radius: 12px;
  background: rgba(8, 35, 29, 0.72);
  color: #caffef;
  font-weight: 900;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.24);
}

.factory-marker::before {
  content: "F";
  font-size: 18px;
}

.factory-label {
  border: 1px solid rgba(115, 224, 180, 0.34);
  border-radius: 8px;
  background: rgba(7, 22, 20, 0.68);
  color: #d8fff2;
  font-weight: 800;
}
/* Long top score strip and difficulty selector. */
.victory-score {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 880;
  display: grid;
  grid-template-columns: auto minmax(240px, 1fr) auto;
  align-items: center;
  gap: 10px;
  width: min(1180px, calc(100vw - 300px));
  min-height: 28px;
  padding: 5px 10px;
  border: 1px solid rgba(126, 194, 245, 0.3);
  border-radius: 999px;
  background: rgba(7, 18, 28, 0.62);
  color: #dff3ff;
  font-weight: 900;
  letter-spacing: 0.03em;
  pointer-events: none;
  backdrop-filter: blur(4px);
}

.score-side {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 72px;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
}

.score-ua { color: #9effdf; }
.score-rf { justify-content: flex-end; color: #ffaaa4; }
.score-side b { font-size: 13px; }

.score-track {
  position: relative;
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(195, 220, 235, 0.12);
  box-shadow: inset 0 0 0 1px rgba(185, 220, 245, 0.08);
}

.score-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0%;
  transition: width 260ms ease;
}

.score-fill-ua {
  left: 0;
  background: linear-gradient(90deg, rgba(87, 244, 201, 0.34), rgba(99, 225, 255, 0.78));
}

.score-fill-rf {
  right: 0;
  background: linear-gradient(90deg, rgba(255, 113, 105, 0.78), rgba(255, 82, 88, 0.34));
}

.difficulty-card,
.duration-card {
  display: grid;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(126, 194, 245, 0.22);
  background: rgba(12, 28, 40, 0.52);
  margin: 0 0 14px;
}

.difficulty-toggle,
.duration-toggle {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.difficulty-btn,
.duration-btn {
  min-width: 0;
  border: 1px solid rgba(126, 194, 245, 0.32);
  border-radius: 12px;
  padding: 9px 7px;
  background: rgba(9, 22, 34, 0.72);
  color: #cfe8f8;
  font: inherit;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
  transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;
}

.difficulty-btn b {
  display: block;
  margin-top: 3px;
  color: #fff0a5;
  font-size: 11px;
}

.difficulty-btn.active,
.duration-btn.active {
  border-color: rgba(117, 222, 255, 0.78);
  background: linear-gradient(180deg, rgba(35, 93, 130, 0.88), rgba(13, 43, 66, 0.92));
  box-shadow: 0 0 0 1px rgba(117, 222, 255, 0.16), 0 10px 24px rgba(0, 0, 0, 0.22);
}

.difficulty-btn:hover,
.duration-btn:hover {
  transform: translateY(-1px);
  border-color: rgba(151, 216, 255, 0.7);
}

@media (max-width: 900px) {
  .victory-score {
    top: 6px;
    width: calc(100vw - 24px);
    grid-template-columns: auto minmax(120px, 1fr) auto;
  }

  .score-side {
    min-width: 52px;
    font-size: 10px;
  }

  .difficulty-toggle,
.duration-toggle {
    grid-template-columns: 1fr;
  }
}
.score-time {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(7, 18, 28, 0.72);
  color: #eef8ff;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.04em;
  line-height: 1.2;
  box-shadow: 0 0 0 1px rgba(165, 215, 245, 0.14);
}
/* Compact match score: RF left, score center, UKR right. */
.victory-score {
  top: 10px;
  grid-template-columns: 52px auto 52px;
  justify-content: center;
  width: auto;
  min-width: 238px;
  max-width: calc(100vw - 520px);
  min-height: 32px;
  padding: 4px 8px;
  gap: 8px;
  border-radius: 14px;
  background: rgba(6, 17, 27, 0.74);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
}

.victory-score .score-side {
  justify-content: center;
  min-width: 0;
  padding: 5px 8px;
  border-radius: 10px;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #eaf7ff;
}

.victory-score .score-rf {
  background: rgba(239, 65, 65, 0.22);
  border: 1px solid rgba(255, 91, 91, 0.5);
  color: #ffb3b3;
}

.victory-score .score-ua {
  background: rgba(54, 153, 255, 0.22);
  border: 1px solid rgba(97, 185, 255, 0.55);
  color: #bdeaff;
}

.score-center {
  position: relative;
  display: inline-grid;
  grid-template-columns: auto auto auto;
  align-items: center;
  justify-content: center;
  column-gap: 7px;
  min-width: 84px;
  padding: 2px 10px 9px;
  border-radius: 12px;
  background: rgba(11, 28, 43, 0.82);
  box-shadow: inset 0 0 0 1px rgba(154, 215, 255, 0.14);
  overflow: hidden;
}

.score-center b {
  color: #f4fbff;
  font-size: 14px;
  line-height: 1;
}

.score-divider {
  color: rgba(218, 240, 255, 0.66);
  font-size: 13px;
  line-height: 1;
}

.score-center .score-time {
  position: absolute;
  left: 50%;
  bottom: 1px;
  top: auto;
  transform: translateX(-50%);
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(218, 240, 255, 0.72);
  font-size: 9px;
  line-height: 1;
  box-shadow: none;
}

.score-center .score-fill {
  top: auto;
  bottom: 0;
  height: 2px;
  opacity: 0.85;
}

.score-center .score-fill-rf {
  left: 0;
  right: auto;
  background: rgba(255, 78, 78, 0.86);
}

.score-center .score-fill-ua {
  left: auto;
  right: 0;
  background: rgba(74, 183, 255, 0.9);
}

.prestart-panel {
  display: grid;
  gap: 10px;
  margin: 12px 0 14px;
  padding: 12px;
  border: 1px solid rgba(126, 194, 245, 0.32);
  border-radius: 18px;
  background: rgba(7, 18, 28, 0.68);
  box-shadow: inset 0 0 0 1px rgba(126, 194, 245, 0.06), 0 12px 26px rgba(0, 0, 0, 0.2);
}

.prestart-head {
  display: grid;
  gap: 3px;
  padding: 2px 2px 4px;
}

.prestart-head strong {
  color: #eaf7ff;
  font-size: 16px;
  letter-spacing: 0.02em;
}

.prestart-head span {
  color: #9fb7c7;
  font-size: 12px;
}

.prestart-actions {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  align-items: center;
}

.prestart-actions .ghost-btn {
  min-height: 42px;
  padding: 0 18px;
}

.prestart-panel .difficulty-card,
.prestart-panel .duration-card {
  margin: 0;
}

@media (max-width: 900px) {
  .victory-score {
    top: 6px;
    min-width: 210px;
    max-width: calc(100vw - 18px);
    grid-template-columns: 46px auto 46px;
    gap: 6px;
  }

  .victory-score .score-side {
    padding: 5px 6px;
    font-size: 10px;
  }

  .score-center {
    min-width: 72px;
    padding-inline: 8px;
  }

  .prestart-actions {
    grid-template-columns: 1fr;
  }
}
/* Standalone pre-start flow shown over the tactical map after closing the main menu. */
.prestart-loading {
  position: absolute;
  inset: 0;
  z-index: 1390;
  display: grid;
  place-items: center;
  padding: 20px;
  background: radial-gradient(circle at center, rgba(13, 34, 48, 0.26), rgba(4, 10, 16, 0.22));
  pointer-events: auto;
}

.prestart-loading.hidden {
  display: none !important;
}

.prestart-loading-card {
  width: min(420px, calc(100vw - 32px));
  display: grid;
  gap: 10px;
  padding: 22px;
  border: 1px solid rgba(126, 194, 245, 0.48);
  border-radius: 22px;
  background: rgba(6, 18, 29, 0.9);
  color: #dff4ff;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.34), inset 0 0 0 1px rgba(126, 194, 245, 0.08);
  backdrop-filter: blur(8px);
}

.prestart-loading-card strong {
  font-size: 18px;
  letter-spacing: 0.04em;
}

.prestart-loading-card span {
  color: #a9c1d3;
  font-size: 13px;
}

.prestart-loading-card i {
  display: block;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(126, 194, 245, 0.16);
}

.prestart-loading-card i::before {
  content: "";
  display: block;
  width: 42%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, #78dcff, transparent);
  animation: prestartScan 850ms ease-in-out infinite;
}

.prestart-modal {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 1395;
  width: min(860px, calc(100vw - 28px));
  max-height: calc(100vh - 96px);
  overflow: auto;
  transform: translate(-50%, -50%);
  margin: 0;
  padding: 16px;
  background: rgba(5, 17, 28, 0.92);
  backdrop-filter: blur(10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(126, 194, 245, 0.08);
}

.prestart-modal.hidden {
  display: none !important;
}

@keyframes prestartScan {
  0% { transform: translateX(-120%); }
  100% { transform: translateX(250%); }
}

@media (max-width: 900px) {
  .prestart-modal {
    top: 52%;
    width: calc(100vw - 18px);
    max-height: calc(100vh - 28px);
    padding: 12px;
  }
}
.side-card {
  border: 1px solid rgba(125, 194, 255, 0.26);
  border-radius: 16px;
  padding: 14px 16px;
  background: rgba(5, 19, 29, 0.58);
}

.side-toggle {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 10px;
}

.side-btn {
  border: 1px solid rgba(139, 204, 255, 0.35);
  border-radius: 14px;
  padding: 13px 16px;
  background: rgba(6, 26, 39, 0.78);
  color: #d8efff;
  font-weight: 900;
  cursor: pointer;
}

.side-btn.active {
  background: linear-gradient(180deg, rgba(64, 154, 202, 0.72), rgba(17, 70, 105, 0.92));
  border-color: rgba(188, 232, 255, 0.85);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,0.16), 0 12px 26px rgba(68, 180, 255, 0.18);
}

.panel-rf {
  top: 88px;
  left: 16px;
  width: min(430px, calc(100vw - 32px));
  max-height: calc(100vh - 120px);
  overflow: auto;
  z-index: 640;
}

.rf-mode .panel-shop,
.rf-mode .panel-inventory {
  display: none !important;
}

.rf-command-info {
  display: grid;
  gap: 6px;
  margin-bottom: 12px;
  padding: 12px;
  border: 1px solid rgba(124, 191, 255, 0.24);
  border-radius: 14px;
  background: rgba(3, 15, 23, 0.5);
  color: #cfe8fb;
}

.rf-command-info strong {
  color: #ffe98d;
}

.rf-factory-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.rf-unit-card {
  display: grid;
  gap: 6px;
  justify-items: center;
  min-height: 118px;
  border: 1px solid rgba(112, 184, 246, 0.32);
  border-radius: 15px;
  background: rgba(7, 27, 42, 0.78);
  color: #e5f5ff;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease, background 140ms ease;
}

.rf-unit-card:hover,
.rf-unit-card.is-active {
  transform: translateY(-1px);
  border-color: rgba(150, 218, 255, 0.75);
  background: rgba(18, 68, 103, 0.82);
}

.rf-unit-card:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

.rf-unit-card img {
  width: 78px;
  height: 52px;
  object-fit: contain;
  filter: drop-shadow(0 10px 14px rgba(0,0,0,0.38));
}

.rf-unit-card span {
  color: #ffe98d;
  font-weight: 900;
}

.rf-control-row {
  display: grid;
  gap: 9px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(128, 198, 255, 0.18);
}

.rf-control-row.hidden,
#rfLaunchControls.hidden,
#rfS300Controls.hidden {
  display: none !important;
}

.rf-hint {
  margin-top: 12px;
}

@media (max-width: 760px) {
  .panel-rf {
    top: 78px;
    left: 10px;
    width: calc(100vw - 20px);
  }
  .rf-factory-grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* RF command panel: compact production + route selection. */
.panel-rf {
  width: min(390px, calc(100vw - 32px));
}

.rf-command-info {
  gap: 8px;
  padding: 10px;
  font-size: 13px;
}

.rf-points {
  display: inline-flex;
  width: fit-content;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 226, 112, 0.12);
}

.rf-stock-block {
  display: grid;
  gap: 5px;
}

.rf-stock-block > span {
  color: #9fb9cc;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rf-stock-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.rf-stock-badges b,
.rf-stock-badges em {
  font-style: normal;
}

.rf-stock-badges b {
  padding: 3px 6px;
  border-radius: 999px 0 0 999px;
  background: rgba(80, 154, 205, 0.16);
  color: #dff4ff;
  font-size: 11px;
}

.rf-stock-badges em {
  min-width: 22px;
  padding: 3px 7px;
  margin-left: -5px;
  border-radius: 0 999px 999px 0;
  background: rgba(255, 226, 112, 0.14);
  color: #ffe98d;
  font-size: 11px;
  font-weight: 900;
  text-align: center;
}

.rf-factory-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.rf-unit-card {
  min-height: 90px;
  padding: 8px 6px;
  gap: 4px;
  border-radius: 13px;
}

.rf-unit-card img {
  width: 58px;
  height: 38px;
}

.rf-unit-card strong {
  font-size: 12px;
}

.rf-unit-card span {
  font-size: 13px;
}

.rf-control-row {
  grid-template-columns: 1fr 1fr;
  align-items: end;
}

.rf-control-row .sandbox-field {
  min-width: 0;
}

.rf-control-row .action-btn {
  min-height: 42px;
  padding: 9px 10px;
  font-size: 14px;
}

.rf-hint {
  font-size: 12px;
  line-height: 1.35;
}

.shahed-icon.rf-selected {
  filter: drop-shadow(0 0 7px rgba(255, 70, 70, 0.95)) drop-shadow(0 0 13px rgba(255, 238, 120, 0.55));
}

.shahed-icon.rf-selected::after {
  content: "";
  position: absolute;
  inset: -7px;
  border: 2px solid rgba(255, 70, 70, 0.82);
  border-radius: 999px;
  pointer-events: none;
}

.rf-drone-route-line {
  filter: drop-shadow(0 0 3px rgba(255, 70, 70, 0.36));
}

@media (max-width: 760px) {
  .rf-factory-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .rf-control-row {
    grid-template-columns: 1fr;
  }
}


.panel-close {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(139, 204, 255, 0.36);
  border-radius: 50%;
  background: rgba(7, 24, 36, 0.82);
  color: #dff4ff;
  font-size: 22px;
  font-weight: 900;
  line-height: 1;
  cursor: pointer;
}

.panel-close:hover {
  background: rgba(31, 88, 126, 0.92);
  border-color: rgba(164, 224, 255, 0.78);
}

.rf-map-node {
  display: grid;
  place-items: center;
  width: 86px;
  height: 30px;
  border: 1px solid rgba(255, 86, 86, 0.62);
  border-radius: 999px;
  background: rgba(58, 12, 16, 0.74);
  color: #ffe3e3;
  font-weight: 1000;
  font-size: 12px;
  letter-spacing: 0.04em;
  box-shadow: 0 8px 18px rgba(50, 0, 0, 0.22), inset 0 0 0 1px rgba(255,255,255,0.08);
}

.rf-factory-node::before {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: inherit;
  border: 1px solid rgba(255, 78, 78, 0.26);
}

.rf-ukraine-fog {
  mix-blend-mode: multiply;
}

.ballistic-launch-fx {
  position: relative;
  width: 74px;
  height: 98px;
  transform-origin: 50% 84%;
  pointer-events: none;
}

.ballistic-launch-fx i,
.ballistic-launch-fx b,
.ballistic-launch-fx span {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: block;
  pointer-events: none;
}

.ballistic-launch-fx i {
  bottom: 12px;
  width: 18px;
  height: 22px;
  border-radius: 50% 50% 38% 38%;
  background: radial-gradient(circle at 50% 70%, #fff6bc 0 12%, #ffaf32 24%, #ff4b1f 48%, transparent 72%);
  filter: blur(0.3px) drop-shadow(0 0 8px rgba(255, 116, 32, 0.88));
  animation: ballisticFire 520ms ease-out forwards;
}

.ballistic-launch-fx b {
  bottom: 24px;
  width: 24px;
  height: 64px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 80%, rgba(45,45,42,0.94), rgba(24,23,22,0.72) 42%, rgba(0,0,0,0) 72%);
  filter: blur(4px);
  animation: ballisticSmokeRise 1900ms ease-out forwards;
}

.ballistic-launch-fx span {
  bottom: 16px;
  width: 54px;
  height: 34px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(18,16,14,0.74), rgba(0,0,0,0) 72%);
  filter: blur(5px);
  animation: ballisticGroundSmoke 1700ms ease-out forwards;
}

@keyframes ballisticFire {
  0% { opacity: 0; transform: translateX(-50%) scale(0.5); }
  18% { opacity: 1; transform: translateX(-50%) scale(1.15); }
  100% { opacity: 0; transform: translateX(-50%) translateY(-28px) scale(0.55); }
}

@keyframes ballisticSmokeRise {
  0% { opacity: 0; transform: translateX(-50%) translateY(10px) scale(0.55); }
  18% { opacity: 0.95; }
  100% { opacity: 0; transform: translateX(-50%) translateY(-34px) scale(2.1); }
}

@keyframes ballisticGroundSmoke {
  0% { opacity: 0; transform: translateX(-50%) scale(0.35); }
  20% { opacity: 0.82; }
  100% { opacity: 0; transform: translateX(-50%) scale(2.35); }
}


.rf-deliver-btn {
  grid-column: 1 / -1;
}

.rf-logistics-car {
  position: relative;
  display: block;
  width: 58px;
  height: 42px;
  min-width: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: #fff0a0;
  font-size: 10px;
  font-weight: 900;
  box-shadow: none;
  pointer-events: none;
}

.rf-logistics-truck {
  width: 58px;
  height: 42px;
  object-fit: contain;
  transform: rotate(var(--rf-car-rot));
  transform-origin: 50% 50%;
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.46));
  pointer-events: none;
}

.rf-logistics-car i {
  display: none;
}

.rf-logistics-car b {
  position: absolute;
  right: -3px;
  bottom: -2px;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: rgba(10, 16, 20, 0.82);
  border: 1px solid rgba(255, 238, 145, 0.62);
  color: #fff0a0;
  font-style: normal;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.35);
}

.rf-logistics-car span {
  display: none;
}
.rf-logistics-route {
  filter: drop-shadow(0 0 3px rgba(255, 72, 72, 0.32));
}


.panel-rf-shop {
  display: none;
  top: 88px;
  left: 16px;
  width: min(390px, calc(100vw - 32px));
  max-height: calc(100vh - 120px);
  overflow: auto;
  z-index: 638;
}

.rf-mode .panel-rf-shop:not(.hidden) {
  display: block;
}

.panel-rf-launch {
  left: auto;
  right: 16px;
  width: min(360px, calc(100vw - 32px));
  z-index: 645;
}

.rf-s300-shop-image {
  height: 104px;
  background: rgba(45, 20, 22, 0.36);
  border-color: rgba(255, 128, 128, 0.36);
}

.rf-mode .enemy-s300-radius {
  display: none !important;
}

.rf-mode .enemy-s300-icon {
  filter: none !important;
}


.rf-mode #rfCommandPanel {
  left: 430px;
}

@media (max-width: 980px) {
  .rf-mode #rfCommandPanel {
    left: 10px;
    top: 182px;
  }
  .panel-rf-launch {
    right: 10px;
  }
}

.enemy-s300-radius { display: none !important; }





/* Compact factory UI: inventory-style production batches. */
.panel-factory {
  top: 10%;
  width: min(720px, calc(100vw - 26px));
  max-height: min(76vh, 720px);
  overflow: auto;
  background: linear-gradient(180deg, rgba(8, 18, 27, 0.94), rgba(5, 13, 20, 0.92));
}

.panel-factory .factory-summary {
  display: grid;
  gap: 4px;
  padding: 10px 12px;
  background: rgba(5, 16, 24, 0.58);
}

.factory-grid {
  grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 10px;
  margin: 12px 0;
}

.factory-card {
  grid-template-rows: 62px auto auto auto;
  justify-items: stretch;
  gap: 7px;
  padding: 10px;
  border-radius: 15px;
  background: radial-gradient(circle at 50% 0%, rgba(67, 134, 174, 0.15), transparent 62%), rgba(5, 18, 28, 0.84);
}

.factory-card img {
  height: 58px;
}

.factory-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.factory-card-meta strong {
  text-align: left;
}

.factory-price {
  flex: 0 0 auto;
  padding: 3px 7px;
  border-radius: 999px;
  background: rgba(255, 226, 112, 0.13);
  color: #ffe98d;
  font-size: 11px;
  font-weight: 900;
}

.factory-actions,
.rf-produce-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.factory-card .factory-produce-btn,
.rf-produce-btn {
  min-height: 32px;
  padding: 6px 8px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1;
}

.factory-stock {
  justify-self: start;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.factory-delivery-section {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;
  align-items: end;
  padding: 12px;
}

.factory-delivery-section > strong,
.factory-delivery-section > button {
  grid-column: 1 / -1;
}

.rf-factory-grid {
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 9px;
}

.rf-unit-card {
  min-height: 0;
  padding: 9px;
  cursor: default;
  background: radial-gradient(circle at 50% 0%, rgba(139, 36, 40, 0.13), transparent 64%), rgba(7, 22, 33, 0.82);
}

.rf-unit-card img {
  height: 44px;
}

.rf-unit-card.is-locked {
  opacity: 0.58;
}

.rf-produce-btn:disabled,
.factory-produce-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

@media (max-width: 700px) {
  .panel-factory {
    top: 76px;
    width: calc(100vw - 20px);
  }

  .factory-grid,
  .rf-factory-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .factory-delivery-section {
    grid-template-columns: 1fr;
  }
}


/* Factory cards are direct production buttons now. */
.factory-card,
.rf-unit-card {
  font: inherit;
  text-align: inherit;
}

.factory-card.factory-produce-btn {
  border: 1px solid rgba(126, 194, 245, 0.28);
  color: #e8f5ff;
  cursor: pointer;
}

.factory-card.factory-produce-btn:hover,
.factory-card.factory-produce-btn:focus-visible {
  transform: translateY(-1px);
  border-color: rgba(146, 218, 255, 0.68);
  background: radial-gradient(circle at 50% 0%, rgba(80, 174, 225, 0.22), transparent 62%), rgba(7, 27, 42, 0.9);
}

.panel-rf.rf-panel-factory {
  width: min(500px, calc(100vw - 24px));
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(7, 18, 28, 0.97), rgba(3, 10, 16, 0.95));
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.38);
}

.panel-rf.rf-panel-factory .rf-command-info {
  gap: 9px;
  padding: 12px;
  border-radius: 14px;
  background: rgba(2, 12, 19, 0.72);
}

.panel-rf.rf-panel-factory .rf-factory-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.panel-rf.rf-panel-factory .rf-unit-card {
  grid-template-rows: 58px auto auto minmax(15px, auto);
  align-items: center;
  justify-items: center;
  min-height: 142px;
  padding: 10px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(15, 59, 88, 0.78), rgba(5, 18, 28, 0.86));
  border-color: rgba(115, 190, 248, 0.34);
}

.panel-rf.rf-panel-factory .rf-unit-card:hover,
.panel-rf.rf-panel-factory .rf-unit-card:focus-visible {
  transform: translateY(-1px);
  border-color: rgba(142, 218, 255, 0.78);
  background: linear-gradient(180deg, rgba(22, 79, 117, 0.9), rgba(7, 27, 42, 0.92));
}

.panel-rf.rf-panel-factory .rf-unit-card.is-producing {
  border-color: rgba(255, 226, 112, 0.55);
  box-shadow: inset 0 0 0 1px rgba(255, 226, 112, 0.1);
}

.panel-rf.rf-panel-factory .rf-unit-card img {
  width: 88px;
  height: 54px;
  object-fit: contain;
}

.panel-rf.rf-panel-factory .rf-unit-card small {
  min-height: 15px;
  color: #9fd8ff;
  font-size: 10px;
  font-weight: 900;
  text-align: center;
}

@media (max-width: 560px) {
  .panel-rf.rf-panel-factory .rf-factory-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .panel-rf.rf-panel-factory .rf-unit-card {
    min-height: 126px;
  }
}


/* Screenshot-style factory bar shared by Ukraine and RF factories. */
#factoryPanel.panel-factory,
#rfCommandPanel.panel-rf.rf-panel-factory {
  position: absolute;
  inset: 0 auto auto 0;
  transform: none !important;
  width: 100vw !important;
  height: 225px;
  max-height: 225px;
  min-height: 225px;
  padding: 8px 14px 10px;
  border: 0;
  border-radius: 0;
  background: linear-gradient(90deg, rgba(12, 14, 22, 0.95), rgba(12, 14, 22, 0.9) 42%, rgba(12, 14, 22, 0.78));
  box-shadow: none;
  backdrop-filter: blur(2px);
  color: rgba(235, 241, 250, 0.9);
  display: grid;
  grid-template-columns: minmax(420px, 620px) 1fr;
  grid-template-rows: 28px 94px 78px;
  column-gap: 18px;
  row-gap: 2px;
  overflow: hidden;
  z-index: 1250;
}

#factoryPanel.panel-factory.hidden,
#rfCommandPanel.panel-rf.rf-panel-factory.hidden {
  display: none !important;
}

.rf-mode #rfCommandPanel.panel-rf.rf-panel-factory,
#rfCommandPanel.panel-rf.rf-panel-factory {
  left: 0 !important;
  top: 0 !important;
  right: auto !important;
}

#factoryPanel.panel-factory h2,
#rfCommandPanel.panel-rf.rf-panel-factory h2 {
  grid-column: 1 / -1;
  grid-row: 1;
  margin: 0;
  padding: 0;
  color: rgba(238, 243, 252, 0.9);
  font-size: 18px;
  line-height: 1.25;
  letter-spacing: 0.01em;
  text-transform: none;
}

#factoryPanel.panel-factory h2::after,
#rfCommandPanel.panel-rf.rf-panel-factory h2::after {
  display: none;
}

#factoryPanel .airport-menu-info,
#rfCommandPanel .rf-command-info {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: start;
  justify-self: start;
  width: min(520px, 100%);
  margin: 4px 0 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: rgba(210, 220, 233, 0.45);
  font-size: 11px;
  line-height: 1.2;
}

#factoryPanel .factory-summary {
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
}

#factoryPanel .factory-summary strong,
#factoryPanel .factory-summary span,
#rfCommandPanel .rf-points,
#rfCommandPanel .rf-stock-block > span {
  display: none !important;
}

#rfCommandPanel .rf-stock-block {
  display: inline-block;
  margin: 0 10px 5px 0;
}

#rfCommandPanel .rf-stock-badges {
  gap: 3px;
  opacity: 0.62;
}

#rfCommandPanel .rf-stock-badges b,
#rfCommandPanel .rf-stock-badges em {
  padding: 2px 5px;
  font-size: 10px;
  background: rgba(22, 35, 48, 0.55);
}

#factoryPanel .factory-grid,
#rfCommandPanel .rf-factory-grid,
#rfCommandPanel.panel-rf.rf-panel-factory .rf-factory-grid {
  grid-column: 1;
  grid-row: 2;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
  margin: 0;
  padding: 2px 0 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

#factoryPanel .factory-card,
#rfCommandPanel .rf-unit-card,
#rfCommandPanel.panel-rf.rf-panel-factory .rf-unit-card {
  flex: 0 0 76px;
  display: grid;
  grid-template-rows: 45px auto auto auto;
  place-items: center;
  gap: 2px;
  min-width: 76px;
  min-height: 90px;
  height: 90px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  box-shadow: none;
  color: rgba(239, 244, 250, 0.86);
  text-align: center;
  cursor: pointer;
  transition: opacity 120ms ease, transform 120ms ease, border-color 120ms ease;
}

#factoryPanel .factory-card:hover,
#factoryPanel .factory-card:focus-visible,
#factoryPanel .factory-card.is-active,
#rfCommandPanel .rf-unit-card:hover,
#rfCommandPanel .rf-unit-card:focus-visible,
#rfCommandPanel .rf-unit-card.is-active {
  transform: translateY(-1px);
  border-color: rgba(120, 150, 190, 0.34);
  background: rgba(255, 255, 255, 0.025);
}

#factoryPanel .factory-card.is-producing,
#rfCommandPanel .rf-unit-card.is-producing {
  border-color: rgba(255, 226, 112, 0.38);
}

#factoryPanel .factory-card img,
#rfCommandPanel .rf-unit-card img,
#rfCommandPanel.panel-rf.rf-panel-factory .rf-unit-card img {
  width: 64px;
  height: 43px;
  object-fit: contain;
  filter: grayscale(0.2) brightness(0.82) drop-shadow(0 6px 8px rgba(0,0,0,0.38));
}

#factoryPanel .factory-card-meta {
  display: grid;
  place-items: center;
  gap: 0;
}

#factoryPanel .factory-card strong,
#rfCommandPanel .rf-unit-card strong {
  max-width: 74px;
  color: rgba(244, 247, 252, 0.9);
  font-size: 11px;
  line-height: 1.05;
  font-weight: 800;
  white-space: normal;
  text-align: center;
}

#factoryPanel .factory-price,
#rfCommandPanel .rf-unit-card > span {
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: #e8ce5c;
  font-size: 10px;
  font-weight: 900;
}

#factoryPanel .factory-stock,
#rfCommandPanel .rf-unit-card small {
  max-width: 76px;
  min-height: 13px;
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(141, 160, 184, 0.72);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.05;
  white-space: normal;
}

#factoryPanel .factory-delivery-section,
#rfCommandPanel #rfDeliveryControls {
  grid-column: 1 / -1;
  grid-row: 3;
  align-self: end;
  display: grid;
  grid-template-columns: 230px 230px 90px 172px;
  gap: 10px;
  align-items: end;
  width: min(740px, calc(100vw - 28px));
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
}


#rfCommandPanel #rfDeliveryControls::before {
  content: "\0414\043e\0441\0442\0430\0432\043a\0430";
  grid-column: 1 / -1;
  margin: 0 0 -2px;
  color: rgba(235, 241, 250, 0.86);
  font-size: 16px;
  line-height: 1;
  font-weight: 900;
}

#factoryPanel .factory-delivery-section > strong {
  grid-column: 1 / -1;
  margin: 0 0 -2px;
  color: rgba(235, 241, 250, 0.86);
  font-size: 16px;
  line-height: 1;
}

#factoryPanel .factory-delivery-section > button,
#rfCommandPanel #rfDeliveryControls > button {
  grid-column: auto;
}

#factoryPanel .sandbox-field,
#rfCommandPanel .sandbox-field {
  gap: 5px;
  color: rgba(200, 210, 225, 0.55);
  font-size: 0;
  letter-spacing: 0;
  text-transform: none;
}

#factoryPanel .sandbox-field::first-line,
#rfCommandPanel .sandbox-field::first-line {
  font-size: 0;
}

#factoryPanel select,
#factoryPanel input,
#rfCommandPanel select,
#rfCommandPanel input {
  min-height: 30px;
  height: 30px;
  border-radius: 0;
  border: 1px solid rgba(100, 113, 132, 0.58);
  background: rgba(13, 16, 23, 0.58);
  color: rgba(238, 242, 248, 0.82);
  font-size: 14px;
  font-weight: 700;
  box-shadow: none;
}

#factoryPanel .action-btn,
#rfCommandPanel .action-btn {
  min-height: 31px;
  height: 31px;
  padding: 4px 10px;
  border-radius: 0;
  border: 1px solid rgba(100, 113, 132, 0.55);
  background: rgba(18, 22, 31, 0.58);
  color: rgba(235, 240, 248, 0.66);
  font-size: 13px;
  font-weight: 800;
  box-shadow: none;
}

#factoryPanel .action-btn:not(:disabled):hover,
#rfCommandPanel .action-btn:not(:disabled):hover {
  background: rgba(45, 54, 70, 0.72);
  color: rgba(255,255,255,0.86);
}

#factoryCloseBtn,
#rfPanelCloseBtn.panel-close {
  position: absolute;
  top: 12px;
  right: 18px;
  width: 34px;
  height: 34px;
  min-height: 34px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(130, 170, 205, 0.42);
  background: rgba(8, 18, 28, 0.55);
  color: transparent;
  overflow: hidden;
}

#factoryCloseBtn::before,
#rfPanelCloseBtn.panel-close::before {
  content: "?";
  color: rgba(230, 238, 248, 0.9);
  font-size: 28px;
  line-height: 30px;
  font-weight: 300;
}

@media (max-width: 780px) {
  #factoryPanel.panel-factory,
  #rfCommandPanel.panel-rf.rf-panel-factory {
    height: 280px;
    max-height: 280px;
    min-height: 280px;
    grid-template-columns: 1fr;
    grid-template-rows: 28px 92px 45px 104px;
  }

  #factoryPanel .airport-menu-info,
  #rfCommandPanel .rf-command-info {
    grid-column: 1;
    grid-row: 3;
    width: 100%;
    overflow: hidden;
  }

  #factoryPanel .factory-delivery-section,
  #rfCommandPanel #rfDeliveryControls {
    grid-column: 1;
    grid-row: 4;
    grid-template-columns: 1fr 1fr;
    width: calc(100vw - 28px);
  }
}
/* Sharper aircraft rendering: keep high-res PNGs crisp when Leaflet rotates/scales them. */
.mig-icon,
.aircraft-body,
.aircraft-body img,
.airport-mig-image,
.mig-shop-image,
.factory-card img,
.su24-loadout-row img,
.su24-missile-card img,
.karayel-menu-image {
  image-rendering: auto;
  -webkit-font-smoothing: antialiased;
  backface-visibility: hidden;
  transform-style: preserve-3d;
}

.aircraft-body {
  transform: translateZ(0);
  filter: saturate(1.08) contrast(1.08);
}

.mig-icon img {
  image-rendering: auto;
  transform: translateZ(0) rotate(var(--aircraft-image-fix, 0deg));
  filter:
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.32))
    drop-shadow(0 0 3px rgba(130, 205, 255, 0.42))
    saturate(1.08)
    contrast(1.1)
    brightness(1.03);
}

.mi8-icon img {
  filter:
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.34))
    drop-shadow(0 0 3px rgba(130, 230, 255, 0.38))
    saturate(1.1)
    contrast(1.12)
    brightness(1.04);
}

.su24-icon .aircraft-body img {
  width: calc(var(--mig-visual-size) * 1.36);
  height: calc(var(--mig-visual-size) * 1.36);
  filter:
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))
    drop-shadow(0 0 3px rgba(150, 210, 255, 0.42))
    saturate(1.08)
    contrast(1.12)
    brightness(1.04);
}

.karayel-icon .aircraft-body img {
  width: calc(var(--mig-visual-size) * 1.08);
  height: calc(var(--mig-visual-size) * 1.08);
  filter:
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3))
    drop-shadow(0 0 3px rgba(120, 235, 255, 0.48))
    saturate(1.06)
    contrast(1.1)
    brightness(1.03);
}

.airport-mig-image,
.mig-shop-image,
.factory-card img,
.karayel-menu-image {
  filter: saturate(1.08) contrast(1.08) brightness(1.03);
}
/* Larger readable update modal for big tactical patch notes. */
.support-thanks-card {
  width: min(760px, calc(100vw - 28px));
  max-height: min(86vh, 820px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.support-thanks-card .update-log {
  max-height: min(46vh, 390px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 14px;
}

.support-thanks-card .update-log::-webkit-scrollbar {
  width: 10px;
}

.support-thanks-card .update-log::-webkit-scrollbar-track {
  background: rgba(4, 12, 19, 0.86);
  border-radius: 999px;
}

.support-thanks-card .update-log::-webkit-scrollbar-thumb {
  border: 2px solid rgba(4, 12, 19, 0.92);
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(179, 229, 255, 0.86), rgba(87, 151, 184, 0.76));
}

.support-thanks-card p {
  flex: 0 0 auto;
}

/* Online 1v1 lobby */
.online-btn {
  background: linear-gradient(180deg, rgba(88, 205, 185, 0.82), rgba(37, 112, 128, 0.94));
}

.online-panel {
  position: fixed;
  inset: 0;
  z-index: 2400;
  display: grid;
  place-items: center;
  padding: 22px;
  background: radial-gradient(circle at 50% 15%, rgba(83, 210, 255, 0.16), transparent 34%), rgba(2, 10, 16, 0.72);
  backdrop-filter: blur(9px);
}

.online-panel.hidden {
  display: none;
}

.online-layout {
  width: min(1040px, 96vw);
  display: grid;
  grid-template-columns: minmax(0, 650px) minmax(260px, 320px);
  gap: 16px;
  align-items: stretch;
}

.online-card {
  width: 100%;
  border: 1px solid rgba(117, 205, 255, 0.38);
  border-radius: 24px;
  padding: 22px;
  background: linear-gradient(145deg, rgba(10, 28, 40, 0.96), rgba(5, 17, 25, 0.96));
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  color: #d8ebf7;
}

.online-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.online-head h3 {
  margin: 4px 0 0;
  color: #dff4ff;
  font-size: 24px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.online-copy {
  margin: 14px 0 18px;
  color: #a8bfcc;
  line-height: 1.5;
}

.online-field {
  display: grid;
  gap: 7px;
  margin-bottom: 12px;
  color: #c4d9e6;
  font-weight: 700;
}

.online-field input,
.online-join-row input {
  width: 100%;
  border: 1px solid rgba(117, 205, 255, 0.35);
  border-radius: 13px;
  padding: 12px 14px;
  background: rgba(2, 14, 22, 0.76);
  color: #eaf8ff;
  font: inherit;
  outline: none;
}

.online-field input:focus,
.online-join-row input:focus {
  border-color: rgba(142, 225, 255, 0.82);
  box-shadow: 0 0 0 3px rgba(83, 190, 255, 0.12);
}

.online-row {
  margin-top: 10px;
}

.online-join-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: center;
}

.online-settings-box {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 14px 0 12px;
  padding: 12px;
  border: 1px solid rgba(117, 205, 255, 0.24);
  border-radius: 16px;
  background: rgba(2, 14, 22, 0.52);
}

.online-settings-box label {
  display: grid;
  gap: 6px;
  min-width: 0;
  color: #bdd5e4;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.online-settings-box select {
  min-width: 0;
  width: 100%;
  border: 1px solid rgba(117, 205, 255, 0.34);
  border-radius: 12px;
  padding: 10px 11px;
  background: rgba(2, 14, 22, 0.8);
  color: #eaf8ff;
  font: inherit;
  font-weight: 800;
  outline: none;
}

.online-settings-box select:disabled {
  opacity: 0.62;
  cursor: not-allowed;
}

.online-settings-box small {
  grid-column: 1 / -1;
  color: #86a6b8;
  font-size: 12px;
  line-height: 1.35;
}

.online-room-box {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 12px;
  align-items: center;
  margin: 16px 0;
  padding: 14px;
  border: 1px solid rgba(117, 205, 255, 0.26);
  border-radius: 16px;
  background: rgba(2, 14, 22, 0.58);
}

.online-room-box span {
  color: #9eb5c2;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.online-room-box strong {
  justify-self: end;
  color: #ffe97a;
  font-size: clamp(34px, 7vw, 54px);
  letter-spacing: 0.16em;
  line-height: 1;
  text-shadow: 0 0 22px rgba(255, 233, 122, 0.32);
}

.online-room-box small {
  grid-column: 1 / -1;
  color: #a8bfcc;
}

.online-copy-btn {
  grid-column: 1 / -1;
  width: 100%;
  margin-top: 10px;
  padding: 11px 14px;
}

.online-room-box small[data-tone="ready"],
.online-room-box small[data-tone="ok"] {
  color: #98ffd8;
}

.online-room-box small[data-tone="error"] {
  color: #ffb1a9;
}

.online-start-btn {
  background: linear-gradient(180deg, rgba(117, 205, 255, 0.92), rgba(33, 91, 134, 0.96));
}

.online-lobbies {
  border: 1px solid rgba(117, 205, 255, 0.34);
  border-radius: 24px;
  padding: 18px;
  background: linear-gradient(145deg, rgba(8, 24, 35, 0.95), rgba(4, 14, 22, 0.95));
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.36), inset 0 0 0 1px rgba(255, 255, 255, 0.035);
  color: #d8ebf7;
}

.online-lobbies-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.online-lobbies-head strong {
  display: block;
  margin-top: 4px;
  color: #e4f6ff;
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.online-refresh-btn {
  padding: 9px 11px;
  font-size: 13px;
}

.online-lobby-list {
  display: grid;
  gap: 10px;
  max-height: 390px;
  overflow: auto;
  padding-right: 3px;
}

.online-lobby-item {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 10px;
  align-items: center;
  width: 100%;
  border: 1px solid rgba(117, 205, 255, 0.28);
  border-radius: 15px;
  padding: 12px;
  background: rgba(4, 18, 28, 0.74);
  color: #dff4ff;
  text-align: left;
  cursor: pointer;
  font: inherit;
}

.online-lobby-item:hover {
  border-color: rgba(142, 225, 255, 0.8);
  background: rgba(15, 54, 76, 0.84);
}

.online-lobby-item b {
  color: #ffe97a;
  letter-spacing: 0.12em;
}

.online-lobby-item span,
.online-lobby-item small {
  color: #a8bfcc;
  font-size: 13px;
}

.online-lobby-item small {
  grid-column: 1 / -1;
  color: #89dfff;
}

.online-lobby-item em {
  grid-row: 1 / span 2;
  grid-column: 2;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(103, 255, 214, 0.12);
  color: #98ffd8;
  font-style: normal;
  font-weight: 800;
}

.online-lobby-empty {
  display: block;
  padding: 14px;
  border: 1px dashed rgba(117, 205, 255, 0.25);
  border-radius: 14px;
  color: #9eb5c2;
  text-align: center;
}

.online-chat {
  margin-top: 16px;
  border: 1px solid rgba(117, 205, 255, 0.24);
  border-radius: 18px;
  background: rgba(2, 14, 22, 0.54);
  overflow: hidden;
}

.online-chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 12px;
  border-bottom: 1px solid rgba(117, 205, 255, 0.16);
  color: #dff4ff;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.online-chat-head small {
  color: #86a6b8;
  font-size: 11px;
  text-transform: none;
  letter-spacing: 0;
}

.online-chat-log {
  display: grid;
  gap: 8px;
  min-height: 118px;
  max-height: 190px;
  overflow: auto;
  padding: 10px;
}

.online-chat-empty {
  align-self: center;
  justify-self: center;
  color: #86a6b8;
  font-size: 13px;
}

.online-chat-message {
  max-width: 88%;
  justify-self: start;
  padding: 8px 10px;
  border: 1px solid rgba(117, 205, 255, 0.2);
  border-radius: 13px 13px 13px 5px;
  background: rgba(10, 34, 48, 0.78);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
}

.online-chat-message.own {
  justify-self: end;
  border-radius: 13px 13px 5px 13px;
  border-color: rgba(130, 224, 255, 0.36);
  background: rgba(21, 75, 106, 0.82);
}

.online-chat-message[data-side="rf"] {
  border-color: rgba(255, 116, 116, 0.26);
}

.online-chat-message[data-side="ukraine"] {
  border-color: rgba(117, 205, 255, 0.34);
}

.online-chat-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 3px;
  color: #9defff;
  font-size: 11px;
}

.online-chat-meta span {
  color: #82a0b0;
  font-weight: 700;
}

.online-chat-message p {
  margin: 0;
  color: #eaf8ff;
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.online-chat-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid rgba(117, 205, 255, 0.14);
}

.online-chat-form input {
  min-width: 0;
  border: 1px solid rgba(117, 205, 255, 0.28);
  border-radius: 12px;
  padding: 10px 12px;
  background: rgba(1, 12, 19, 0.8);
  color: #eaf8ff;
  font: inherit;
  outline: none;
}

.online-chat-form input:focus {
  border-color: rgba(142, 225, 255, 0.82);
  box-shadow: 0 0 0 3px rgba(83, 190, 255, 0.12);
}

.online-game-chat {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 1420;
  width: min(360px, calc(100vw - 24px));
  border: 1px solid rgba(117, 205, 255, 0.34);
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(8, 24, 35, 0.94), rgba(4, 14, 22, 0.94));
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.32);
  overflow: hidden;
}

.online-game-chat.hidden {
  display: none;
}

.online-game-chat-toggle {
  width: 100%;
  border: 0;
  padding: 10px 12px;
  background: rgba(24, 82, 112, 0.82);
  color: #dff4ff;
  font: inherit;
  font-weight: 900;
  text-align: left;
  cursor: pointer;
}

.online-game-chat.collapsed .online-game-chat-body {
  display: none;
}

.online-game-chat .online-chat-log {
  min-height: 126px;
  max-height: 210px;
}

@media (max-width: 760px) {
  .online-game-chat {
    right: 10px;
    bottom: 10px;
    width: min(340px, calc(100vw - 20px));
  }
}

@media (max-width: 760px) {
  .online-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .online-card {
    padding: 18px;
    border-radius: 20px;
  }

  .online-join-row,
  .online-settings-box {
    grid-template-columns: 1fr;
  }
}

/* Online on Render portal: players do not need to type a server URL. */
.online-server-field {
  display: none !important;
}

@media (max-width: 760px) {
  .player-profile-chip {
    max-width: 142px;
    padding-right: 8px;
  }

  .player-profile-name {
    font-size: 11px;
  }

  .menu-player-profile-chip {
    top: 12px;
    right: 12px;
  }
}

/* Player profile chip */
.player-profile-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  max-width: 210px;
  padding: 5px 10px 5px 6px;
  border: 1px solid rgba(117, 173, 220, 0.66);
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(13, 34, 52, 0.92), rgba(7, 18, 28, 0.88));
  color: #d8edff;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(12px);
}

.player-profile-avatar {
  width: 27px;
  height: 27px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  border-radius: 50%;
  background: linear-gradient(135deg, #76dbff, #1d5173);
  color: #06111a;
  font-weight: 900;
  font-size: 13px;
  text-transform: uppercase;
}

.player-profile-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.menu-player-profile-chip {
  position: fixed;
  top: 18px;
  right: 18px;
  z-index: 1420;
  max-width: min(260px, calc(100vw - 36px));
}

.online-field input[readonly],
.online-field input:disabled {
  opacity: 1;
  cursor: not-allowed;
  color: #dff4ff;
  background: rgba(8, 20, 31, 0.78);
}
