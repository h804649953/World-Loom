const WL_CSS = `
.wl-root{--wl-bg:var(--dsw-alias-bg-base,#fff);--wl-surface:var(--dsw-alias-bg-layer-1,#fff);--wl-surface2:var(--dsw-alias-bg-layer-2,#f5f6f8);--wl-overlay:var(--dsw-alias-bg-overlay,#fff);--wl-border:var(--dsw-alias-border-l1,rgba(20,24,32,.1));--wl-border2:var(--dsw-alias-border-l2,rgba(20,24,32,.2));--wl-text:var(--dsw-alias-label-primary,#1f2328);--wl-muted:var(--dsw-alias-label-secondary,#5c6570);--wl-accent:var(--dsw-alias-brand-primary,#4f6ef7);--wl-danger:var(--dsw-alias-state-error-primary,#d9534f);--wl-success:var(--dsw-alias-state-success-primary,#2f9e73);--wl-warn:var(--dsw-alias-state-warn-primary,#d99a2b);--wl-idle:var(--dsw-alias-state-idle-primary,#98a2b3);--wl-dim:color-mix(in srgb,var(--wl-text) 42%,transparent);--wl-faint:color-mix(in srgb,var(--wl-text) 62%,transparent);--wl-hover:color-mix(in srgb,var(--wl-text) 6%,transparent);--wl-hover2:color-mix(in srgb,var(--wl-text) 10%,transparent);--wl-sel:color-mix(in srgb,var(--wl-accent) 12%,transparent);--wl-sel-border:color-mix(in srgb,var(--wl-accent) 45%,transparent);--wl-shadow:0 14px 40px rgba(0,0,0,.2);height:100%;min-height:0;display:flex;flex-direction:column;background:var(--wl-bg);color:var(--wl-text);font-size:13px;line-height:1.5;position:relative;overflow:hidden;box-sizing:border-box}
.wl-root *,.wl-root *::before,.wl-root *::after{box-sizing:border-box}
.wl-root button,.wl-root input,.wl-root textarea,.wl-root select{font-family:inherit}
.wl-root ::selection{background:color-mix(in srgb,var(--wl-accent) 28%,transparent)}
.wl-panel{height:100%;min-height:0;display:flex;flex-direction:column;padding-top:calc(18px + var(--dsh-frame-top-clearance,0px));box-sizing:border-box;background:var(--wl-bg)}
.wl-panel>.wl-root{flex:1;height:auto}
.wl-root ::-webkit-scrollbar{width:8px;height:8px}
.wl-root ::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--wl-text) 18%,transparent);border-radius:8px}
.wl-root ::-webkit-scrollbar-track{background:transparent}
.wl-icon{flex:none;display:inline-block;vertical-align:middle}
.wl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* ---------- top bar ---------- */
.wl-topbar{height:58px;flex:none;display:flex;align-items:center;gap:16px;padding:0 20px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);container-type:inline-size;container-name:wl-topbar}
.wl-brand{display:flex;align-items:center;gap:9px;flex:none;min-width:0}
.wl-brand-mark{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--wl-accent) 14%,transparent);color:var(--wl-accent);flex:none}
.wl-brand-copy{display:flex;flex-direction:column;line-height:1.15;min-width:0}
.wl-brand-name{font-size:14px;font-weight:700;letter-spacing:.04em}
.wl-brand-sub{font-size:10px;color:var(--wl-muted);letter-spacing:.06em;text-transform:uppercase}
.wl-project-btn{display:flex;align-items:center;gap:7px;border:1px solid var(--wl-border);background:transparent;color:var(--wl-text);border-radius:9px;padding:6px 9px 6px 11px;cursor:pointer;max-width:210px;min-width:0;margin-left:10px;height:34px}
.wl-project-btn:hover{background:var(--wl-hover)}
.wl-project-name{font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-project-sub{font-size:10.5px;color:var(--wl-muted);white-space:nowrap}
.wl-project-btn .wl-icon{color:var(--wl-muted)}
.wl-nav{display:flex;align-items:center;gap:4px;background:var(--wl-surface2);border:1px solid var(--wl-border);padding:3px;border-radius:12px;margin:0 auto;flex:none}
.wl-nav-btn{display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-muted);height:32px;padding:0 14px;border-radius:9px;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .14s,color .14s}
.wl-nav-btn:hover{color:var(--wl-text);background:var(--wl-hover)}
.wl-nav-btn.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:650;box-shadow:0 1px 2px rgba(0,0,0,.08),0 0 0 1px var(--wl-border)}
.wl-nav-dot{width:6px;height:6px;border-radius:50%;background:var(--wl-warn);display:inline-block}
.wl-top-right{display:flex;align-items:center;gap:8px;flex:none}
.wl-top-search{display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);color:var(--wl-muted);cursor:pointer;font-size:12px;min-width:190px}
.wl-top-search:hover{border-color:var(--wl-border2);color:var(--wl-text)}
.wl-top-search kbd{margin-left:auto;font-family:inherit;font-size:10px;color:var(--wl-dim);border:1px solid var(--wl-border);padding:1px 5px;border-radius:5px;background:var(--wl-surface)}

/* ---------- buttons / inputs ---------- */
.wl-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 13px;border-radius:9px;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);font-size:12.5px;font-weight:550;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s,color .14s,opacity .14s;text-decoration:none}
.wl-btn:hover{border-color:var(--wl-border2);background:var(--wl-hover)}
.wl-btn:focus-visible,.wl-iconbtn:focus-visible,.wl-tab:focus-visible,.wl-nav-btn:focus-visible,.wl-seg:focus-visible,.wl-chip.is-clickable:focus-visible,.wl-toggle:focus-visible{outline:2px solid var(--wl-accent);outline-offset:1px}
.wl-btn:disabled{opacity:.45;cursor:not-allowed}
.wl-btn-primary{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-btn-primary:hover{background:color-mix(in srgb,var(--wl-accent) 86%,#000);border-color:color-mix(in srgb,var(--wl-accent) 86%,#000)}
.wl-btn-soft{background:var(--wl-sel);border-color:var(--wl-sel-border);color:var(--wl-accent)}
.wl-btn-soft:hover{background:color-mix(in srgb,var(--wl-accent) 18%,transparent)}
.wl-btn-ghost{background:transparent;border-color:transparent;color:var(--wl-muted)}
.wl-btn-ghost:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-btn-danger{background:transparent;border-color:color-mix(in srgb,var(--wl-danger) 40%,transparent);color:var(--wl-danger)}
.wl-btn-danger:hover{background:color-mix(in srgb,var(--wl-danger) 10%,transparent);border-color:var(--wl-danger)}
.wl-btn-filled-danger{background:var(--wl-danger);border-color:var(--wl-danger);color:#fff}
.wl-btn-sm{height:29px;padding:0 10px;font-size:12px;border-radius:8px}
.wl-btn-xs{height:25px;padding:0 8px;font-size:11.5px;border-radius:7px;gap:4px}
.wl-btn-icononly{padding:0;width:34px}
.wl-btn-icononly.wl-btn-sm{width:29px}
.wl-btn-icononly.wl-btn-xs{width:25px}
.wl-iconbtn{width:28px;height:28px;border-radius:7px;display:inline-grid;place-items:center;border:none;background:transparent;color:var(--wl-muted);cursor:pointer;flex:none;padding:0}
.wl-iconbtn:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-iconbtn.is-active{background:var(--wl-sel);color:var(--wl-accent)}
.wl-iconbtn:disabled{opacity:.35;cursor:not-allowed}
.wl-input,.wl-select,.wl-textarea{width:100%;min-width:0;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:8px;font-size:13px;padding:0 10px;height:34px;transition:border-color .14s,box-shadow .14s;outline:none}
.wl-select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--wl-muted) 50%),linear-gradient(135deg,var(--wl-muted) 50%,transparent 50%);background-position:calc(100% - 15px) 14px,calc(100% - 10px) 14px;background-size:5px 5px,5px 5px;background-repeat:no-repeat;padding-right:28px}
.wl-textarea{height:auto;padding:8px 10px;resize:vertical;line-height:1.6;min-height:70px}
.wl-input:focus,.wl-select:focus,.wl-textarea:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-input::placeholder,.wl-textarea::placeholder{color:var(--wl-dim)}
.wl-input-sm{height:29px;font-size:12px;border-radius:7px;padding:0 8px}
.wl-input-xs{height:26px;font-size:11.5px;border-radius:6px;padding:0 6px}
.wl-textarea-sm{font-size:12px;min-height:54px;padding:6px 8px}

/* ---------- chips / badges / tags ---------- */
.wl-chip{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:20px;font-size:11px;font-weight:550;line-height:1;white-space:nowrap;border:1px solid color-mix(in srgb,var(--chip-color,var(--wl-muted)) 30%,transparent);background:color-mix(in srgb,var(--chip-color,var(--wl-muted)) 10%,transparent);color:color-mix(in srgb,var(--chip-color,var(--wl-text)) 78%,var(--wl-text))}
.wl-chip-dot{width:6px;height:6px;border-radius:50%;background:var(--chip-color,var(--wl-muted));flex:none}
.wl-chip.is-clickable{cursor:pointer}
.wl-chip.is-clickable:hover{background:color-mix(in srgb,var(--chip-color,var(--wl-muted)) 20%,transparent)}
.wl-chip.is-active{background:var(--chip-color,var(--wl-accent));border-color:var(--chip-color,var(--wl-accent));color:#fff}
.wl-chip.is-active .wl-chip-dot{background:#fff}
.wl-chip.is-dim{opacity:.45}
.wl-tag{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 7px 0 8px;border-radius:6px;font-size:11.5px;background:var(--wl-surface2);border:1px solid var(--wl-border);color:var(--wl-faint);white-space:nowrap}
.wl-tag button{border:none;background:transparent;color:inherit;cursor:pointer;padding:0;display:inline-grid;place-items:center;opacity:.6}
.wl-tag button:hover{opacity:1;color:var(--wl-danger)}
.wl-badge{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 7px;border-radius:6px;font-size:10.5px;font-weight:600;background:var(--wl-hover);color:var(--wl-faint);white-space:nowrap}
.wl-dot{width:7px;height:7px;border-radius:50%;flex:none;display:inline-block}
.wl-type-badge{width:26px;height:26px;border-radius:9px;display:inline-grid;place-items:center;flex:none;font-size:12px;font-weight:700;color:#fff;background:var(--type-color,#8796a8);letter-spacing:0}
.wl-tier-badge{display:inline-flex;align-items:center;gap:4px;height:21px;padding:0 8px;border-radius:6px;font-size:11px;font-weight:650;color:color-mix(in srgb,var(--tier-color,#8796a8) 72%,var(--wl-text));background:color-mix(in srgb,var(--tier-color,#8796a8) 15%,transparent);border:1px solid color-mix(in srgb,var(--tier-color,#8796a8) 40%,transparent);white-space:nowrap}
.wl-sev-badge{display:inline-flex;align-items:center;gap:4px;height:21px;padding:0 8px;border-radius:6px;font-size:11px;font-weight:650;white-space:nowrap}
.wl-sev-high{background:color-mix(in srgb,var(--wl-danger) 14%,transparent);color:var(--wl-danger);border:1px solid color-mix(in srgb,var(--wl-danger) 35%,transparent)}
.wl-sev-medium{background:color-mix(in srgb,var(--wl-warn) 15%,transparent);color:color-mix(in srgb,var(--wl-warn) 78%,var(--wl-text));border:1px solid color-mix(in srgb,var(--wl-warn) 38%,transparent)}
.wl-sev-low{background:var(--wl-hover);color:var(--wl-faint);border:1px solid var(--wl-border)}

/* ---------- layout ---------- */
.wl-main{flex:1;min-height:0;overflow:auto;position:relative;container-type:inline-size;container-name:wl-main}
.wl-main.is-flush{overflow:hidden;display:flex;flex-direction:column}
.wl-page{max-width:1460px;margin:0 auto;padding:20px 24px 44px;width:100%}
.wl-page-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:16px;flex-wrap:wrap}
.wl-page-title{font-size:21px;font-weight:700;margin:0;letter-spacing:.01em}
.wl-page-desc{color:var(--wl-muted);font-size:12.5px;margin:5px 0 0;max-width:720px}
.wl-section-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.wl-section-titles{min-width:0}
.wl-section-title{font-size:14px;font-weight:650;margin:0;display:flex;align-items:center;gap:6px}
.wl-section-sub{font-size:12px;color:var(--wl-muted);margin:4px 0 0;line-height:1.5}
.wl-section-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.wl-card{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:14px;padding:16px}
.wl-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.wl-onboard{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:12px;padding:11px 12px;margin-bottom:14px;font-size:12.5px;line-height:1.6;color:var(--wl-text)}
.wl-onboard>.wl-icon{color:var(--wl-accent);margin-top:2px}
.wl-toolbar-spacer{flex:1}
.wl-searchbox{display:flex;align-items:center;gap:7px;height:34px;padding:0 10px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface);min-width:220px;flex:0 1 280px;color:var(--wl-muted)}
.wl-searchbox:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-searchbox input{flex:1;min-width:0;border:none;background:transparent;outline:none;color:var(--wl-text);font-size:12.5px;height:100%}
.wl-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wl-field-label{font-size:12px;font-weight:550;color:var(--wl-faint)}
.wl-required{color:var(--wl-danger)}
.wl-field-hint{font-size:11px;color:var(--wl-dim);line-height:1.45}
.wl-field-error{font-size:11px;color:var(--wl-danger)}
.wl-req{color:var(--wl-danger)}
.wl-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 14px}
.wl-form-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.wl-form-grid.cols-1{grid-template-columns:1fr}
.wl-span-2{grid-column:span 2}
.wl-span-3{grid-column:1/-1}
.wl-form-section{margin-top:18px;padding-top:16px;border-top:1px solid var(--wl-border)}
.wl-form-section:first-child{margin-top:0;padding-top:0;border-top:none}
.wl-form-section-title{font-size:12.5px;font-weight:650;margin:0 0 10px;display:flex;align-items:center;gap:6px;color:var(--wl-text)}
.wl-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-col{display:flex;flex-direction:column;gap:8px}
.wl-muted{color:var(--wl-muted)}
.wl-dim{color:var(--wl-dim)}
.wl-small{font-size:11.5px}
.wl-tiny{font-size:10.5px}
.wl-grow{flex:1;min-width:0}
.wl-nowrap{white-space:nowrap}
.wl-clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-clamp-3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.wl-divider{height:1px;background:var(--wl-border);margin:12px 0}

/* ---------- tabs / segmented ---------- */
.wl-tabs{display:flex;align-items:center;gap:2px;border-bottom:1px solid var(--wl-border);margin-bottom:14px}
.wl-tab{display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-muted);padding:8px 12px;font-size:13px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;font-weight:500}
.wl-tab:hover{color:var(--wl-text)}
.wl-tab.is-active{color:var(--wl-text);border-bottom-color:var(--wl-accent);font-weight:650}
.wl-tab-count{font-size:10.5px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--wl-hover);display:inline-grid;place-items:center;color:var(--wl-faint)}
.wl-tab.is-active .wl-tab-count{background:var(--wl-sel);color:var(--wl-accent)}
.wl-segmented{display:inline-flex;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:10px;padding:3px;gap:2px}
.wl-seg{border:none;background:transparent;color:var(--wl-muted);height:30px;padding:0 12px;border-radius:7px;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.wl-seg:hover{color:var(--wl-text)}
.wl-seg.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08),0 0 0 1px var(--wl-border)}
.wl-segmented-sm .wl-seg{height:25px;padding:0 9px;font-size:11.5px}

/* ---------- toggle ---------- */
.wl-toggle-row{display:flex;align-items:flex-start;gap:9px;cursor:pointer;user-select:none;min-width:0}
.wl-toggle-row.is-disabled{opacity:.5;cursor:not-allowed}
.wl-toggle{width:32px;height:18px;border-radius:10px;border:none;background:color-mix(in srgb,var(--wl-text) 22%,transparent);position:relative;cursor:pointer;flex:none;padding:0;transition:background .16s;margin-top:1px}
.wl-toggle.is-on{background:var(--wl-accent)}
.wl-toggle-knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .16s;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.wl-toggle.is-on .wl-toggle-knob{transform:translateX(14px)}
.wl-toggle-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.wl-toggle-label{font-size:12.5px;font-weight:550;line-height:1.4}
.wl-toggle-hint{font-size:11px;color:var(--wl-muted);line-height:1.45}
.wl-toggle-row.is-small .wl-toggle{width:28px;height:16px}
.wl-toggle-row.is-small .wl-toggle-knob{width:12px;height:12px}
.wl-toggle-row.is-small .wl-toggle.is-on .wl-toggle-knob{transform:translateX(12px)}

/* ---------- modal ---------- */
.wl-modal-backdrop{position:fixed;inset:0;z-index:1000;background:rgba(8,10,16,.45);display:flex;align-items:center;justify-content:center;padding:calc(22px + var(--dsh-frame-top-clearance,0px)) 22px 22px;animation:wl-fade .14s ease}
.wl-modal{width:min(740px,100%);max-height:calc(100vh - 64px - var(--dsh-frame-top-clearance,0px));display:flex;flex-direction:column;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:16px;box-shadow:var(--wl-shadow);overflow:hidden;animation:wl-rise .16s ease}
.wl-modal-sm{width:min(440px,100%)}
.wl-modal-lg{width:min(900px,100%)}
.wl-modal-xl{width:min(1080px,100%)}
.wl-modal-head{display:flex;align-items:flex-start;gap:10px;padding:16px 16px 10px 22px;flex:none}
.wl-modal-icon{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);flex:none}
.wl-modal-titles{flex:1;min-width:0;padding-top:1px}
.wl-modal-title{font-size:16px;font-weight:680;margin:0;line-height:1.35}
.wl-modal-sub{font-size:12px;color:var(--wl-muted);margin:3px 0 0;line-height:1.5}
.wl-modal-close{margin-top:3px}
.wl-modal-body{padding:8px 22px 20px;overflow:auto;flex:1;min-height:0}
.wl-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid var(--wl-border);background:var(--wl-surface);flex:none;flex-wrap:wrap}
.wl-modal-foot .wl-foot-note{margin-right:auto;font-size:11.5px;color:var(--wl-muted);max-width:60%}
@keyframes wl-fade{from{opacity:0}to{opacity:1}}
@keyframes wl-rise{from{opacity:0;transform:translateY(8px) scale(.99)}to{opacity:1;transform:none}}

/* ---------- toasts / empty / loading ---------- */
.wl-toasts{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:1300;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}
.wl-toast{pointer-events:auto;display:flex;align-items:center;gap:8px;background:var(--wl-overlay);color:var(--wl-text);border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px 9px 12px;box-shadow:0 10px 30px rgba(0,0,0,.2);font-size:12.5px;max-width:min(560px,82vw);animation:wl-rise .18s ease}
.wl-toast.is-success .wl-icon:first-child{color:var(--wl-success)}
.wl-toast.is-error .wl-icon:first-child{color:var(--wl-danger)}
.wl-toast.is-error{border-color:color-mix(in srgb,var(--wl-danger) 40%,var(--wl-border))}
.wl-toast-close{border:none;background:transparent;color:var(--wl-muted);cursor:pointer;padding:3px;display:inline-grid;place-items:center;border-radius:5px}
.wl-toast-close:hover{background:var(--wl-hover)}
.wl-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:44px 22px;gap:7px;border:1px dashed var(--wl-border2);border-radius:14px;background:color-mix(in srgb,var(--wl-surface) 60%,transparent)}
.wl-empty.is-compact{padding:22px 16px}
.wl-empty-icon{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);margin-bottom:4px}
.wl-empty.is-compact .wl-empty-icon{width:36px;height:36px;border-radius:10px}
.wl-empty-title{font-weight:650;font-size:14px}
.wl-empty-desc{color:var(--wl-muted);font-size:12.5px;max-width:440px;line-height:1.6}
.wl-empty-action{margin-top:8px}
.wl-inline-empty{padding:18px;text-align:center;color:var(--wl-muted);font-size:12px;border:1px dashed var(--wl-border);border-radius:10px}
.wl-loading{display:flex;align-items:center;justify-content:center;gap:9px;padding:36px;color:var(--wl-muted);font-size:12.5px}
.wl-spinner{width:15px;height:15px;border-radius:50%;border:2px solid color-mix(in srgb,var(--wl-accent) 25%,transparent);border-top-color:var(--wl-accent);animation:wl-spin .8s linear infinite;flex:none}
@keyframes wl-spin{to{transform:rotate(360deg)}}

/* ---------- checklist / taginput ---------- */
.wl-checklist{display:flex;flex-direction:column;gap:6px;min-width:0}
.wl-checklist-search{display:flex;align-items:center;gap:6px;color:var(--wl-muted)}
.wl-checklist-search .wl-input{flex:1}
.wl-checklist-list{border:1px solid var(--wl-border);border-radius:9px;overflow:auto;background:var(--wl-surface);padding:4px}
.wl-checklist-item{display:flex;align-items:center;gap:7px;width:100%;border:none;background:transparent;color:var(--wl-text);padding:6px 7px;border-radius:6px;cursor:pointer;text-align:left;font-size:12.5px}
.wl-checklist-item:hover{background:var(--wl-hover)}
.wl-checklist-item.is-checked{background:var(--wl-sel)}
.wl-checkbox{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;color:#fff;background:var(--wl-surface)}
.wl-checklist-item.is-checked .wl-checkbox{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-checklist-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-checklist-badge{font-size:10px;color:var(--wl-muted);flex:none}
.wl-checklist-empty{padding:14px;text-align:center;color:var(--wl-muted);font-size:12px}
.wl-taginput{display:flex;align-items:center;flex-wrap:wrap;gap:5px;border:1px solid var(--wl-border);background:var(--wl-surface);border-radius:8px;padding:4px 6px;min-height:34px}
.wl-taginput:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-taginput-input{flex:1;min-width:110px;border:none;background:transparent;height:24px;outline:none;color:var(--wl-text);font-size:12.5px}

/* ---------- inspiration library ---------- */
.wl-insp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(252px,1fr));gap:13px}
.wl-insp-card{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:14px;padding:12px;cursor:pointer;transition:border-color .15s,transform .15s,box-shadow .15s;display:flex;flex-direction:column;gap:9px;min-width:0;position:relative}
.wl-insp-card:hover{border-color:var(--wl-border2);transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.06)}
.wl-insp-card.is-selected{border-color:var(--wl-sel-border);box-shadow:0 0 0 2px var(--wl-sel)}
.wl-insp-card.is-draft{background:repeating-linear-gradient(135deg,transparent,transparent 10px,color-mix(in srgb,var(--wl-text) 2.5%,transparent) 10px,color-mix(in srgb,var(--wl-text) 2.5%,transparent) 20px),var(--wl-surface)}
.wl-insp-thumb{height:126px;border-radius:10px;overflow:hidden;background:var(--wl-surface2);border:1px solid var(--wl-border);position:relative}
.wl-insp-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.wl-insp-thumb-cap{position:absolute;left:8px;bottom:7px;background:rgba(0,0,0,.55);color:#fff;font-size:10.5px;padding:2px 7px;border-radius:6px}
.wl-insp-top{display:flex;align-items:flex-start;gap:8px;min-width:0}
.wl-insp-titles{flex:1;min-width:0}
.wl-insp-title{font-size:13.5px;font-weight:650;line-height:1.4;margin:0;word-break:break-word}
.wl-insp-sub{font-size:11px;color:var(--wl-muted);margin-top:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-insp-text{color:var(--wl-faint);font-size:12.5px;line-height:1.6;min-height:40px;white-space:pre-wrap;word-break:break-word}
.wl-insp-badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:auto}
.wl-insp-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:8px;border-top:1px solid var(--wl-border);color:var(--wl-muted);font-size:11px}
.wl-star-btn{border:none;background:transparent;color:var(--wl-dim);cursor:pointer;padding:3px;display:inline-grid;place-items:center;border-radius:6px;flex:none}
.wl-star-btn:hover{background:var(--wl-hover);color:var(--wl-warn)}
.wl-star-btn.is-on{color:#e0a13a}
.wl-filter-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}

/* ---------- editor pieces ---------- */
.wl-camo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}
.wl-camo-preview{margin-top:10px;border:1px dashed var(--wl-border2);border-radius:10px;padding:10px 12px;background:var(--wl-surface2);font-size:12px;line-height:1.65;white-space:pre-wrap;word-break:break-word}
.wl-camo-preview-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:11.5px;color:var(--wl-muted)}
.wl-camo-changes{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.wl-upload{border:1px dashed var(--wl-border2);border-radius:10px;min-height:84px;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;cursor:pointer;background:var(--wl-surface2);color:var(--wl-muted);font-size:12px;position:relative;overflow:hidden}
.wl-upload:hover{border-color:var(--wl-accent);color:var(--wl-text)}
.wl-upload img{max-height:150px;max-width:100%;border-radius:8px;display:block}
.wl-upload.has-image{padding:6px}
.wl-link-row{display:flex;align-items:center;gap:6px;margin-bottom:6px}
.wl-link-row .wl-select{flex:1}
.wl-impact-line{font-size:11.5px;color:var(--wl-muted);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-type-pills{display:flex;flex-wrap:wrap;gap:5px}

/* ---------- analyze ---------- */
.wl-hc-card{position:relative;overflow:hidden;border-radius:16px;border:1px solid var(--wl-border);background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)) 0%,var(--wl-surface) 58%);padding:18px 20px;margin-bottom:16px}
.wl-hc-card::after{content:"";position:absolute;right:-40px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--wl-accent) 14%,transparent),transparent 68%);pointer-events:none}
.wl-hc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;position:relative;z-index:1}
.wl-hc-label{font-size:11px;font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:var(--wl-accent);display:flex;align-items:center;gap:6px}
.wl-hc-quote{font-size:19px;line-height:1.55;font-weight:650;margin:8px 0 12px;max-width:960px;letter-spacing:.01em}
.wl-hc-quote.is-empty{color:var(--wl-dim);font-weight:500;font-size:15px}
.wl-hc-contrast{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.wl-hc-contrast-box{border:1px solid var(--wl-border);background:color-mix(in srgb,var(--wl-surface) 75%,transparent);border-radius:10px;padding:8px 11px;font-size:12px;line-height:1.55;max-width:420px;min-width:180px}
.wl-hc-contrast-box b{display:block;font-size:10.5px;color:var(--wl-muted);font-weight:600;margin-bottom:2px;letter-spacing:.04em}
.wl-hc-contrast-arrow{align-self:center;color:var(--wl-accent);font-weight:700}
.wl-hc-meta{display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:relative;z-index:1}
.wl-analyze-grid{display:grid;grid-template-columns:minmax(0,0.95fr) minmax(0,1.05fr);gap:16px;align-items:start}
.wl-stack{display:flex;flex-direction:column;gap:12px;min-width:0}
.wl-rank-row{display:flex;align-items:center;gap:9px;padding:8px 4px;border-bottom:1px solid var(--wl-border);cursor:pointer}
.wl-rank-row:last-child{border-bottom:none}
.wl-rank-row:hover{background:var(--wl-hover)}
.wl-rank-main{flex:1;min-width:0}
.wl-rank-title{font-size:12.8px;font-weight:600;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-rank-reasons{font-size:11px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-rank-score{font-size:11px;color:var(--wl-muted);font-variant-numeric:tabular-nums;flex:none}
.wl-tier-summary{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.wl-conflict-card{border:1px solid var(--wl-border);border-left:3px solid var(--wl-warn);border-radius:12px;padding:12px 13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:8px}
.wl-conflict-card.sev-high{border-left-color:var(--wl-danger)}
.wl-conflict-card.sev-low{border-left-color:var(--wl-idle)}
.wl-conflict-card.is-resolved{opacity:.72;border-left-color:var(--wl-success)}
.wl-conflict-card.is-ignored{opacity:.55;border-left-color:var(--wl-idle)}
.wl-conflict-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-conflict-vs{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:13px;font-weight:650}
.wl-conflict-vs .vs{font-size:10.5px;font-weight:600;color:var(--wl-muted);background:var(--wl-hover);padding:1px 6px;border-radius:5px}
.wl-conflict-reason{font-size:12px;color:var(--wl-faint);line-height:1.6}
.wl-conflict-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-conflict-evidence{font-size:11.5px;color:var(--wl-muted);line-height:1.55;background:var(--wl-surface2);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:4px}
.wl-conflict-evidence b{font-weight:600;color:var(--wl-faint)}
.wl-reconcile-layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:16px;min-height:360px}
.wl-plan-tabs{display:flex;flex-direction:column;gap:7px}
.wl-plan-tab{text-align:left;border:1px solid var(--wl-border);background:var(--wl-surface);border-radius:11px;padding:10px 11px;cursor:pointer;color:var(--wl-text);display:flex;flex-direction:column;gap:4px}
.wl-plan-tab:hover{border-color:var(--wl-border2)}
.wl-plan-tab.is-active{border-color:var(--wl-accent);background:var(--wl-sel);box-shadow:0 0 0 1px var(--wl-sel-border)}
.wl-plan-tab-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-plan-label{font-weight:650;font-size:12.5px}
.wl-plan-meta{font-size:11px;color:var(--wl-muted)}
.wl-plan-detail{border:1px solid var(--wl-border);border-radius:12px;padding:14px;background:var(--wl-surface);display:flex;flex-direction:column;gap:10px}
.wl-plan-detail h4{margin:0;font-size:14px;line-height:1.45}
.wl-plan-desc{font-size:12.5px;color:var(--wl-faint);line-height:1.6;margin:0}
.wl-change-row{display:flex;align-items:flex-start;gap:9px;border:1px solid var(--wl-border);border-radius:9px;padding:8px 10px;cursor:pointer;background:var(--wl-surface)}
.wl-change-row:hover{background:var(--wl-hover)}
.wl-change-check{width:16px;height:16px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;margin-top:1px;color:#fff}
.wl-change-row.is-checked .wl-change-check{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-change-main{flex:1;min-width:0}
.wl-change-title{font-size:12.5px;font-weight:600;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-change-desc{font-size:11.5px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-change-diff{font-size:11px;color:var(--wl-dim);margin-top:4px;line-height:1.5;word-break:break-word}
.wl-plan-note{display:flex;flex-direction:column;gap:5px}
.wl-plan-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin-top:4px}
.wl-ai-note{border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:9px;padding:8px 10px;font-size:12px;line-height:1.65;white-space:pre-wrap}
.wl-health-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:9px}
.wl-health-item{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px;background:var(--wl-surface)}
.wl-health-item.is-pass{border-color:color-mix(in srgb,var(--wl-success) 30%,var(--wl-border))}
.wl-health-mark{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;flex:none;margin-top:1px;background:var(--wl-hover);color:var(--wl-muted)}
.wl-health-item.is-pass .wl-health-mark{background:color-mix(in srgb,var(--wl-success) 16%,transparent);color:var(--wl-success)}
.wl-health-copy{min-width:0}
.wl-health-label{font-size:12.5px;font-weight:600}
.wl-health-detail{font-size:11.5px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-scorebar{height:5px;border-radius:4px;background:var(--wl-hover);overflow:hidden;margin-top:5px}
.wl-scorebar>span{display:block;height:100%;border-radius:4px;background:var(--tier-color,var(--wl-accent))}
.wl-triage-summary{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.wl-triage-row{display:flex;align-items:center;gap:9px;padding:8px 2px;border-bottom:1px solid var(--wl-border);flex-wrap:wrap}
.wl-triage-row:last-child{border-bottom:none}
.wl-triage-title{font-weight:600;font-size:12.5px;flex:1;min-width:110px}

/* ---------- stage / map ---------- */
.wl-stage-wrap{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:12px 16px 14px;box-sizing:border-box}
.wl-stage-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:none}
.wl-stage-hint{font-size:11.5px;color:var(--wl-muted);display:flex;align-items:center;gap:5px}
.wl-stage{flex:1;min-height:0;display:flex;gap:10px}
.wl-stage-side{width:238px;flex:none;border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);overflow:auto;padding:11px;display:flex;flex-direction:column;gap:12px}
.wl-side-block{display:flex;flex-direction:column;gap:7px}
.wl-side-title{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.05em;display:flex;align-items:center;justify-content:space-between;gap:6px;text-transform:uppercase}
.wl-layer-row{display:flex;align-items:center;gap:7px;font-size:12.3px;padding:3px 2px;border-radius:6px}
.wl-layer-row:hover{background:var(--wl-hover)}
.wl-layer-row .wl-chk{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;background:var(--wl-surface);color:#fff;cursor:pointer;padding:0}
.wl-layer-row.is-on .wl-chk{background:var(--layer-color,var(--wl-accent));border-color:var(--layer-color,var(--wl-accent))}
.wl-layer-row .wl-layer-name{flex:1;min-width:0}
.wl-layer-count{font-size:10.5px;color:var(--wl-dim);font-variant-numeric:tabular-nums}
.wl-region-tree{display:flex;flex-direction:column;gap:1px}
.wl-region-row{display:flex;align-items:center;gap:5px;padding:4px 5px;border-radius:6px;cursor:pointer;font-size:12px;border:none;background:transparent;color:var(--wl-faint);text-align:left;width:100%}
.wl-region-row:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-region-row.is-active{background:var(--wl-sel);color:var(--wl-text);font-weight:600}
.wl-region-row .wl-dot{width:8px;height:8px;border-radius:3px}
.wl-region-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-region-count{font-size:10px;color:var(--wl-dim)}
.wl-stage-canvas{flex:1;min-width:0;min-height:0;position:relative;border:1px solid var(--wl-border);border-radius:14px;overflow:hidden;background:var(--wl-surface2)}
.wl-map-bg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 20% 0%,color-mix(in srgb,var(--wl-accent) 7%,transparent),transparent 55%),radial-gradient(100% 100% at 100% 100%,color-mix(in srgb,#3d9a8b 8%,transparent),transparent 60%)}
.wl-map-svg{position:relative;width:100%;height:100%;display:block;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.wl-map-svg.is-panning{cursor:grabbing}
.wl-map-svg.is-editing{cursor:default}
.wl-story-halo{animation:wl-story-pulse 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes wl-story-pulse{0%,100%{opacity:.2;stroke-width:1.2}50%{opacity:.75;stroke-width:2.2}}
.wl-map-svg text{user-select:none;-webkit-user-select:none;pointer-events:none}
.wl-map-controls{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:1px;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:9px;padding:3px;box-shadow:0 4px 14px rgba(0,0,0,.12);z-index:6}
.wl-map-controls .wl-iconbtn{width:30px;height:30px}
.wl-map-legend{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:calc(100% - 360px);background:color-mix(in srgb,var(--wl-overlay) 88%,transparent);border:1px solid var(--wl-border);border-radius:9px;padding:5px 9px;font-size:10.5px;color:var(--wl-muted);z-index:6;backdrop-filter:blur(6px)}
.wl-legend-item{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.wl-legend-pin{display:inline-block;width:11px;height:11px;border-radius:50%;border:1.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.wl-legend-diamond{display:inline-block;width:9px;height:9px;transform:rotate(45deg);border-radius:2px;background:#3d4352;border:1px solid #fff}
.wl-map-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;padding:30px}
.wl-map-empty>.wl-empty{pointer-events:auto;background:var(--wl-overlay);max-width:420px}
.wl-detail{position:absolute;right:12px;top:12px;width:308px;max-height:calc(100% - 76px);overflow:auto;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:13px;z-index:8;display:flex;flex-direction:column;gap:9px;animation:wl-rise .15s ease}
.wl-detail-head{display:flex;align-items:flex-start;gap:8px}
.wl-detail-titles{flex:1;min-width:0}
.wl-detail-kicker{font-size:10.5px;color:var(--wl-muted);letter-spacing:.04em;margin-bottom:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-detail-title{font-size:14.5px;font-weight:680;line-height:1.4;margin:0;word-break:break-word}
.wl-detail-text{font-size:12.5px;line-height:1.65;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-detail-excerpt{max-height:180px;overflow:auto;padding-right:3px}
.wl-detail-actions{display:flex;gap:6px;flex-wrap:wrap}
.wl-detail-meta{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--wl-muted)}
.wl-detail-meta b{font-weight:550;color:var(--wl-faint);margin-right:5px}
.wl-stage.is-narrow .wl-stage-side{display:none}
.wl-stage.is-narrow .wl-detail{width:min(300px,calc(100% - 24px));max-height:58%}
.wl-mobile-filters{display:none}

/* ---------- timeline ---------- */
.wl-timeline{flex:none;display:flex;align-items:center;gap:12px;border:1px solid var(--wl-border);border-radius:12px;background:var(--wl-surface);padding:9px 13px;flex-wrap:wrap}
.wl-tl-mode{display:flex;align-items:center;gap:7px;flex:none}
.wl-tl-play{width:32px;height:32px;border-radius:50%;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);display:grid;place-items:center;cursor:pointer;flex:none}
.wl-tl-play:hover{background:var(--wl-hover)}
.wl-tl-play.is-playing{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-tl-select{height:32px;width:auto;max-width:180px;font-size:12px}
.wl-tl-body{flex:1;min-width:220px;display:flex;flex-direction:column;gap:2px}
.wl-tl-slider{position:relative;height:24px;display:flex;align-items:center}
.wl-tl-slider input[type=range]{width:100%;accent-color:var(--wl-accent);cursor:pointer;height:18px;margin:0}
.wl-tl-ticks{position:relative;height:13px;margin:0 7px}
.wl-tl-tick{position:absolute;top:0;width:1px;height:5px;background:var(--wl-border2);transform:translateX(-50%)}
.wl-tl-tick.is-chapter{height:8px;width:2px;background:var(--wl-accent);opacity:.7}
.wl-tl-tick.is-active{background:var(--wl-accent);height:9px;width:2px;opacity:1}
.wl-tl-now{flex:none;min-width:74px;text-align:right;font-variant-numeric:tabular-nums;font-size:12px;font-weight:600}
.wl-tl-status{display:flex;gap:5px;flex-wrap:wrap;align-items:center;flex:none}
.wl-tl-hint{font-size:10.5px;color:var(--wl-dim);white-space:nowrap}

/* ---------- people / graph ---------- */
.wl-people-side-item{display:flex;align-items:center;gap:8px;border:1px solid transparent;background:transparent;color:var(--wl-text);padding:6px 7px;border-radius:9px;cursor:pointer;text-align:left;width:100%}
.wl-people-side-item:hover{background:var(--wl-hover)}
.wl-people-side-item.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-avatar{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:650;font-size:12px;color:#fff;flex:none;background:var(--avatar-color,#6f8299);position:relative}
.wl-avatar.is-dead{filter:grayscale(1);opacity:.65}
.wl-people-side-copy{flex:1;min-width:0}
.wl-people-side-name{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-people-side-sub{font-size:10.5px;color:var(--wl-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-graph-wrap{flex:1;min-width:0;min-height:0;position:relative;border:1px solid var(--wl-border);border-radius:14px;overflow:hidden;background:var(--wl-surface2);display:flex;flex-direction:column}
.wl-people-head{flex:none;display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);flex-wrap:wrap;position:relative;z-index:2}
.wl-people-head .wl-avatar{width:42px;height:42px;font-size:16px}
.wl-people-head-main{flex:1;min-width:190px}
.wl-people-name{font-size:16px;font-weight:700;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-people-sub{font-size:11.5px;color:var(--wl-muted);margin-top:2px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-people-head-actions{display:flex;gap:6px;flex-wrap:wrap}
.wl-graph-svg{flex:1;width:100%;min-height:0;display:block}
.wl-graph-empty{position:absolute;inset:62px 0 0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.wl-graph-empty>.wl-empty{pointer-events:auto;max-width:380px;background:var(--wl-overlay)}
.wl-graph-legend{position:absolute;left:12px;bottom:10px;display:flex;gap:9px;flex-wrap:wrap;font-size:10.5px;color:var(--wl-muted);background:color-mix(in srgb,var(--wl-overlay) 88%,transparent);border:1px solid var(--wl-border);border-radius:9px;padding:5px 9px;max-width:calc(100% - 24px);backdrop-filter:blur(6px)}
.wl-graph-legend span{display:inline-flex;align-items:center;gap:4px}
.wl-group-title{font-size:11px;color:var(--wl-muted);font-weight:650;letter-spacing:.04em;margin:8px 2px 3px}

/* ---------- stories / lore ---------- */
.wl-story-layout{display:grid;grid-template-columns:296px minmax(0,1fr);gap:16px;align-items:start}
.wl-list-panel{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);overflow:hidden;display:flex;flex-direction:column;position:sticky;top:0;max-height:calc(100vh - 160px)}
.wl-list-head{padding:10px 11px;border-bottom:1px solid var(--wl-border);display:flex;flex-direction:column;gap:7px}
.wl-list-scroll{overflow:auto;padding:6px}
.wl-list-item{display:block;width:100%;text-align:left;border:1px solid transparent;background:transparent;color:var(--wl-text);border-radius:9px;padding:8px 9px;cursor:pointer;margin-bottom:2px}
.wl-list-item:hover{background:var(--wl-hover)}
.wl-list-item.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-list-title{font-size:12.8px;font-weight:600;line-height:1.4;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-list-sub{font-size:11px;color:var(--wl-muted);margin-top:2px;line-height:1.45}
.wl-reader{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);padding:18px 20px;min-width:0}
.wl-reader-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.wl-reader-title{font-size:20px;font-weight:700;margin:4px 0 6px;line-height:1.35}
.wl-reader-logline{font-size:13px;color:var(--wl-faint);line-height:1.65;margin:0 0 10px}
.wl-prose{font-size:13.5px;line-height:1.85;white-space:pre-wrap;word-break:break-word;color:var(--wl-text)}
.wl-prose.is-muted{color:var(--wl-dim)}
.wl-reader-meta{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 14px}
.wl-chapter{border-left:2px solid var(--wl-border);padding:2px 0 2px 12px;margin:9px 0}
.wl-chapter-title{font-weight:600;font-size:12.5px}
.wl-chapter-sub{font-size:11.5px;color:var(--wl-muted);margin-top:2px;line-height:1.5}
.wl-story-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--wl-border)}
.wl-lore-card{border:1px solid var(--wl-border);border-radius:12px;padding:13px 14px;background:var(--wl-surface)}
.wl-lore-card.is-focused{border-color:var(--wl-accent);box-shadow:0 0 0 3px var(--wl-sel)}
.wl-lore-card h4{margin:0 0 6px;font-size:13.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-lore-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.wl-note-item{font-size:11.5px;color:var(--wl-muted);line-height:1.55;border-left:2px solid var(--wl-warn);padding:4px 8px;background:color-mix(in srgb,var(--wl-warn) 6%,transparent);border-radius:0 6px 6px 0;margin-top:6px;white-space:pre-wrap}
.wl-story-card{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);padding:14px 15px;display:flex;flex-direction:column;gap:8px}

/* ---------- global search / generate ---------- */
.wl-search-modal .wl-modal-body{padding-top:2px}
.wl-search-input-row{display:flex;align-items:center;gap:8px;border:1px solid var(--wl-border);border-radius:11px;padding:0 12px;height:44px;background:var(--wl-surface)}
.wl-search-input-row:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-search-input-row input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--wl-text);font-size:14.5px;height:100%}
.wl-search-filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}
.wl-search-time{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--wl-muted)}
.wl-search-time .wl-input{width:84px;height:30px;font-size:12px}
.wl-search-results{display:flex;flex-direction:column;gap:3px;max-height:min(56vh,520px);overflow:auto;margin-top:6px}
.wl-search-group{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.05em;padding:9px 6px 3px}
.wl-search-result{display:flex;align-items:flex-start;gap:9px;border:none;background:transparent;color:var(--wl-text);text-align:left;padding:8px 9px;border-radius:9px;cursor:pointer;width:100%}
.wl-search-result:hover{background:var(--wl-hover)}
.wl-search-result-main{flex:1;min-width:0}
.wl-search-result-title{font-size:13px;font-weight:600;line-height:1.4;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-search-result-snippet{font-size:11.5px;color:var(--wl-muted);line-height:1.55;margin-top:2px;word-break:break-word}
.wl-search-result-snippet mark{background:color-mix(in srgb,var(--wl-warn) 35%,transparent);color:inherit;border-radius:2px;padding:0 1px}
.wl-search-result-meta{font-size:10.5px;color:var(--wl-dim);flex:none;margin-top:2px;white-space:nowrap}
.wl-search-empty{padding:30px 12px;text-align:center;color:var(--wl-muted);font-size:12.5px}
.wl-gen-preview{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:12px 14px;max-height:min(40vh,360px);overflow:auto;white-space:pre-wrap;font-size:12.8px;line-height:1.75;word-break:break-word}
.wl-gen-prompt{width:100%;min-height:120px;font-size:11.5px}
.wl-gen-progress{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:11px;font-size:12.5px;color:var(--wl-text)}
.wl-gen-meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-gen-structure{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface2);padding:10px 12px;display:flex;flex-direction:column;gap:9px;max-height:230px;overflow:auto}
.wl-gen-structure-title{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.06em}
.wl-gen-block{display:flex;flex-direction:column;gap:4px}
.wl-gen-block-title{font-size:11.5px;font-weight:650;color:var(--wl-faint)}
.wl-gen-item{border-left:2px solid var(--wl-border2);padding:2px 0 2px 8px}
.wl-gen-item-head{font-size:12px;font-weight:600;line-height:1.5}
.wl-gen-item-sub{font-size:11.5px;color:var(--wl-muted);line-height:1.55;margin-top:1px}
.wl-gen-effects{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.wl-gen-effects .wl-badge{height:auto;white-space:normal;line-height:1.45;padding:2px 6px;text-align:left}
.wl-pick-list{display:flex;flex-wrap:wrap;gap:6px}

/* ---------- menus / popovers ---------- */
.wl-menu-wrap{position:relative;display:inline-flex}
.wl-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:230px;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:11px;box-shadow:0 12px 34px rgba(0,0,0,.2);padding:6px;z-index:60;max-height:min(420px,70vh);overflow:auto;animation:wl-rise .12s ease}
.wl-menu.is-right{left:auto;right:0}
.wl-menu-item{display:flex;align-items:center;gap:8px;width:100%;border:none;background:transparent;color:var(--wl-text);padding:7px 9px;border-radius:8px;font-size:12.5px;cursor:pointer;text-align:left}
.wl-menu-item:hover{background:var(--wl-hover)}
.wl-menu-item.is-active{background:var(--wl-sel);color:var(--wl-text);font-weight:600}
.wl-menu-item.is-danger{color:var(--wl-danger)}
.wl-menu-sep{height:1px;background:var(--wl-border);margin:5px 4px}
.wl-menu-label{font-size:10.5px;color:var(--wl-muted);padding:5px 9px 3px;letter-spacing:.05em;font-weight:650}
.wl-menu-note{font-size:11px;color:var(--wl-muted);padding:2px 9px 6px;line-height:1.5}

/* ---------- drop zone, mini timeline ---------- */
.wl-drop{border:1.5px dashed var(--wl-border2);border-radius:12px;padding:18px;text-align:center;color:var(--wl-muted);font-size:12.5px;cursor:pointer;background:var(--wl-surface2)}
.wl-drop:hover,.wl-drop.is-over{border-color:var(--wl-accent);color:var(--wl-text);background:var(--wl-sel)}
.wl-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:12px;line-height:1.55}
.wl-kv dt{color:var(--wl-muted)}
.wl-kv dd{margin:0;min-width:0}

/* ---------- responsive ---------- */
@container wl-topbar (max-width:1080px){
  .wl-top-search{min-width:0;width:36px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-brand-sub{display:none}
  .wl-nav-btn{padding:0 11px}
  .wl-project-btn{max-width:170px;margin-left:4px}
}
@container wl-topbar (max-width:900px){
  .wl-brand-copy{display:none}
  .wl-project-btn{margin-left:0;max-width:140px}
  .wl-nav-btn .wl-nav-label{display:none}
  .wl-nav-btn{padding:0 10px}
  .wl-topbar{gap:10px;padding:0 12px}
}
@container wl-main (max-width:930px){
  .wl-analyze-grid{grid-template-columns:1fr}
  .wl-story-layout{grid-template-columns:236px minmax(0,1fr)}
  .wl-stage-side{width:204px}
  .wl-reconcile-layout{grid-template-columns:1fr}
  .wl-plan-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  .wl-page{padding:18px 16px 40px}
}
@container wl-main (max-width:700px){
  .wl-story-layout{grid-template-columns:1fr}
  .wl-list-panel{position:static;max-height:280px}
  .wl-form-grid,.wl-form-grid.cols-3{grid-template-columns:1fr}
  .wl-span-2,.wl-span-3{grid-column:auto}
  .wl-camo-grid{grid-template-columns:1fr}
  .wl-hc-quote{font-size:16px}
  .wl-stage-side{display:none}
  .wl-stage.is-mobile-open .wl-stage-side{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(262px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-mobile-filters{display:inline-flex}
  .wl-detail{width:min(280px,calc(100% - 20px));top:auto;bottom:10px;right:10px;max-height:52%}
  .wl-map-legend{max-width:calc(100% - 24px)}
  .wl-page{padding:14px 12px 36px}
}
@media (max-width:1180px){
  .wl-top-search{min-width:0;width:36px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-analyze-grid{grid-template-columns:1fr}
  .wl-story-layout{grid-template-columns:250px minmax(0,1fr)}
}
@media (max-width:980px){
  .wl-topbar{gap:8px;padding:0 12px}
  .wl-brand-copy{display:none}
  .wl-project-btn{margin-left:0;max-width:150px}
  .wl-nav-btn{padding:0 10px}
  .wl-stage-side{width:206px}
  .wl-stage-wrap{padding:10px}
  .wl-page{padding:16px 14px 36px}
  .wl-reconcile-layout{grid-template-columns:1fr}
  .wl-plan-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:780px){
  .wl-nav-btn span.wl-nav-label{display:none}
  .wl-nav-btn{padding:0 10px}
  .wl-stage-side{display:none}
  .wl-stage{position:relative}
  .wl-stage.is-mobile-open .wl-stage-side{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(262px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-mobile-filters{display:inline-flex}
  .wl-story-layout{grid-template-columns:1fr}
  .wl-list-panel{position:static;max-height:280px}
  .wl-form-grid,.wl-form-grid.cols-3{grid-template-columns:1fr}
  .wl-span-2,.wl-span-3{grid-column:auto}
  .wl-camo-grid{grid-template-columns:1fr}
  .wl-hc-quote{font-size:16px}
  .wl-detail{width:min(280px,calc(100% - 20px));top:auto;bottom:10px;right:10px;max-height:52%}
  .wl-map-legend{max-width:calc(100% - 24px)}
  .wl-people-head{padding:10px}
  .wl-timeline{padding:8px 10px;gap:8px}
  .wl-tl-mode{order:1}.wl-tl-body{order:3;flex-basis:100%}.wl-tl-now{order:2;margin-left:auto}.wl-tl-status{order:4}
}
@media (prefers-reduced-motion:reduce){
  .wl-root *,.wl-root *::before,.wl-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
}

/* ============================================================
   v2 · 快捷键 / 存档 / AI 共创 / 舞台信息边栏 / 章节工坊
   ============================================================ */
.wl-topbar{gap:10px;padding:0 16px}
.wl-project-btn{margin-left:0}
.wl-brand-copy{min-width:44px}
.wl-nav-btn{padding:0 11px}
.wl-top-right{gap:6px}
.wl-top-tools{display:flex;align-items:center;gap:1px;margin-right:2px}
.wl-top-tool{width:31px;height:31px;border-radius:8px;display:grid;place-items:center;border:none;background:transparent;color:var(--wl-muted);cursor:pointer;flex:none;padding:0}
.wl-top-tool:hover:not(:disabled){background:var(--wl-hover);color:var(--wl-text)}
.wl-top-tool:focus-visible{outline:2px solid var(--wl-accent);outline-offset:1px}
.wl-top-tool:disabled{opacity:.3;cursor:not-allowed}
.wl-top-help{color:var(--wl-faint)}
.wl-top-search{min-width:150px;padding:0 8px 0 10px;gap:6px}
.wl-top-search span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-page-desc{max-width:820px;line-height:1.6}
.wl-page-sub{margin:5px 0 0;max-width:920px;color:var(--wl-muted);font-size:12.5px;line-height:1.6}
.wl-page-actions{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-linkbtn{border:none;background:transparent;color:var(--wl-accent);font-size:12px;font-weight:600;cursor:pointer;padding:0;text-align:left}
.wl-linkbtn:hover{text-decoration:underline}
.wl-badge.is-gold{background:color-mix(in srgb,#e0a13a 16%,transparent);color:#9a6a1a;border:1px solid color-mix(in srgb,#e0a13a 36%,transparent)}
.wl-badge.is-high{background:color-mix(in srgb,var(--wl-danger) 14%,transparent);color:var(--wl-danger)}
.wl-badge.is-medium{background:color-mix(in srgb,var(--wl-warn) 16%,transparent);color:color-mix(in srgb,var(--wl-warn) 75%,var(--wl-text))}
.wl-badge.is-low{background:var(--wl-hover);color:var(--wl-faint)}
.wl-foot-note{font-size:11.5px;color:var(--wl-muted);line-height:1.5}
.wl-row-act{border:none;background:transparent;color:var(--wl-dim);width:22px;height:22px;border-radius:6px;display:inline-grid;place-items:center;cursor:pointer;flex:none;padding:0}
.wl-row-act:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-row-act[aria-pressed="true"]{color:#c2903f}
.wl-readonly{display:flex;align-items:center;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:7px}

/* ---------- AI studio ---------- */
.wl-modal-body.wl-ai-modal-body{padding:0;overflow:hidden;display:flex;flex-direction:column;min-height:0}
.wl-ai-studio{display:flex;min-height:0;flex:1;height:min(76vh,760px)}
.wl-ai-threads{width:210px;flex:none;border-right:1px solid var(--wl-border);background:var(--wl-surface);display:flex;flex-direction:column;min-height:0}
.wl-ai-threads-head{padding:12px 10px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px}
.wl-ai-threads-title{font-size:11.5px;font-weight:650;color:var(--wl-muted);display:flex;align-items:center;gap:5px;letter-spacing:.03em}
.wl-ai-thread-list{flex:1;min-height:0;overflow:auto;padding:0 6px 10px;display:flex;flex-direction:column;gap:3px}
.wl-ai-empty-small,.wl-side-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);padding:8px 8px;background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:9px}
.wl-side-empty.small{padding:6px 8px;font-size:11px}
.wl-ai-thread{display:flex;align-items:center;gap:2px;border-radius:9px;padding:2px 3px 2px 0}
.wl-ai-thread:hover{background:var(--wl-hover)}
.wl-ai-thread.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-ai-thread-main{flex:1;min-width:0;border:none;background:transparent;text-align:left;cursor:pointer;padding:6px 7px;display:flex;flex-direction:column;gap:2px;color:var(--wl-text)}
.wl-ai-thread-title{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-ai-thread-meta{font-size:10px;color:var(--wl-muted)}
.wl-ai-main{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0;padding:12px 14px 12px;gap:8px;background:var(--wl-overlay)}
.wl-ai-mode-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;flex:none}
.wl-ai-context-summary{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--wl-faint);flex:none}
.wl-ai-context-summary>button{margin-left:auto}
.wl-ai-context{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:10px 12px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;flex:none;max-height:230px;overflow:auto}
.wl-ai-context-col{min-width:0;display:flex;flex-direction:column;gap:8px}
.wl-ai-conflict-box{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:9px 11px;display:flex;flex-direction:column;gap:7px;flex:none}
.wl-ai-conflict-head{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.wl-ai-conflict-sides{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wl-ai-side{background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:3px;min-width:0}
.wl-ai-side b{font-size:12px}
.wl-ai-side span{font-size:11.5px;color:var(--wl-muted);line-height:1.55}
.wl-ai-plan-chips{display:flex;gap:5px;flex-wrap:wrap}
.wl-ai-messages{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:4px 2px 6px;scroll-behavior:smooth}
.wl-ai-msg{display:flex;flex-direction:column;gap:3px;max-width:88%;flex:none}
.wl-ai-msg.is-user{align-self:flex-end;align-items:flex-end}
.wl-ai-msg.is-assistant{align-self:flex-start;align-items:flex-start}
.wl-ai-msg-role{font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:0 3px}
.wl-ai-msg-body{font-size:13px;line-height:1.72;white-space:pre-wrap;word-break:break-word;border-radius:12px;padding:9px 12px;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text)}
.wl-ai-msg.is-user .wl-ai-msg-body{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-ai-msg.is-loading .wl-ai-msg-body{display:flex;align-items:center;gap:7px;color:var(--wl-muted);background:var(--wl-surface2);font-size:12px}
.wl-ai-empty{flex:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:9px;padding:10px 6px;min-height:180px}
.wl-ai-empty-icon{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);margin-bottom:4px}
.wl-ai-empty h3{margin:0;font-size:16px;font-weight:680}
.wl-ai-empty p{margin:0 0 4px;font-size:12.5px;line-height:1.65;color:var(--wl-muted);max-width:480px}
.wl-ai-starter{border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:10px;padding:7px 11px;font-size:12px;line-height:1.45;text-align:left;cursor:pointer;max-width:100%}
.wl-ai-starter:hover{border-color:var(--wl-sel-border);background:var(--wl-sel)}
.wl-ai-composer{flex:none;border-top:1px solid var(--wl-border);padding-top:9px;display:flex;flex-direction:column;gap:7px;background:var(--wl-overlay)}
.wl-ai-input{width:100%;min-height:74px;max-height:190px;resize:vertical;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:11px;padding:9px 11px;font-size:13px;line-height:1.6;font-family:inherit;outline:none}
.wl-ai-input:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-ai-composer-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-ai-error{display:flex;align-items:flex-start;gap:7px;border:1px solid color-mix(in srgb,var(--wl-danger) 35%,transparent);background:color-mix(in srgb,var(--wl-danger) 8%,transparent);color:var(--wl-danger);border-radius:9px;padding:7px 9px;font-size:12px;line-height:1.55;flex:none}
.wl-ai-error .wl-row-act{color:var(--wl-danger);margin-left:auto}
.wl-ai-preview{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding-right:3px}
.wl-ai-preview-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;position:sticky;top:0;background:var(--wl-overlay);padding-bottom:6px;z-index:1}
.wl-ai-preview-head h3{margin:0 0 2px;font-size:15px}
.wl-ai-preview-head p{margin:0}
.wl-ai-result-box{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:10px;padding:9px 11px;display:flex;flex-direction:column;gap:4px;font-size:12.5px;line-height:1.6}
.wl-ai-result-box b{font-size:11.5px;color:var(--wl-muted);font-weight:650}
.wl-ai-result-box p{margin:0;white-space:pre-wrap}
.wl-ai-extra-lore{border:1px solid var(--wl-border);border-radius:8px;padding:7px 9px;background:var(--wl-surface2);display:flex;flex-direction:column;gap:4px}
.wl-ai-extra-lore>div{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-ai-extra-lore p{margin:0;font-size:12px;line-height:1.6;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-ai-extra-list{display:flex;flex-direction:column;gap:6px;border-top:1px dashed var(--wl-border);padding-top:7px}
.wl-ai-preview-actions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap;padding:3px 0 10px}
.wl-ai-draft-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-ai-draft-head h3{margin:0 0 2px;font-size:15px}
.wl-ai-draft-badges{display:flex;gap:5px;flex-wrap:wrap}
.wl-ai-unresolved{font-size:11.5px;line-height:1.6;color:#9a6a1a;background:color-mix(in srgb,#e0a13a 10%,transparent);border:1px solid color-mix(in srgb,#e0a13a 30%,transparent);border-radius:8px;padding:7px 9px}
.wl-ai-unresolved b{display:block;font-weight:650}
.wl-ai-draft-chapters{display:flex;flex-direction:column;gap:8px}
.wl-ai-chapter-preview{border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface);overflow:hidden}
.wl-ai-chapter-preview>summary{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 10px;cursor:pointer;font-size:12.5px;list-style:none}
.wl-ai-chapter-preview>summary::-webkit-details-marker{display:none}
.wl-ai-chapter-preview>summary::before{content:'▸';color:var(--wl-muted);font-size:11px;margin-right:1px}
.wl-ai-chapter-preview[open]>summary::before{content:'▾'}
.wl-ai-chapter-meta{font-size:11px;color:var(--wl-muted);padding:0 11px 5px 24px;line-height:1.6}
.wl-ai-pre{white-space:pre-wrap;word-break:break-word;margin:0}
.wl-ai-chapter-body{font-size:12.5px;line-height:1.78;padding:2px 12px 10px;max-height:260px;overflow:auto;color:var(--wl-text)}
.wl-ai-chapter-events{padding:0 12px 10px;display:flex;flex-direction:column;gap:4px}
.wl-ai-event-preview{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;background:var(--wl-surface2);border-radius:7px;padding:4px 7px}
.wl-ai-draft-block{display:flex;flex-direction:column;gap:6px}
.wl-ai-draft-block-title{font-size:11.5px;font-weight:650;color:var(--wl-muted);letter-spacing:.03em}
.wl-ai-draft-summary{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-ai-reconcile-result{display:flex;flex-direction:column;gap:9px}

/* ---------- saves & shortcuts ---------- */
.wl-saves-modal{display:flex;flex-direction:column;gap:18px;padding-bottom:4px}
.wl-save-form{display:flex;flex-direction:column;gap:10px;background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:12px;padding:12px}
.wl-save-form .wl-btn{align-self:flex-start}
.wl-save-lists{display:flex;flex-direction:column;gap:16px}
.wl-save-section{display:flex;flex-direction:column;gap:7px}
.wl-save-section-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:650;color:var(--wl-faint)}
.wl-save-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;border:1px solid var(--wl-border);border-radius:10px;padding:9px 11px;background:var(--wl-surface)}
.wl-save-copy{flex:1;min-width:180px;display:flex;flex-direction:column;gap:2px}
.wl-save-name{font-size:12.5px;font-weight:650;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-save-actions{display:flex;gap:5px;flex-wrap:wrap}
.wl-save-tip{display:flex;gap:7px;align-items:flex-start;font-size:11.5px;line-height:1.65;color:var(--wl-muted);background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:9px;padding:8px 10px}
.wl-shortcuts{display:flex;flex-direction:column;gap:16px;padding-bottom:6px}
.wl-shortcut-group{display:flex;flex-direction:column;gap:4px}
.wl-shortcut-title{font-size:12px;font-weight:680;color:var(--wl-faint);letter-spacing:.03em}
.wl-shortcut-row{display:flex;align-items:baseline;gap:10px;padding:5px 0;border-bottom:1px dashed var(--wl-border);font-size:12px;line-height:1.6}
.wl-shortcut-row kbd{flex:none;min-width:170px;font-family:inherit;font-size:11px;font-weight:600;color:var(--wl-text);background:var(--wl-surface2);border:1px solid var(--wl-border);border-bottom-width:2px;border-radius:6px;padding:2px 7px;white-space:normal}
.wl-shortcut-row span{color:var(--wl-faint)}

/* ---------- stage: info sidebar ---------- */
.wl-stage-side-rich{width:304px;padding:0;gap:0;overflow:auto;position:relative}
.wl-side-quick{display:flex;gap:5px;flex-wrap:wrap;padding:10px 9px 8px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);position:sticky;top:0;z-index:4}
.wl-side-quick .wl-btn{flex:1 1 auto;justify-content:center}
.wl-side-section{border-bottom:1px solid var(--wl-border);padding:0 9px}
.wl-side-section:last-child{border-bottom:none;padding-bottom:8px}
.wl-side-section-head{display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:37px}
.wl-side-toggle{flex:1;min-width:0;display:flex;align-items:center;gap:5px;border:none;background:transparent;color:var(--wl-text);font-size:12px;font-weight:650;cursor:pointer;padding:6px 2px;text-align:left}
.wl-side-toggle:hover{color:var(--wl-accent)}
.wl-side-sec-icon{color:var(--wl-muted);flex:none}
.wl-side-section-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-section-count{flex:none;font-size:10.5px;color:var(--wl-dim);font-weight:500;padding:1px 5px;border-radius:6px;background:var(--wl-surface2);white-space:nowrap}
.wl-side-section-actions{display:flex;align-items:center;gap:1px;flex:none}
.wl-side-section-body{padding:0 0 10px}
.wl-side-list{display:flex;flex-direction:column;gap:2px}
.wl-side-layer{display:flex;align-items:center;gap:3px;border-radius:8px;padding:1px 2px}
.wl-side-layer:hover{background:var(--wl-hover)}
.wl-side-layer.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-side-layer-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 4px;text-align:left;font-size:12px}
.wl-side-layer-dot,.wl-series-dot,.wl-lore-dot,.wl-route-dot{width:9px;height:9px;border-radius:3px;flex:none;display:inline-block}
.wl-side-layer-name,.wl-series-dot+.wl-side-row-name{font-weight:600}
.wl-side-layer-name{flex:none;max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-layer-kind{font-size:10px;color:var(--wl-dim);white-space:nowrap}
.wl-side-layer-scope{font-size:10px;color:var(--wl-muted);white-space:nowrap;max-width:70px;overflow:hidden;text-overflow:ellipsis}
.wl-side-count{font-size:10px;color:var(--wl-dim);white-space:nowrap;flex:none;margin-left:auto;padding-left:4px}
.wl-side-note{font-size:11px;line-height:1.6;color:var(--wl-muted);padding:6px 7px;background:var(--wl-surface2);border-radius:8px;margin-top:5px}
.wl-filter-group{display:flex;flex-direction:column;gap:5px}
.wl-filter-group-title{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:650;color:var(--wl-muted)}
.wl-filter-row{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--wl-faint)}
.wl-chip-row{display:flex;flex-wrap:wrap;gap:4px}
.wl-chip-row .wl-chip{height:21px;font-size:10.5px;padding:0 7px}
.wl-lore-group{display:flex;flex-direction:column;gap:2px}
.wl-lore-group-title{display:flex;align-items:center;gap:5px;font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:4px 2px 2px}
.wl-lore-badge{width:24px;height:24px;border-radius:7px;display:inline-grid;place-items:center;color:#fff;background:var(--lore-color,#8796a8);font-size:11.5px;font-weight:700;flex:none}
.wl-lore-badge.sm{width:19px;height:19px;border-radius:5px;font-size:10px}
.wl-route-badge{width:28px;height:28px;border-radius:8px;display:inline-grid;place-items:center;background:color-mix(in srgb,var(--route-color,#8b7a63) 16%,transparent);color:var(--route-color,#8b7a63);flex:none}
.wl-route-dot{width:10px;height:10px;border-radius:50%}
.wl-side-row{display:flex;align-items:center;gap:2px;border-radius:8px;min-width:0}
.wl-side-row:hover{background:var(--wl-hover)}
.wl-side-row.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-side-row-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 4px;text-align:left;font-size:12px;line-height:1.35}
.wl-side-row-name{flex:0 1 auto;min-width:0;max-width:58%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:550}
.wl-side-row-sub{flex:1 1 auto;min-width:0;font-size:10.5px;color:var(--wl-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-flag{font-size:9.5px;font-weight:700;color:#9a6a1a;background:color-mix(in srgb,#e0a13a 16%,transparent);border:1px solid color-mix(in srgb,#e0a13a 35%,transparent);border-radius:4px;padding:0 3px;line-height:15px}
.wl-side-layer-hint{font-size:10px;color:var(--wl-dim);align-self:center;margin-right:auto;padding-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-section-actions .wl-side-layer-hint{max-width:64px}
.wl-region-tree{display:flex;flex-direction:column;gap:1px}
.wl-tree-row{display:flex;align-items:center;gap:2px;border-radius:8px;min-width:0}
.wl-tree-row:hover{background:var(--wl-hover)}
.wl-tree-row.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-tree-lead{display:flex;align-items:center;gap:1px;flex:1;min-width:0}
.wl-tree-caret{width:18px;height:22px;display:inline-grid;place-items:center;border:none;background:transparent;color:var(--wl-dim);cursor:pointer;flex:none;padding:0;border-radius:5px}
.wl-tree-caret:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-tree-caret-spacer{width:18px;flex:none}
.wl-tree-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 3px;text-align:left;font-size:12px;line-height:1.35}
.wl-tree-name{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:550}
.wl-tree-count{font-size:10px;color:var(--wl-dim);flex:none;padding-right:2px}
.wl-layer-dot{width:8px;height:8px;flex:none;display:inline-block}
.wl-layer-mini{font-size:9px;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:5px;padding:0 3px;line-height:14px;flex:none}
.wl-series-group{display:flex;flex-direction:column;gap:2px;border:1px solid var(--wl-border);border-radius:9px;padding:4px;background:var(--wl-surface2)}
.wl-series-head{display:flex;align-items:center;gap:1px;flex-wrap:nowrap}
.wl-series-head .wl-side-row-main{padding:4px 3px;gap:4px}
.wl-series-head .wl-side-row-name{max-width:110px;font-weight:650}
.wl-series-head .wl-side-row-sub{font-size:10px;flex:1 1 40px;text-align:right}
.wl-series-head .wl-side-row-sub{display:none}
.wl-series-head .wl-side-row-name{max-width:none;flex:1}
.wl-series-head .wl-side-count{padding-left:2px}
.wl-chapter-list{display:flex;flex-direction:column;gap:1px;padding-left:8px;border-left:1px solid var(--wl-border);margin-left:8px}
.wl-chapter-row{padding:0;gap:2px}
.wl-chapter-row .wl-side-row-main{gap:5px;padding:4px 3px}
.wl-chapter-row .wl-side-row-name{max-width:120px;font-weight:550}
.wl-chapter-row .wl-side-row-sub{font-size:10px;text-align:right;flex:1 1 40px}
.wl-chapter-index{font-size:9.5px;font-weight:650;color:var(--wl-muted);background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:4px;min-width:20px;height:17px;display:inline-grid;place-items:center;flex:none;font-variant-numeric:tabular-nums}
.wl-ch-status{height:17px;font-size:9px;padding:0 4px;flex:none}
.wl-ch-status.is-active{background:var(--wl-accent);color:#fff}
.wl-ch-status.is-past{background:var(--wl-hover);color:var(--wl-faint)}
.wl-ch-status.is-future{background:transparent;border:1px dashed var(--wl-border2);color:var(--wl-muted)}
.wl-ch-status.is-other{opacity:.55}
.wl-anchor-act{width:20px}
.wl-picked-index{font-size:9.5px;font-weight:700;color:#fff;background:var(--wl-accent);border-radius:50%;width:17px;height:17px;display:inline-grid;place-items:center;flex:none}
.wl-insp-side-row .wl-side-row-name{max-width:135px}
.wl-nav-empty{padding:12px 8px;display:flex;flex-direction:column;gap:8px;font-size:12px;line-height:1.65;color:var(--wl-muted)}
.wl-nav-empty p{margin:0}

/* stage overlays v2 */
.wl-layer-tabs{position:absolute;left:12px;top:12px;z-index:6;display:flex;align-items:center;gap:4px;max-width:calc(100% - 340px);overflow:auto;background:color-mix(in srgb,var(--wl-overlay) 90%,transparent);border:1px solid var(--wl-border);border-radius:11px;padding:3px;box-shadow:0 3px 12px rgba(0,0,0,.08);backdrop-filter:blur(8px)}
.wl-layer-tab{display:inline-flex;align-items:center;gap:5px;height:27px;padding:0 9px;border:none;border-radius:8px;background:transparent;color:var(--wl-muted);font-size:11.5px;font-weight:550;cursor:pointer;white-space:nowrap;flex:none}
.wl-layer-tab:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-layer-tab.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:650;box-shadow:0 0 0 1px var(--wl-border),0 1px 3px rgba(0,0,0,.08)}
.wl-layer-tab-dot{width:8px;height:8px;border-radius:3px;flex:none}
.wl-layer-tab-scope{font-size:10px;color:var(--wl-dim);max-width:82px;overflow:hidden;text-overflow:ellipsis}
.wl-map-legend-v2{top:auto;bottom:12px;left:12px;max-width:calc(100% - 70px);padding:6px 9px;font-size:10.5px;gap:7px 10px;line-height:1.4;border-radius:10px}
.wl-legend-lore{display:inline-block;width:10px;height:10px;border-radius:3px;background:#5f9b58;border:1px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.wl-legend-route{display:inline-block;width:16px;height:0;border-top:2px dashed #8b7a63}
.wl-detail-rich{width:330px;max-height:calc(100% - 72px);display:flex;flex-direction:column;gap:9px;z-index:7}
.wl-detail-rich .wl-detail-excerpt{max-height:150px}
.wl-detail-rich .wl-detail-meta{background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:9px;padding:8px 9px}
.wl-detail-rich .wl-detail-actions{border-top:1px dashed var(--wl-border);padding-top:8px}
.wl-route-endpoints{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-route-end{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--wl-border);background:var(--wl-surface2);color:var(--wl-text);border-radius:8px;padding:4px 8px;font-size:12px;font-weight:600;cursor:pointer}
.wl-route-end:hover{border-color:var(--wl-accent);color:var(--wl-accent)}
.wl-route-condition{border:1px solid color-mix(in srgb,#d97757 35%,transparent);background:color-mix(in srgb,#d97757 8%,transparent);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;font-size:12px;line-height:1.6}
.wl-route-condition b{font-size:10.5px;color:var(--wl-muted);font-weight:650;letter-spacing:.03em}
.wl-route-preview{display:flex;flex-direction:column;gap:6px}
.wl-route-preview-svg{width:100%;height:150px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2)}

/* timeline v2 */
.wl-tl{flex:none;display:flex;flex-direction:column;gap:6px;border:1px solid var(--wl-border);border-radius:12px;background:var(--wl-surface);padding:9px 12px 7px}
.wl-tl-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-tl-label{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.03em;flex:none}
.wl-tl-select{height:29px;max-width:230px;width:auto;font-size:12px;flex:none}
.wl-tl-now{flex:1;min-width:180px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--wl-faint)}
.wl-tl-sub{font-size:10.5px;color:var(--wl-muted)}
.wl-tl-play{display:flex;align-items:center;gap:7px;flex:none;width:auto;height:auto;border:none;background:transparent;border-radius:0}
.wl-tl-value{font-size:12.5px;font-variant-numeric:tabular-nums;min-width:58px;text-align:right}
.wl-tl-play .wl-btn{height:27px}
.wl-tl-track-wrap{padding:2px 0 0}
.wl-tl-track{position:relative;height:28px;display:flex;align-items:center;margin:0 3px}
.wl-tl-rail{position:absolute;left:0;right:0;top:15px;height:5px;border-radius:99px;background:var(--wl-border);pointer-events:none}
.wl-tl-progress{position:absolute;left:0;top:15px;height:5px;border-radius:99px;background:color-mix(in srgb,var(--wl-accent) 65%,transparent);pointer-events:none}
.wl-tl-thumb{position:absolute;top:10px;width:15px;height:15px;border-radius:50%;background:var(--wl-accent);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.28);transform:translateX(-50%);z-index:2;pointer-events:none}
.wl-tl-range{position:absolute;left:0;top:0;width:100%;height:28px;margin:0;opacity:0;cursor:pointer;z-index:3}
.wl-tl-track:hover .wl-tl-rail{background:var(--wl-border2)}
.wl-tl-tick{position:absolute;top:4px;transform:translateX(-50%);width:12px;height:20px;border:none;background:transparent;cursor:pointer;padding:0;z-index:4;display:grid;place-items:start center}
.wl-tl-tick-dot{display:block;width:2px;height:11px;border-radius:2px;background:var(--wl-border2);margin-top:2px}
.wl-tl-tick.is-event .wl-tl-tick-dot{background:#d97757;opacity:.7}
.wl-tl-tick.is-chapter .wl-tl-tick-dot{height:14px;width:3px;background:#3b6ea5}
.wl-tl-tick.is-chapter.is-fuzzy .wl-tl-tick-dot{background:repeating-linear-gradient(to bottom,#7b6bd6 0 3px,transparent 3px 6px);width:3px}
.wl-tl-tick.is-future .wl-tl-tick-dot{opacity:.35}
.wl-tl-tick.is-active .wl-tl-tick-dot{background:var(--wl-accent);opacity:1;box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 24%,transparent)}
.wl-tl-tick:hover .wl-tl-tick-dot{transform:scaleX(1.7)}
.wl-tl-bottom{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:10.5px;color:var(--wl-dim)}
.wl-tl-hint{display:flex;align-items:center;gap:4px;color:var(--wl-muted);font-size:10.5px;line-height:1.45;text-align:center;flex:1}
.wl-tl-bound{font-variant-numeric:tabular-nums;white-space:nowrap}
.wl-stage-side-rich .wl-side-section .wl-chip.is-active{color:#fff}

/* ---------- story workshop ---------- */
.wl-workshop-page{max-width:none;padding:18px 22px 30px;display:flex;flex-direction:column;gap:10px;min-height:100%}
.wl-workshop-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-workshop-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:12px;align-items:start;flex:1;min-height:0}
.wl-story-nav{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:0;max-height:calc(100vh - 235px);min-height:300px;overflow:auto;position:sticky;top:0}
.wl-story-nav-head{display:flex;align-items:center;justify-content:space-between;padding:10px 9px 8px 12px;border-bottom:1px solid var(--wl-border);position:sticky;top:0;background:var(--wl-surface);z-index:2}
.wl-story-nav-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:680;color:var(--wl-faint);letter-spacing:.03em}
.wl-story-nav-list{padding:8px 7px;display:flex;flex-direction:column;gap:8px}
.wl-nav-series{border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface2);padding:5px}
.wl-nav-series.is-active{border-color:var(--wl-sel-border);box-shadow:0 0 0 2px color-mix(in srgb,var(--wl-accent) 10%,transparent)}
.wl-nav-series-head{display:flex;align-items:center;gap:1px}
.wl-nav-series-main{flex:1;min-width:0;display:flex;align-items:center;gap:5px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:4px 3px;text-align:left;font-size:12px;font-weight:650}
.wl-nav-series-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.wl-nav-series-count{font-size:10px;color:var(--wl-dim);white-space:nowrap;flex:none}
.wl-nav-series-meta{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:0 4px 4px 22px}
.wl-nav-series-meta .wl-badge{height:17px;font-size:9.5px;padding:0 5px}
.wl-nav-chapters{display:flex;flex-direction:column;gap:2px;padding:2px 0 1px 10px;border-left:1px solid var(--wl-border);margin-left:10px}
.wl-nav-chapter{display:flex;align-items:center;gap:7px;border:none;background:transparent;color:var(--wl-faint);text-align:left;cursor:pointer;padding:5px 6px;border-radius:7px;width:100%}
.wl-nav-chapter:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-nav-chapter.is-active{background:var(--wl-sel);color:var(--wl-text);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-nav-chapter-order{font-size:10px;font-weight:650;color:var(--wl-dim);flex:none;font-variant-numeric:tabular-nums}
.wl-nav-chapter-copy{min-width:0;display:flex;flex-direction:column;gap:1px}
.wl-nav-chapter-title{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-nav-chapter-sub{font-size:10px;color:var(--wl-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-nav-chapters-empty{padding:4px 6px 4px 22px;font-size:11px;color:var(--wl-muted);display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.wl-workshop-main{min-width:0;display:flex;flex-direction:column;gap:12px}
.wl-ch-editor{border:1px solid var(--wl-border);border-radius:14px;background:var(--wl-surface);display:flex;flex-direction:column;overflow:hidden;min-height:640px}
.wl-ch-editor-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);flex:none}
.wl-ch-breadcrumb{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;font-size:12px}
.wl-ch-editor-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-ch-save-state{font-size:11px;color:var(--wl-muted);white-space:nowrap}
.wl-ch-save-state.is-dirty{color:#b07a16}
.wl-ch-save-state.is-saved{color:var(--wl-success)}
.wl-ch-editor-body{display:grid;grid-template-columns:minmax(0,1fr) 302px;flex:1;min-height:0;align-items:start}
.wl-ch-main{min-width:0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:8px;border-right:1px solid var(--wl-border);min-height:580px}
.wl-ch-title-input{width:100%;border:none;background:transparent;color:var(--wl-text);font-size:22px;font-weight:700;line-height:1.35;padding:2px 0;font-family:inherit;outline:none;letter-spacing:.01em}
.wl-ch-title-input::placeholder{color:var(--wl-dim)}
.wl-ch-summary-input{width:100%;resize:vertical;border:none;background:var(--wl-surface2);color:var(--wl-faint);border-radius:9px;padding:7px 9px;font-size:12.5px;line-height:1.6;font-family:inherit;min-height:48px;outline:none}
.wl-ch-summary-input:focus{box-shadow:0 0 0 2px var(--wl-sel-border)}
.wl-ch-content{width:100%;flex:1;min-height:360px;resize:vertical;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-overlay);color:var(--wl-text);padding:14px 16px;font-size:14.5px;line-height:1.95;font-family:Georgia,'Songti SC','Noto Serif SC',serif;outline:none;letter-spacing:.01em;tab-size:2}
.wl-ch-content:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 12%,transparent)}
.wl-ch-content::placeholder{color:var(--wl-dim);line-height:1.9}
.wl-ch-statusline{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11px;color:var(--wl-muted);line-height:1.5;flex-wrap:wrap}
.wl-ch-events{border-top:1px dashed var(--wl-border);padding-top:10px;display:flex;flex-direction:column;gap:7px}
.wl-ch-block-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-ch-block-title{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:680;color:var(--wl-faint);letter-spacing:.02em}
.wl-ch-block-title .wl-side-count{margin-left:2px}
.wl-ch-event-row{display:flex;align-items:center;gap:4px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:3px 4px 3px 0}
.wl-ch-event-main{flex:1;min-width:0;display:flex;align-items:flex-start;gap:8px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;text-align:left;padding:4px 7px;border-radius:7px}
.wl-ch-event-main:hover{background:var(--wl-hover)}
.wl-ch-event-at{font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--wl-muted);white-space:nowrap;flex:none;padding-top:1px}
.wl-ch-event-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;font-size:12px}
.wl-ch-event-copy b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-ch-meta{border-left:none;background:var(--wl-surface);display:flex;flex-direction:column;gap:0;min-width:0;padding-bottom:10px}
.wl-ch-meta-block{padding:12px 13px;border-bottom:1px solid var(--wl-border);display:flex;flex-direction:column;gap:7px}
.wl-ch-meta-block:last-child{border-bottom:none}
.wl-ch-meta-block .wl-field{gap:3px}
.wl-ch-meta-block .wl-field-label{font-size:11px;font-weight:600;color:var(--wl-muted)}
.wl-ch-meta-block .wl-field-hint{font-size:10.5px;line-height:1.5}
.wl-ch-meta-block .wl-form-grid{gap:6px}
.wl-ch-meta-block .wl-checklist-list{max-height:130px}
.wl-ch-meta-block .wl-select-sm,.wl-ch-meta-block .wl-input-sm{font-size:11.5px}
.wl-readonly{height:29px;padding:0 8px;font-size:11.5px}
.wl-ch-time-preview{display:flex;flex-direction:column;gap:3px;font-size:11.5px;line-height:1.5;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:7px 8px}
.wl-ch-time-preview b{font-weight:650;color:var(--wl-text)}
.wl-note-item{font-size:11.5px;line-height:1.6;color:var(--wl-faint);background:var(--wl-surface2);border-left:2px solid var(--wl-accent);border-radius:0 7px 7px 0;padding:6px 8px}
.wl-series-overview{border:1px solid var(--wl-border);border-radius:14px;background:var(--wl-surface);padding:16px;display:flex;flex-direction:column;gap:10px;min-height:300px}
.wl-series-overview-head{display:flex;flex-direction:column;gap:5px}
.wl-series-overview-title{margin:2px 0 0;font-size:20px;font-weight:700}
.wl-series-overview-desc{margin:0;font-size:12.5px;line-height:1.65;color:var(--wl-muted);max-width:720px}
.wl-chapter-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.wl-chapter-card{display:flex;flex-direction:column;gap:5px;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface2);padding:10px 11px;text-align:left;cursor:pointer;color:var(--wl-text)}
.wl-chapter-card:hover{border-color:var(--wl-sel-border);background:var(--wl-sel)}
.wl-chapter-card-top{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-chapter-card-title{font-size:13px;font-weight:650}
.wl-chapter-card-sum{font-size:11.5px;line-height:1.55;color:var(--wl-muted)}
.wl-lore-view,.wl-events-view{display:flex;flex-direction:column;gap:10px}
.wl-lore-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between}
.wl-lore-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:9px}
.wl-lore-card{border:1px solid var(--wl-border);border-radius:12px;padding:12px 13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:7px}
.wl-lore-card-title{margin:0;font-size:13px;font-weight:650;display:flex;align-items:center;gap:5px;flex-wrap:wrap;flex:1}
.wl-lore-card-text{margin:0;font-size:12px;line-height:1.65;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-lore-card-meta{display:flex;align-items:center;gap:5px 9px;flex-wrap:wrap;font-size:10.5px;color:var(--wl-muted)}
.wl-lore-card-meta span{display:inline-flex;align-items:center;gap:3px}
.wl-event-row{display:flex;align-items:stretch;gap:4px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:2px 3px 2px 0}
.wl-event-main{flex:1;min-width:0;display:flex;align-items:flex-start;gap:9px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;text-align:left;padding:6px 8px;border-radius:7px}
.wl-event-main:hover{background:var(--wl-hover)}
.wl-event-time{font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--wl-muted);white-space:nowrap;flex:none;padding-top:2px}
.wl-event-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:12.5px}
.wl-event-copy b{font-weight:600}

/* responsive v2 */
@media (max-width:1280px){
  .wl-top-search{min-width:0;width:34px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-top-help{display:none}
  .wl-workshop-layout{grid-template-columns:220px minmax(0,1fr)}
  .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) 274px}
}
@media (max-width:1040px){
  .wl-nav-btn{padding:0 8px;font-size:12px;gap:4px}
  .wl-nav-btn .wl-nav-label{display:none}
  .wl-stage-side-rich{width:270px}
  .wl-detail-rich{width:300px}
  .wl-ch-editor-body{grid-template-columns:1fr}
  .wl-ch-main{border-right:none;border-bottom:1px solid var(--wl-border);min-height:460px}
  .wl-ch-meta{display:grid;grid-template-columns:1fr 1fr;gap:0}
  .wl-ch-meta-block{border-right:1px solid var(--wl-border)}
  .wl-ai-threads{width:170px}
}
@media (max-width:900px){
  .wl-stage-side-rich{width:238px}
  .wl-workshop-layout{grid-template-columns:1fr}
  .wl-story-nav{position:static;max-height:280px;min-height:0}
  .wl-story-nav-list{flex-direction:row;overflow:auto;align-items:flex-start}
  .wl-nav-series{min-width:190px;max-width:220px}
  .wl-ch-meta{grid-template-columns:1fr}
  .wl-ch-meta-block{border-right:none}
  .wl-ai-context{grid-template-columns:1fr;max-height:200px}
  .wl-ai-threads{width:150px}
  .wl-detail-rich{width:min(300px,calc(100% - 24px));max-height:62%}
}
@media (max-width:760px){
  .wl-stage-side-rich{display:none}
  .wl-stage.is-mobile-open .wl-stage-side-rich{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(300px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-topbar{gap:6px;padding:0 9px}
  .wl-brand-copy{display:none}
  .wl-project-btn{max-width:116px;padding:5px 7px}
  .wl-top-right{gap:4px}
  .wl-top-tools{gap:0}
  .wl-top-tool{width:28px;height:28px}
  .wl-top-right>.wl-btn{padding:0 9px;height:31px}
  .wl-nav-btn{padding:0 7px;height:30px}
  .wl-stage-wrap{padding:8px;gap:8px}
  .wl-stage-hint{display:none}
  .wl-layer-tabs{max-width:calc(100% - 24px);top:8px;left:8px}
  .wl-map-legend-v2{bottom:8px;left:8px;max-width:calc(100% - 60px);font-size:10px}
  .wl-detail-rich{top:auto;bottom:8px;right:8px;width:min(300px,calc(100% - 16px));max-height:56%}
  .wl-tl{padding:7px 9px 5px}
  .wl-tl-select{max-width:170px;height:28px}
  .wl-tl-play{width:auto}
  .wl-tl-now{flex:1 1 100%;order:3;min-width:0}
  .wl-ai-studio{flex-direction:column;height:min(80vh,760px)}
  .wl-ai-threads{width:auto;border-right:none;border-bottom:1px solid var(--wl-border);max-height:130px;flex:none}
  .wl-ai-thread-list{flex-direction:row;overflow-x:auto;flex:none;padding-bottom:6px}
  .wl-ai-thread{min-width:140px;max-width:170px;flex:none;background:var(--wl-surface2)}
  .wl-ai-empty-small{min-width:190px;flex:none;padding:6px 8px}
  .wl-ai-context-sides,.wl-ai-conflict-sides{grid-template-columns:1fr}
  .wl-ai-messages{gap:8px}
  .wl-ai-msg{max-width:96%}
  .wl-ai-preview-head{position:static}
  .wl-workshop-page{padding:12px 10px 24px}
  .wl-ch-editor-head{padding:8px 10px}
  .wl-ch-main{padding:10px 11px 14px}
  .wl-ch-title-input{font-size:19px}
  .wl-ch-content{font-size:14px;padding:11px 12px}
  .wl-lore-grid{grid-template-columns:1fr}
  .wl-shortcut-row{flex-direction:column;gap:3px}
  .wl-shortcut-row kbd{min-width:0}
}

/* ---------- v2 · review, revision candidate, style references ---------- */
.wl-ch-style-ref{display:flex;align-items:flex-start;gap:5px;font-size:10.5px;line-height:1.55;color:var(--wl-muted);background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:8px;padding:6px 8px}
.wl-ch-style-ref .wl-icon{color:var(--wl-accent);margin-top:1px;flex:none}
.wl-ch-meta-block .wl-textarea{font-size:11.5px}
.wl-review{display:flex;flex-direction:column;gap:10px;padding-bottom:4px}
.wl-review-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-review-kicker{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:650;color:var(--wl-muted);letter-spacing:.02em}
.wl-review-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-review-section-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:680;color:var(--wl-text);letter-spacing:.02em;margin-top:4px}
.wl-review-section-title .wl-side-count{margin-left:2px}
.wl-review-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);padding:8px 10px;border:1px dashed var(--wl-border);border-radius:9px;background:var(--wl-surface2)}
.wl-obs-list{display:flex;flex-direction:column;gap:7px}
.wl-obs-card{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px;background:var(--wl-surface);transition:border-color .14s,background .14s}
.wl-obs-card.is-issue{border-left:3px solid var(--wl-danger)}
.wl-obs-card.is-note{border-left:3px solid var(--wl-border2)}
.wl-obs-card.is-checked{border-color:var(--wl-sel-border);background:color-mix(in srgb,var(--wl-accent) 4%,var(--wl-surface))}
.wl-obs-card.is-applied{opacity:.66}
.wl-obs-check{flex:none;width:24px;height:24px;border:none;background:transparent;padding:0;display:grid;place-items:center;cursor:pointer;margin-top:1px}
.wl-obs-check .wl-checkbox{width:16px;height:16px;border-radius:5px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;background:var(--wl-surface);color:#fff}
.wl-obs-card.is-checked .wl-obs-check .wl-checkbox{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-obs-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.wl-obs-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-obs-summary{font-size:12.5px;line-height:1.65;color:var(--wl-text)}
.wl-obs-quote{display:flex;align-items:flex-start;gap:5px;margin:0;padding:5px 8px;border-left:2px solid var(--wl-border2);background:var(--wl-surface2);border-radius:0 7px 7px 0;font-size:11.5px;line-height:1.6;color:var(--wl-faint)}
.wl-obs-quote .wl-icon{flex:none;margin-top:2px;color:var(--wl-dim)}
.wl-obs-suggestion{font-size:11.5px;line-height:1.6;color:var(--wl-muted)}
.wl-obs-suggestion b{font-weight:650;color:var(--wl-faint);margin-right:2px}
.wl-review-revise{border-top:1px dashed var(--wl-border);padding-top:10px;display:flex;flex-direction:column;gap:7px;margin-top:2px}
.wl-revision-preview{border:1px solid var(--wl-sel-border);border-radius:12px;background:var(--wl-surface);padding:10px 11px;display:flex;flex-direction:column;gap:8px}
.wl-revision-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-revision-diffs{display:flex;flex-direction:column;gap:4px}
.wl-revision-diff{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;line-height:1.55;background:var(--wl-surface2);border-radius:7px;padding:4px 7px}
.wl-diff-del{color:var(--wl-danger);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--wl-danger) 50%,transparent)}
.wl-diff-add{color:var(--wl-success)}
.wl-revision-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wl-revision-col{border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);min-width:0;overflow:hidden}
.wl-revision-col.is-new{border-color:var(--wl-sel-border);background:color-mix(in srgb,var(--wl-accent) 4%,var(--wl-surface2))}
.wl-revision-col>b{display:block;font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:6px 9px;border-bottom:1px solid var(--wl-border)}
.wl-revision-col>pre{margin:0;padding:8px 9px;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:12px;line-height:1.75;color:var(--wl-text)}
.wl-style-modal{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.wl-style-modal .wl-save-form{gap:9px}
.wl-style-list{display:flex;flex-direction:column;gap:8px}
.wl-style-card{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:10px 12px;display:flex;flex-direction:column;gap:6px}
.wl-style-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-style-head>div:first-child{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px}
.wl-style-summary{font-size:12px;line-height:1.65;color:var(--wl-faint)}
.wl-style-details{font-size:11.5px}
.wl-style-details summary{cursor:pointer;color:var(--wl-accent);font-weight:600}
.wl-style-guide{margin:6px 0 0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:11.5px;line-height:1.7;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:8px 9px}
@media (max-width:760px){
  .wl-revision-cols{grid-template-columns:1fr}
  .wl-review-top{align-items:flex-start;flex-direction:column}
}

/* ---------- v3 · dual-scale timeline (year rail + event clips) ---------- */
.wl-tl-v3 .wl-tl-top{gap:7px}
.wl-tl-v3 .wl-segmented{flex:none}
.wl-tl-v3.is-events-mode{padding-bottom:8px}
.wl-tl-events{display:flex;flex-direction:column;gap:7px;margin-top:8px}
.wl-tl-event-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-tl-small{font-size:10.5px;line-height:1.5;color:var(--wl-muted);flex:1;min-width:160px}
.wl-tl-empty{display:flex;align-items:center;gap:7px;font-size:11.5px;line-height:1.6;color:var(--wl-muted);border:1px dashed var(--wl-border);border-radius:9px;padding:10px 12px;background:var(--wl-surface2)}
.wl-events-strip{display:flex;align-items:stretch;gap:7px;overflow-x:auto;padding:2px 1px 6px;scrollbar-width:thin}
.wl-event-card{flex:0 0 166px;min-width:150px;max-width:190px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:7px 8px;display:flex;flex-direction:column;gap:4px;cursor:pointer;position:relative;transition:border-color .14s,background .14s,transform .14s,box-shadow .14s;text-align:left}
.wl-event-card:hover{border-color:var(--wl-border2);background:var(--wl-surface)}
.wl-event-card.is-past{opacity:.72}
.wl-event-card.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 9%,var(--wl-surface));box-shadow:0 0 0 2px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-event-card.is-draggable{cursor:grab}
.wl-event-card.is-draggable:active{cursor:grabbing;transform:translateY(-1px)}
.wl-event-card-head{display:flex;align-items:center;gap:4px;color:var(--wl-muted)}
.wl-event-grip{display:inline-flex;align-items:center;color:var(--wl-dim)}
.wl-event-num{font-size:9.5px;font-weight:700;letter-spacing:.05em;color:var(--wl-accent);text-transform:uppercase;flex:1}
.wl-event-edit{margin-left:auto;border:none;background:transparent;color:var(--wl-dim);width:20px;height:20px;padding:0;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.wl-event-edit:hover{background:var(--wl-surface);color:var(--wl-text)}
.wl-event-title{font-size:12px;font-weight:650;line-height:1.45;color:var(--wl-text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-event-sub{font-size:10.5px;line-height:1.5;color:var(--wl-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-event-foot{display:flex;align-items:center;gap:4px;margin-top:auto}
.wl-tl-event-slider{display:flex;align-items:center;gap:9px;font-size:10.5px;color:var(--wl-dim)}
.wl-tl-event-slider .wl-event-range{position:static;opacity:1;height:18px;z-index:auto;flex:1;min-width:120px;cursor:pointer;accent-color:var(--wl-accent)}
.wl-tl-event-slider .wl-tl-bound{flex:none}
.wl-nle{display:flex;flex-direction:column;gap:12px;padding:12px 16px 20px}
.wl-nle-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-nle-note{font-size:11px;line-height:1.6;color:var(--wl-muted);max-width:760px}
.wl-nle-row{display:flex;align-items:stretch;gap:0;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);overflow:hidden}
.wl-nle-year{flex:0 0 74px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 6px;background:var(--wl-surface2);border-right:1px solid var(--wl-border);font-weight:700;font-size:12px;color:var(--wl-text)}
.wl-nle-year small{font-size:9.5px;font-weight:500;color:var(--wl-dim)}
.wl-nle-clips{display:flex;align-items:stretch;gap:6px;overflow-x:auto;padding:9px 10px;flex:1;min-height:84px;scrollbar-width:thin}
.wl-nle-clip{flex:0 0 174px;border:1px solid var(--wl-border);border-radius:8px;background:var(--wl-surface2);padding:7px 8px;display:flex;flex-direction:column;gap:3px;cursor:grab;text-align:left}
.wl-nle-clip:hover{border-color:var(--wl-border2)}
.wl-nle-clip.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 8%,var(--wl-surface))}
.wl-nle-clip.dragging{opacity:.4}
.wl-nle-clip-head{display:flex;align-items:center;gap:4px}
.wl-nle-clip-num{font-size:9.5px;font-weight:700;color:var(--wl-accent);letter-spacing:.04em;flex:1}
.wl-nle-clip-title{font-size:12px;font-weight:650;line-height:1.45;color:var(--wl-text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-nle-clip-sub{font-size:10.5px;line-height:1.5;color:var(--wl-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-nle-clip-foot{display:flex;align-items:center;gap:4px;margin-top:auto}
.wl-nle-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);border:1px dashed var(--wl-border);border-radius:10px;padding:14px;background:var(--wl-surface2)}
@media (max-width:760px){
  .wl-event-card{flex-basis:146px}
  .wl-nle-year{flex-basis:58px}
  .wl-tl-now{flex:1 1 100%}
}

/* ---------- v3 · InkOS-style auto review/revise pipeline ---------- */
.wl-review-auto{border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)),var(--wl-surface));padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.wl-review-auto-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-review-auto-head>div:first-child{flex:1;min-width:220px}
.wl-inline-label{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;color:var(--wl-muted);white-space:nowrap}
.wl-pipeline-progress{display:flex;align-items:center;gap:6px;font-size:11.5px;line-height:1.6;color:var(--wl-accent);background:var(--wl-surface2);border-radius:8px;padding:7px 9px}
.wl-pipeline-result{display:flex;flex-direction:column;gap:5px;border-radius:9px;background:var(--wl-surface2);border:1px solid var(--wl-border);padding:8px 9px}
.wl-pipeline-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-pipeline-rounds{display:flex;flex-direction:column;gap:3px}
.wl-round{font-size:11px;line-height:1.55;color:var(--wl-faint)}
.wl-pipeline-remaining{display:flex;flex-direction:column;gap:2px;border-top:1px dashed var(--wl-border);padding-top:5px}
.wl-pipeline-remaining>b{font-size:11px;color:var(--wl-text);font-weight:650}
.wl-nle-head-copy{display:flex;flex-direction:column;gap:4px}
.wl-nle-title{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:700;color:var(--wl-text)}
.wl-nle-yearblock{display:flex;flex-direction:column}
.wl-ch-nle .wl-nle-row{border-radius:9px}
.wl-ch-nle .wl-nle-clips{padding:7px 8px;min-height:74px}
.wl-ch-nle .wl-nle-year{flex-basis:62px}
a.wl-nle-y{color:inherit}
@media (max-width:760px){
  .wl-review-auto-head{flex-direction:column}
  .wl-review-auto-head .wl-review-actions{width:100%}
}

/* ---------- v3 · pixel icon system, icon picker/library, prominent AI entry ---------- */
.wl-ai-top{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 11px;border-radius:9px;border:1px solid color-mix(in srgb,var(--wl-accent) 55%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 22%,var(--wl-surface)),color-mix(in srgb,#b35c9e 18%,var(--wl-surface)));color:var(--wl-text);font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.12);transition:transform .12s,box-shadow .12s,filter .12s}
.wl-ai-top:hover{filter:brightness(1.06);box-shadow:0 2px 9px color-mix(in srgb,var(--wl-accent) 30%,transparent);transform:translateY(-1px)}
.wl-ai-top .wl-icon{color:var(--wl-accent)}
.wl-px-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
.wl-px-icon svg{width:100%;height:100%;display:block}
.wl-px-icon.is-img img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}
.wl-icon-tile{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:26%;background:linear-gradient(160deg,#343a47,#1c2029 72%);box-shadow:0 2px 5px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06);overflow:hidden;vertical-align:middle}
.wl-icon-tile::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(140deg,color-mix(in srgb,var(--tile-accent) 78%,#fff),color-mix(in srgb,var(--tile-accent) 45%,#d7a2c9));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.wl-icon-tile-img{width:78%;height:78%;object-fit:contain;image-rendering:pixelated;border-radius:18%}
.wl-icon-tile>.wl-px-icon{position:relative;z-index:1}
.wl-avatar-wrap{position:relative;display:inline-flex;flex:none;line-height:0}
.wl-avatar-acc{position:absolute;top:-6px;right:-8px;line-height:0;z-index:2;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
.wl-icon-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wl-icon-field-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-icon-field-copy{flex:1;min-width:100px;display:flex;flex-direction:column;gap:1px;line-height:1.45}
.wl-icon-field-copy b{font-size:12px;font-weight:650;color:var(--wl-text)}
.wl-icon-picker{margin-top:4px;border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface2);padding:8px;display:flex;flex-direction:column;gap:6px}
.wl-icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;max-height:248px;overflow:auto;padding:2px}
.wl-icon-opt{border:1px solid transparent;border-radius:9px;background:transparent;padding:5px 3px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;min-width:0}
.wl-icon-opt:hover{background:var(--wl-surface);border-color:var(--wl-border)}
.wl-icon-opt.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 10%,var(--wl-surface))}
.wl-icon-opt-name{font-size:9.5px;line-height:1.25;color:var(--wl-muted);text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-iconlib{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.wl-iconlib-generate{border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 6%,var(--wl-surface)),var(--wl-surface));padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.wl-iconlib-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px}
.wl-iconlib-head b{font-weight:700;color:var(--wl-text)}
.wl-iconlib-head .wl-icon{color:var(--wl-accent)}
.wl-iconlib-prompt{display:flex;align-items:flex-start;gap:8px;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:9px;padding:8px 9px;font-size:11px;line-height:1.65;color:var(--wl-faint)}
.wl-iconlib-prompt>span{flex:1;min-width:0}
.wl-iconlib-import{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-iconlib-preview{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-iconlib-section{display:flex;flex-direction:column;gap:7px}
.wl-iconlib-search{max-width:220px;margin-left:auto}
.wl-iconlib-item{display:flex;flex-direction:column;align-items:center;gap:3px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface);padding:6px 3px 4px;min-width:0;position:relative}
.wl-iconlib-item .wl-row-act{position:absolute;top:2px;right:2px;background:var(--wl-surface);border-radius:5px}
@media (max-width:1040px){
  .wl-ai-top span{display:none}
  .wl-ai-top{padding:0 9px}
}
@media (max-width:760px){
  .wl-icon-grid{grid-template-columns:repeat(auto-fill,minmax(58px,1fr));max-height:200px}
  .wl-icon-field-row{align-items:flex-start}
}

/* ---------- v4 · stage search, character picker, focus panel, cross-layer gates ---------- */
.wl-stage-search-box{display:flex;gap:6px;padding:8px 11px 3px}
.wl-stage-search-box .wl-searchbox{width:100%;min-height:32px}
.wl-stage-search-results{display:flex;flex-direction:column;gap:8px;padding:6px 12px 16px}
.wl-stage-search-head{display:flex;align-items:center;gap:5px;font-size:11.5px;color:var(--wl-muted)}
.wl-stage-search-head .wl-icon{color:var(--wl-accent)}
.wl-stage-search-head b{color:var(--wl-text);font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-stage-search-head .wl-side-count{margin-left:auto;flex:none}
.wl-stage-search-group{display:flex;flex-direction:column;gap:2px;border-top:1px dashed var(--wl-border);padding-top:6px}
.wl-stage-search-group-title{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;font-weight:700;color:var(--wl-muted);letter-spacing:.04em}
.wl-stage-search-items{display:flex;flex-direction:column;gap:1px}
.wl-stage-search-item{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;border-radius:7px;padding:4px 5px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-stage-search-item:hover{background:var(--wl-hover)}
.wl-stage-search-name{font-size:11.5px;font-weight:600;flex:0 1 auto;max-width:48%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-stage-search-meta{font-size:10px;color:var(--wl-muted);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-wrap{display:flex;flex-direction:column;gap:6px}
.wl-char-pick-wrap .wl-searchbox{flex:0 0 32px;width:100%;min-width:0;height:32px}
.wl-char-search{min-height:32px}
.wl-char-pick-list{display:flex;flex-direction:column;gap:1px;max-height:240px;overflow:auto;scrollbar-width:thin}
.wl-char-pick{display:flex;align-items:center;gap:7px;width:100%;border:1px solid transparent;background:transparent;border-radius:8px;padding:4px 5px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-char-pick:hover{background:var(--wl-hover)}
.wl-char-pick.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-char-pick-copy{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.35}
.wl-char-pick-copy .wl-side-row-name{font-size:12px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-copy .wl-side-row-sub{font-size:10px;color:var(--wl-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-tag{font-size:9.5px;color:var(--wl-dim);flex:none;max-width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-panel{margin:8px 11px 4px;border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(160deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)),var(--wl-surface));padding:10px;display:flex;flex-direction:column;gap:8px}
.wl-focus-head{display:flex;align-items:flex-start;gap:8px}
.wl-focus-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.wl-focus-kicker{display:flex;align-items:center;gap:4px;font-size:9.5px;font-weight:700;letter-spacing:.08em;color:var(--wl-accent);text-transform:uppercase}
.wl-focus-title>b{font-size:15px;line-height:1.35;font-weight:700;color:var(--wl-text);word-break:break-word}
.wl-focus-note{font-size:11px;line-height:1.6;color:var(--wl-muted);background:var(--wl-surface2);border-radius:7px;padding:6px 8px}
.wl-focus-summary{font-size:10.5px;line-height:1.55;color:var(--wl-faint)}
.wl-focus-group{display:flex;flex-direction:column;gap:3px;border-top:1px dashed var(--wl-border);padding-top:6px}
.wl-focus-group-head{display:flex;align-items:center;justify-content:space-between;gap:6px}
.wl-focus-group-title{font-size:11px;font-weight:700;color:var(--wl-text);letter-spacing:.02em}
.wl-focus-items{display:flex;flex-direction:column;gap:1px;max-height:146px;overflow:auto;scrollbar-width:thin}
.wl-focus-item{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;border-radius:6px;padding:3px 4px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-focus-item:hover{background:var(--wl-hover)}
.wl-focus-item-label{font-size:11.5px;line-height:1.4;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-item-meta{font-size:10px;line-height:1.4;color:var(--wl-muted);flex:none;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-empty{font-size:10.5px;line-height:1.5;color:var(--wl-dim);padding:1px 0}
.wl-focus-tip{font-size:10px;line-height:1.55;color:var(--wl-dim);border-top:1px dashed var(--wl-border);padding-top:5px}
.wl-legend-gate{display:inline-block;width:9px;height:9px;border:1.5px solid var(--wl-faint);border-radius:3px;margin-right:3px;vertical-align:-1px;background:color-mix(in srgb,var(--wl-accent) 18%,transparent)}
@media (max-width:760px){
  .wl-focus-panel{margin:6px 8px 2px}
  .wl-char-pick-list{max-height:190px}
}
/* Shared workshop visual language, scoped to the World Loom app. */
.wl-root{--wl-paper:color-mix(in srgb,var(--wl-surface) 94%,#d9caaa);--wl-panel:var(--wl-paper);--wl-line:var(--wl-border);--wl-accent:color-mix(in srgb,var(--wl-text) 51%,#569c78)}
.wl-root>.wl-topbar{background:var(--wl-paper);height:55px;gap:12px}
.wl-root>.wl-topbar .wl-brand-mark{color:var(--wl-accent)}
.wl-root>.wl-topbar .wl-nav{background:none;border:0;box-shadow:none;gap:4px}
.wl-root>.wl-topbar .wl-nav-btn.is-active{background:var(--wl-sel);color:var(--wl-accent);box-shadow:none}
.wl-root>.wl-topbar .wl-top-search{min-width:0;background:transparent;gap:7px}
.wl-root>.wl-topbar .wl-top-search kbd{margin-left:5px}
.wl-root>.wl-topbar .wl-menu{max-height:min(72vh,500px);overflow-y:auto}
.wl-root .wl-menu-item:disabled{opacity:.5;cursor:default}
.wl-root .wl-page-title{font-family:'Songti SC','Noto Serif CJK SC','SimSun',serif;letter-spacing:.035em}
@container wl-topbar (max-width:760px){.wl-root>.wl-topbar .wl-top-search{width:34px}.wl-root>.wl-topbar .wl-top-search kbd,.wl-root>.wl-topbar .wl-top-search span{display:none}}
/* Paper edition */
.wl-root>.wl-topbar{background:#fffefa;color:#27342e;height:49px;border-bottom:1px solid #e3e2d9}
.wl-root>.wl-topbar .wl-brand-sub{display:none}
.wl-root>.wl-topbar .wl-brand-mark{background:transparent;color:#20594f}
.wl-root>.wl-topbar .wl-project-btn{background:#f4f3eb;border:1px solid #e4e4da;border-radius:6px;max-width:clamp(150px,20vw,290px);margin:0}
.wl-world-caption{font-size:12px;color:#20594f;font-weight:600;border-right:1px solid #ccd5cb;padding-right:7px;flex:none}
.wl-root>.wl-topbar .wl-world-menu{background:#fffefa;color:#282f2c;min-width:0;width:min(324px,calc(100vw - 36px));max-height:calc(100dvh - 90px);border:1px solid #dedfd4;border-radius:9px;box-shadow:0 10px 32px #283b3026;padding:8px}
.wl-world-menu .wl-menu-label{color:#826242;letter-spacing:.08em}
.wl-world-menu .wl-menu-item{font-size:13px;min-height:33px;padding:7px 10px;line-height:1.5;white-space:normal}
.wl-world-list{max-height:min(23vh,210px);overflow:auto}
.wl-world-list .wl-menu-item.is-active{color:#20594f;background:#e1ebe4;font-weight:600}
.wl-root>.wl-topbar .wl-world-menu .wl-menu-item.is-danger{color:#9b4137}
.wl-root>.wl-topbar .wl-nav-btn{font-size:13px;height:32px;border-radius:6px}
.wl-root>.wl-topbar .wl-top-right{gap:6px}
.wl-root .wl-lib .wl-lib-header{padding:11px 3px 14px}
.wl-root .wl-lib .wl-lib-header h2{font-size:24px;font-weight:500}
.wl-root .wl-lib .wl-lib-rail,.wl-root .wl-anchor-queue{background:#f4f3eb;border-color:#e3e2d9;padding:14px;border-radius:7px}
.wl-root .wl-lib .wl-lib-item{border-radius:7px}
.wl-root .wl-lib .wl-lib-item:hover{border-color:#7b998b}
.wl-root .wl-lib .wl-lib-snippet{-webkit-line-clamp:2;line-height:1.8}
.wl-root .wl-anchor-reading .wl-conflict-card{background:#fffefa;border:1px solid #e3e2d9;border-radius:8px}
.wl-root .ink-workshop-shell .ink-paper-scroll{padding:24px clamp(18px,4vw,66px)}
.wl-root .ink-workshop-shell .ink-paper-scroll .wl-ch-title-input{font-size:clamp(23px,2vw,30px);font-weight:500}
.wl-root .ink-workshop-shell .ink-paper-kicker{font-size:11px;letter-spacing:.08em;line-height:1.6}
.wl-root .ink-workshop-shell .ink-desk .ink-manuscript-bar{gap:4px;padding:5px 10px}
.wl-root .ink-workshop-shell .ink-editor-toolbar{gap:2px;align-items:center}
.wl-root .ink-workshop-shell .ink-editor-toolbar input{width:108px;min-width:0;border:1px solid #e3e2d9;border-radius:5px;background:#fffefa;padding:5px 7px;font:12px inherit}
.wl-root .ink-workshop-shell .ink-editor-toolbar .ink-button{font-size:12px;padding:4px 6px;min-height:26px}
.wl-root .ink-workshop-shell .ink-workshop-identity h2{font-size:20px}
.wl-root .ink-workshop-shell .ink-workshop-mainline{font-size:12px;line-height:1.65}
.wl-root .ink-workshop-shell .ink-side-heading,.wl-root .ink-workshop-shell .ink-manuscript-mode{padding:7px 12px}
.wl-root .ink-workshop-shell .ink-sidebar-co{background:#f7f8f4}
@media(max-width:950px){.wl-root>.wl-topbar .wl-project-btn{max-width:148px}.wl-root>.wl-topbar .wl-save-entry span{display:none}.wl-root>.wl-topbar{gap:5px;padding:0 8px}}
@media(max-width:650px){.wl-root>.wl-topbar .wl-world-menu{position:fixed;left:10px;top:56px}.wl-root>.wl-topbar .wl-brand{display:none}.wl-root>.wl-topbar .wl-project-btn{max-width:110px}.wl-root>.wl-topbar .wl-save-entry{display:none}}
.wl-root .wl-lib{--lib-paper:#fffefa;--lib-card:#fffefa;--lib-green:#20594f;--lib-rule:#e3e2d9}
.wl-lib .paper-detail{background:#f7f8f4;padding:16px;min-width:0;overflow-wrap:anywhere;position:sticky;top:6px;align-self:start;max-height:calc(100dvh - 95px);overflow:auto;border:1px solid var(--lib-rule);border-radius:7px}
.paper-detail h3{font:500 20px/1.5 SimSun,serif;margin:18px 0 8px}
.paper-detail p{line-height:1.85;white-space:pre-wrap}
.paper-detail small{color:#657469;font-size:12px}
.paper-detail h4{margin:18px 0 6px;padding-top:15px;border-top:1px solid #dedfd4}
.paper-detail .wl-row,.paper-ref{display:flex;justify-content:space-between;align-items:center;gap:8px}
.paper-ref{margin:12px 0}.paper-ref input{accent-color:#20594f;margin-right:7px}
.paper-ref label{line-height:1.65;cursor:pointer}.paper-ref button{flex:none}
.paper-quick{margin-bottom:12px}.paper-quick input{flex:1;min-width:0}
.paper-thumb{border:0;padding:0;background:none;cursor:zoom-in;width:100%}.paper-thumb img{width:100%;max-height:175px;object-fit:cover;border-radius:5px;margin-top:12px}
.wl-lib .wl-lib-item{cursor:pointer}
.wl-root .wl-lib .wl-lib-item.paper-selected{border-color:#80a091;box-shadow:inset 3px 0 #20594f;background:#f6f9f5}
@media(min-width:970px){.wl-root .wl-lib .wl-lib-shell{grid-template-columns:clamp(148px,14vw,228px) minmax(0,1fr) clamp(250px,23vw,390px);gap:18px}}
@media(max-width:969px){.wl-lib .paper-detail{display:none}}
.wl-root .wl-anchor-reading .wl-conflict-card{padding:15px}
.wl-root .wl-anchor-reading blockquote{background:#f5f1e8;border-left:2px solid #b78d62;padding:14px;line-height:1.8}
.wl-root .wl-anchor-reading blockquote:nth-of-type(even){background:#edf2ec;border-color:#648b80}
.wl-root .wl-stage-wrap{--wl-bg:#fffefa;--wl-surface:#fffefa;--wl-overlay:#fffefa;--wl-surface2:#f7f8f4;--wl-text:#282f2c;--wl-muted:#606f65;--wl-dim:#71796f;--wl-faint:#536459;--wl-border:#e3e2d9;--wl-border2:#cacdc3;--wl-accent:#20594f;--wl-sel:#e1ebe4;--wl-hover:#ecefe7;--wl-hover2:#e6ebe2;--wl-sel-border:#b5cbbd;--wl-shadow:0 5px 18px #313e3317;background:var(--wl-bg);color:var(--wl-text);padding:0;gap:0;font-family:"Microsoft YaHei","PingFang SC",sans-serif}
.wl-stage-wrap .wl-stage-bar{padding:8px 15px;border-bottom:1px solid var(--wl-border);gap:8px 12px}
.wl-stage-wrap .wl-stage-hint{flex:1 1 270px;line-height:1.55}
.wl-stage-wrap .wl-stage-hint svg,.wl-stage-wrap .wl-tl-label svg{color:#9c6b42;flex:none}
.wl-stage-wrap .wl-stage{gap:0}
.wl-stage-wrap .wl-stage-side{border:0;border-right:1px solid var(--wl-border);background:#f4f3eb;border-radius:0}
.wl-stage-wrap .wl-stage-canvas{border:0;border-radius:0;background:#fcfbf5}
.wl-stage-wrap .wl-map-bg{background:radial-gradient(ellipse at center,#fffefa 10%,#f3f2e8 100%)}
.wl-stage-wrap .wl-timeline{border:0;border-top:1px solid var(--wl-border);background:#f7f8f4;border-radius:0;accent-color:#20594f}
.wl-stage-wrap .wl-tree-row.is-active{background:#dce9df;color:#164e44}
.wl-stage-wrap .wl-side-title,.wl-stage-wrap .wl-tl-label{color:#20594f;font-weight:650}
.wl-stage-wrap .wl-segmented{border:1px solid #e3e2d9;background:#f7f8f4;border-radius:6px;box-shadow:none}
.wl-stage-wrap .wl-seg.is-active{color:#174e43;background:#e1ebe4;box-shadow:none;border-radius:4px}
.wl-stage-wrap .wl-btn{border-radius:5px;box-shadow:none}
.wl-stage-wrap .wl-map-legend{background:#fffefaf5;border-radius:6px;box-shadow:0 2px 6px #313e330a}
.wl-stage-wrap .wl-icon-tile{background:color-mix(in srgb,var(--tile-accent,#20594f) 12%,#fffefa);box-shadow:0 1px 3px #30372826;border-radius:5px}
.wl-stage-wrap .wl-icon-tile::after{background:color-mix(in srgb,var(--tile-accent,#20594f) 60%,#d3d8cd);padding:1px}
.wl-stage-wrap .wl-icon-tile>.wl-px-icon:not(.is-img){filter:brightness(.57) saturate(1.2)}
.paper-author-note{background:#edf2ec;color:#20594f;padding:10px 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.wl-root .wl-anchor-dispositions textarea{margin:8px 0;width:100%;min-height:62px;height:auto;resize:vertical}


.wl-root{font-size:14px;--wl-accent:#20594f;--wl-sel:#e1ebe4;--wl-surface:#fffefa;--wl-overlay:#fffefa;--wl-border:#e3e2d9;--wl-text:#282f2c;--wl-muted:#606f65;color:var(--wl-text);background:#fffefa}
.wl-root>.wl-topbar{height:52px;flex:none}
.wl-root .wl-main>.wl-page{max-width:none;width:100%;margin:0;padding:16px 20px 32px}
.wl-root .wl-main>.ink-workshop-shell{padding:0}
.wl-root .wl-hc-card{background:#f4f3eb;border:1px solid #e3e2d9;border-left:3px solid #276559;border-radius:8px;padding:14px 20px;margin-bottom:16px}
.wl-root .wl-hc-quote{font:500 20px/1.7 SimSun,serif;color:#204c44;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.wl-root .wl-modal{max-height:min(90dvh,calc(100dvh - 50px - var(--dsh-frame-top-clearance,0px)));overflow:hidden;display:flex;flex-direction:column}
.wl-root .wl-modal-head,.wl-root .wl-modal-foot{flex:none;background:#fffefa;z-index:2}
.wl-root .wl-modal-body{min-height:0;overscroll-behavior:contain}
.wl-root .wl-modal-sub{max-height:9vh;overflow:auto}
.wl-root .wl-ai-main{overflow:auto}
.wl-root .wl-ai-composer,.wl-root .wl-ai-preview-actions{position:sticky;bottom:0;background:#fffefa;z-index:3}
.v-guide{display:grid;gap:12px;font-size:14px;line-height:1.75}
.v-guide label{padding:11px 12px;cursor:pointer;border:1px solid #e3e2d9;border-radius:6px}
.v-guide label:has(:checked){background:#e1ebe4;border-color:#72968c}
.v-guide input{accent-color:#20594f;margin-right:10px}
.v-guide small{color:#657469}
.wl-root .ink-workshop-shell .v-assist{display:flex;flex-direction:column;height:100%;min-height:0;gap:7px;overflow:hidden}
.v-assist .v-head{flex:none;display:grid;gap:7px}
.v-assist .v-head select,.v-assist select{font-size:13px;min-width:0;border:1px solid #dedfd4;padding:5px;background:#fffefa;color:#283e34;border-radius:5px}
.v-assist .ink-tools{display:flex;gap:5px;flex-wrap:wrap;align-items:center}
.v-assist .ink-button{font-size:13px;min-height:29px;cursor:pointer}
.v-assist .ink-button[aria-pressed=true]{background:#e1ebe4;color:#20594f}
.v-assist .ink-side-tabs .ink-button{flex:1;white-space:nowrap}
.v-assist .ink-side-tabs .ink-button[aria-pressed=true]{box-shadow:inset 0 -2px #20594f}
.v-assist blockquote{margin:0;border-left:3px solid #b78d62;padding:9px;background:#f4efe6;white-space:pre-wrap;max-height:105px;overflow:auto;overflow-wrap:anywhere}
.v-assist pre,.v-answer{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.8;margin:0;min-width:0}
.v-answer{background:#fffefa;border:1px solid #e3e2d9;padding:11px;border-radius:8px}
.wl-root .v-assist .ink-assistant-scroll{display:block;overflow:auto;flex:1;min-height:0;scrollbar-gutter:stable}
.v-assist .ink-assistant-scroll>*{margin-bottom:9px}
.v-assist summary{cursor:pointer;color:#20594f;font-size:13px}
.v-assist .ink-compose small{max-height:49px;overflow:auto;overflow-wrap:anywhere}
.wl-root .v-assist .ink-compose textarea{min-height:44px;height:54px;max-height:96px}
.wl-root .v-assist .ink-compose-actions{display:flex;align-items:center;justify-content:space-between;gap:6px}
.v-assist .ink-compose-actions button{white-space:nowrap;flex:none}
@media(max-width:840px){.wl-root .ink-workshop-shell .v-assist{height:72dvh;min-height:440px}.wl-root .wl-main>.wl-page:not(.ink-workshop-shell){padding:12px}.wl-root .wl-top-right span{display:none}}
@media(max-height:700px){.wl-root .v-assist .ink-compose{padding:4px}.wl-root .wl-modal-sub{display:none}.v-assist .ink-button{min-height:24px;padding:3px}}

.wl-root .wl-hc-card.v-full .wl-hc-quote{display:block;white-space:pre-wrap}
.wl-root .wl-hc-quote{overflow-wrap:anywhere}
.wl-root .v-compare summary{cursor:pointer;font-weight:600;color:#20594f;padding:12px 0}
.wl-root .v-compare select{background:#fffefa;border:1px solid #dedfd4;padding:4px;margin:4px;border-radius:5px;color:#20594f}
.wl-root .ink-workshop-shell .ink-editor-toolbar input{font:inherit;font-size:12px}
.wl-root .ink-workshop-shell .v-assist .ink-button:disabled{cursor:default;opacity:.55}
.wl-root .ink-workshop-shell .v-assist .ink-compose .ink-tools{row-gap:2px}
.wl-root .ink-workshop-shell .v-assist .ink-compose{max-height:55%;overflow:auto}
.wl-root .ink-workshop-shell .v-assist .ink-compose-actions{position:sticky;bottom:0;background:#fffefa}
.wl-root .wl-lib .wl-lib-primary{color:white}
@media(max-width:1050px){.wl-root .wl-top-right .wl-top-search{min-width:30px;width:30px;padding:0}.wl-root .wl-top-right .wl-top-search span,.wl-root .wl-top-right kbd{display:none}}
.wl-root .ink-workshop-shell .ink-assistant-top,.loom-nav,.loom-nav .ink-side-tabs,.loom-line,.loom-depth,.loom-modes,.source-foot{display:flex;align-items:center;justify-content:space-between;gap:5px}
.wl-root .ink-workshop-shell .ink-assistant-top{padding:12px 13px;border-bottom:1px solid #e3e2d9;flex:none}
.wl-root .ink-workshop-shell .ink-assistant-top strong{font-size:15px;white-space:nowrap}
.wl-root .ink-assistant-top .loom-nav .ink-side-tabs{display:flex;padding:0;border:0;gap:2px}
.wl-root .loom-nav .ink-button,.wl-root .v-assist .loom-line button{font-size:12px;padding:4px;color:#20594f;border:0;background:transparent;white-space:nowrap;cursor:pointer}
.loom-pickers{display:grid;grid-template-columns:minmax(0,1fr) minmax(88px,30%);gap:8px}
.wl-root .v-assist .loom-pickers select{width:100%;height:36px;background:#fffefa;border:1px solid #dedfd4;font:inherit;font-size:13px;text-overflow:ellipsis}
.loom-depth small{margin-right:auto;color:#707b70}
.loom-modes{border-bottom:1px solid #dedfd4}
.wl-root .v-assist .loom-modes button,.wl-root .v-assist .loom-depth button{background:transparent;border:0;box-shadow:none;font-size:14px;white-space:nowrap;padding:6px 9px}
.wl-root .v-assist .loom-modes button{flex:1;border-radius:0;border-bottom:2px solid transparent}
.wl-root .v-assist .loom-modes button[aria-pressed=true]{border-bottom-color:#20594f;color:#20594f;font-weight:700}
.wl-root .v-assist .loom-depth button[aria-pressed=true]{background:#e1ebe4;font-weight:600;color:#20594f}
.loom-health{display:block;color:#855026;overflow-wrap:anywhere}
.wl-root .v-assist blockquote{font-size:14px;line-height:1.8;max-height:135px;color:#665948;padding:8px 12px}
.wl-root .v-assist .v-answer{padding:15px 12px;border-radius:12px}
.wl-root .ink-workshop-shell .v-assist .ink-compose{padding:12px;border-radius:12px}
.v-sources{padding:14px;line-height:1.7;display:flex;flex-direction:column;gap:12px}
.v-sources h3,.v-sources p{margin:0}
.v-sources small{color:#687269;display:block;overflow-wrap:anywhere}
.v-sources .source-line{padding:10px;background:#fffefa;border:1px solid #e3e2d9;border-radius:7px;cursor:pointer;font:inherit;color:inherit;text-align:left;overflow-wrap:anywhere}
.v-sources .source-line:has(:checked){background:#e1ebe4}
.v-sources input{accent-color:#20594f}
.v-sources summary{cursor:pointer;color:#20594f;border-top:1px solid #e3e2d9;padding:10px 0}
.v-sources .source-foot{position:sticky;bottom:0;background:#f7f8f4;padding:9px 0}
.v-sources textarea,.v-sources select{display:block;width:100%;margin-top:5px}
.wl-root .ink-workshop-shell .v-sources .ink-advanced-meta{padding:0}

`;
