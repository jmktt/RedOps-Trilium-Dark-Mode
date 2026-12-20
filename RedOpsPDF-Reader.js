// RedOps: estilo do leitor de PDF. O pdf.js roda num iframe e o CSS do tema nao chega la; este script injeta o estilo.
const CSS = `
:root{--progressBar-color:#d81717;--progressBar-bg-color:transparent;--progressBar-height:2px;--toolbar-height:30px;--page-margin:14px auto;--page-border:none}
#viewerContainer,#outerContainer,body{background:#080808 !important}
#loadingBar{--progressBar-height:2px;height:2px}
#toolbarContainer{border-bottom:1px solid var(--tn-main-border-color);box-shadow:none !important}
#toolbarContainer select#scaleSelect,#toolbarContainer input#pageNumber{height:22px;font-size:12px}
.toolbarButton,.dialogButton,#findbar .toolbarButton,#findbar .toggleButton.toolbarLabel{border-radius:2px !important}
input:not([type]),input[type=number],select{border-radius:2px !important}
.toolbarButton.toggled:not(.labeled){background:transparent !important;box-shadow:inset 0 -1px 0 #d81717}
.pdfViewer .page{border:0 !important;border-radius:0;box-shadow:0 0 0 1px #1a1a1a,0 8px 28px rgba(0,0,0,.65) !important}
#secondaryToolbar,.doorHanger,.doorHangerRight,#findbar.doorHanger,#editorUndoBar,dialog{border-radius:2px !important;border:1px solid var(--tn-main-border-color) !important}
#sidebarContainer{background:#0a0a0a;border-right:1px solid var(--tn-main-border-color)}
.thumbnail.selected>.thumbnailImage,.thumbnail:hover>.thumbnailImage{outline:1px solid #d81717 !important;border-radius:0}
`;
function inject(f) {
    const d = f.contentDocument;
    if (!d || !d.head || d.getElementById("redops-pdf")) return;
    const s = d.createElement("style");
    s.id = "redops-pdf";
    s.textContent = CSS;
    d.head.appendChild(s);
}
function hook(f) {
    if (f.dataset.redops) return;
    f.dataset.redops = "1";
    f.addEventListener("load", () => inject(f));
    inject(f);
}
const scan = () => document.querySelectorAll("iframe.pdf-preview").forEach(hook);
new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
scan();
