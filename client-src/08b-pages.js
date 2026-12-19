const LOOM_PAGES_CSS=`
.wl-root .wl-main>.loom-library{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding:12px 18px 14px;background:#fbfaf6}
.wl-root .loom-library .wl-lib-header{padding:0 0 10px;flex:none;align-items:center}
.wl-root .loom-library .wl-lib-header h2{margin:0;font:600 22px/1.4 SimSun,serif}
.wl-root .wl-lib.loom-library .wl-lib-shell{flex:1;min-height:0;position:relative;grid-template-rows:minmax(0,1fr);grid-template-columns:clamp(168px,15cqw,236px) minmax(0,1fr);gap:16px;padding-top:12px}
.wl-root .wl-lib.loom-library.lib-fold .wl-lib-shell{grid-template-columns:minmax(0,1fr)}
.wl-root .loom-library.lib-fold .wl-lib-rail{display:none}
.loom-library .wl-lib-rail,.loom-library .loom-scroll,.wl-root .loom-library .paper-detail{overflow:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:thin;scrollbar-color:#bbc8bc transparent}
.wl-root .loom-library .wl-lib-rail{background:#f3f2ea;padding:14px 9px;border:1px solid #eae7db;border-radius:10px}
.wl-root .loom-library .wl-lib-shelves{display:flex;flex-flow:column nowrap;gap:4px}
.wl-root .loom-library .wl-lib-shelves button{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;font-size:14px;overflow-wrap:anywhere}
.loom-library .wl-lib-shelves button small{font-variant-numeric:tabular-nums;opacity:.75}
.loom-library .wl-lib-rail>small{display:block;padding:4px;color:#68736b;line-height:1.7}
.wl-root .loom-library .wl-lib-content{display:flex;flex-direction:column;min-height:0;gap:9px}
.wl-root .loom-library .wl-lib-content>:not(.loom-scroll){margin:0;flex:none}
.loom-library .loom-scroll{flex:1;padding:2px 6px 12px 1px;scrollbar-gutter:stable}
.wl-root .loom-library .wl-lib-layout.is-cards{grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--card-width)),1fr))}
.wl-root .loom-library .is-images{columns:var(--card-width);column-gap:14px}
.wl-root .loom-library .wl-lib-item{cursor:pointer;transition:border-color .15s;background:#fffefb;overflow-wrap:anywhere}
.wl-root .loom-library .wl-lib-item:hover{border-color:#719386}
.wl-root .loom-library .paper-selected{border-color:#265f52;box-shadow:inset 0 0 0 1px #265f52;background:#f1f7f1}
.loom-library .is-cards .wl-lib-item{display:flex;flex-direction:column;min-height:180px;}
.loom-library .is-cards .wl-lib-item-body{display:flex;flex:1;flex-direction:column}
.wl-root .loom-library .is-cards .wl-lib-snippet{font:15px/1.85 SimSun,serif;-webkit-line-clamp:4;color:#4e554f}
.loom-library .is-cards .wl-lib-item-foot{margin-top:auto}
.loom-library .wl-lib-meta{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.loom-library .wl-lib-related{white-space:nowrap}
.wl-root .loom-library .is-cards .wl-lib-cover img{height:128px;object-fit:cover}
.wl-root .loom-library .is-cards .wl-lib-cover+.wl-lib-item-body .wl-lib-snippet{display:none}
.loom-library .wl-lib-open{font-family:SimSun,serif;font-size:17px}
.wl-root .loom-library .paper-detail{position:absolute;display:block;inset:12px 0 0 auto;width:min(350px,94%);max-height:100%;height:calc(100% - 12px);z-index:6;box-shadow:-6px 5px 20px #303b3115;background:#fffef9}
.loom-library .paper-detail>.wl-row:first-child{position:sticky;top:-16px;background:#fffef9;padding:10px 0;z-index:1}
.loom-library .paper-detail>small{display:block;margin:8px 0}
.wl-root .loom-library .wl-lib-results{align-items:center;gap:6px;flex-wrap:wrap}
.loom-library .wl-lib-results .wl-select{width:auto}
.wl-root .wl-stage-wide .wl-stage-map{width:100%}
@container wl-main (min-width:1200px){
 .wl-root .wl-lib.loom-library.lib-picked .wl-lib-shell{grid-template-columns:clamp(168px,15cqw,236px) minmax(0,1fr) clamp(260px,22cqw,370px)}
 .wl-root .wl-lib.loom-library.lib-picked.lib-fold .wl-lib-shell{grid-template-columns:minmax(0,1fr) clamp(260px,22cqw,370px)}
 .wl-root .loom-library .paper-detail{position:relative;inset:auto;width:auto;height:100%;box-shadow:none}
}
@container wl-main (max-width:799px){
 .wl-root .wl-lib.loom-library .wl-lib-shell{grid-template-columns:minmax(0,1fr)}
 .wl-root .loom-library .wl-lib-rail{position:absolute;inset:12px auto 0 0;width:220px;z-index:8;box-shadow:5px 4px 18px #3332}
 .wl-root .wl-main>.loom-library{padding:8px}
 .wl-root .loom-library .wl-lib-header,.wl-root .loom-library .wl-lib-tools{flex-wrap:wrap;gap:4px}
 .loom-library .wl-lib-actions{flex-wrap:wrap}
 .wl-root .loom-rail-switch{display:none}
}

@keyframes loom-flash{from{box-shadow:inset 0 0 0 2px #427d68;background:#deecdf}to{box-shadow:none}}
.loom-back{animation:loom-flash 2.2s}
.wl-root .loom-anchor .wl-hc-card{border-radius:10px;padding:17px 24px;background:#f1f4ec;border-left:3px solid #295c50}
.wl-root .loom-anchor .wl-hc-quote{max-width:54em;font-size:clamp(18px,1.5cqw,24px);line-height:1.65}
.loom-unused{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.loom-unused article{background:#fffdf8;border:1px solid #e1e1d6;border-radius:10px;padding:16px;overflow-wrap:anywhere}
.loom-unused p{font:16px/1.7 SimSun,serif}
.loom-unused small{color:#557567}
.loom-unused .wl-row{margin-top:12px;flex-wrap:wrap}
.wl-root .ink-workshop-shell .loom-desk{position:relative;grid-template-columns:min(var(--nav),24cqw) minmax(0,1fr);height:var(--ink-desktop-height);min-height:0}
.wl-root .ink-workshop-shell .loom-desk.no-nav,.wl-root .ink-workshop-shell .loom-desk.narrow{grid-template-columns:minmax(0,1fr)}
.wl-root .loom-desk .ink-desk:not(.is-focused) .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) min(var(--rail),32cqw)}
.wl-root .loom-desk .ink-paper-scroll{position:relative;min-height:0;overflow:auto;padding:clamp(18px,2cqw,36px) clamp(18px,3.4cqw,64px)}
.wl-root .loom-desk .ink-paper-scroll>*{max-width:var(--measure);margin-inline:auto}
.wl-root .loom-desk .ink-paper-scroll .wl-ch-content,.wl-root .loom-desk .ink-paper-scroll .wl-ch-title-input{display:block;max-width:var(--measure);margin-inline:auto}
.loom-selection{position:sticky;float:right;top:0;height:30px;margin-bottom:-30px;z-index:2;padding:6px 12px;color:white;background:#285d50;border:none;border-radius:7px;cursor:pointer}
.loom-manuscript-more{position:relative}
.loom-manuscript-more summary{cursor:pointer;padding:5px}
.loom-manuscript-more>div{position:absolute;right:0;top:100%;z-index:12;width:220px;padding:12px;background:white;box-shadow:0 6px 20px #132c231c;border:1px solid #deddd2;border-radius:9px}
.loom-manuscript-more input{width:100%}
.wl-root .loom-desk .ink-manuscript-bar{overflow:visible;position:relative;z-index:3}
.wl-root .loom-desk.narrow .wl-story-nav,.wl-root .loom-desk.narrow.drawer .wl-ch-meta:not([hidden]){position:absolute;inset:0 auto 0 0;width:min(350px,96%);background:#fafaf5;display:flex;flex-direction:column;overflow:auto;height:100%;max-height:100%;z-index:9;box-shadow:0 4px 20px #19251826}
.wl-root .loom-desk.narrow.drawer .wl-ch-meta:not([hidden]){inset:0 0 0 auto}
.wl-root .loom-desk.narrow:not(.drawer) .wl-ch-meta{display:none}
.wl-root .loom-desk.narrow .ink-desk .wl-ch-editor-body{display:flex;flex-direction:column;height:100%}
.wl-root .loom-desk.narrow .ink-desk .wl-ch-main{height:100%;min-height:0}
.wl-root .loom-desk.narrow .ink-sidebar-co:not([hidden]),.wl-root .loom-desk.narrow .ink-sidebar-document-scroll:not([hidden]),.wl-root .loom-desk.narrow .ink-assistant-scroll{min-height:0;flex:1;overflow:auto}
@container wl-main (max-width:900px){
 .wl-root .wl-stage-bar{overflow:auto;flex-wrap:nowrap}
 .wl-root .wl-stage-bar>*{flex-shrink:0}
 .wl-root .ink-workshop-top{flex-wrap:wrap}
 .wl-root .ink-workshop-top .wl-page-actions{flex-wrap:wrap}
}

.wl-root.loom-map-expanded{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none;z-index:2147483000;background:#fcfbf6}
.wl-root.loom-map-expanded>.wl-topbar,.wl-root.loom-map-expanded>.wl-top{display:none}
.loom-north{position:absolute;top:14px;right:12px;width:56px;height:64px;color:#456358;opacity:.7;pointer-events:none;z-index:5}
.wl-stage-canvas .wl-layer-tabs{max-width:calc(100% - 100px)}
.wl-stage-canvas .wl-detail{right:78px;max-width:calc(100% - 96px)}
.loom-map-tools,.loom-pick-list{position:absolute;background:#fffefaf7;box-shadow:0 3px 15px #1d33251c;border:1px solid #d6dbd1;border-radius:10px;display:flex;gap:3px;padding:4px}
.loom-map-tools{top:60px;left:12px;z-index:6;align-items:center;flex-wrap:wrap;max-width:calc(100% - 100px)}
.loom-map-tools small{padding:0 8px;color:#52675c}
.loom-map-tools button,.loom-pick-list button{border:none;background:transparent;color:#324b40;border-radius:6px;padding:6px 11px;cursor:pointer;text-align:left}
.loom-map-tools button[aria-pressed=true]{background:#21584e;color:white}
.loom-pick-list{z-index:11;flex-direction:column;width:min(250px,85%);max-height:min(240px,90%);overflow:auto;left:clamp(4px,var(--px),max(4px,100% - 258px))!important;top:clamp(4px,var(--py),max(4px,100% - 245px))!important}
.loom-pick-list .wl-row{justify-content:space-between;padding-left:10px}
.loom-pick-list button:hover{background:#edf3ec}
.loom-pick-list small{display:block;color:#65756c;margin-top:4px}
@container wl-main (max-width:900px){.loom-map-tools small{display:none}}
`
