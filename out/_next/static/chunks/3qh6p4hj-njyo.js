(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9680,e=>{"use strict";var n=e.i(43476),i=e.i(71645),t=e.i(22016);function l(e){if(!e)return!1;let n=Date.parse(e);return!Number.isNaN(n)&&Date.now()>=n}e.s(["NewsBookingActionBlock",0,function({endsAtIso:e,promptText:r,buttonLabel:o,phoneDisplay:s,phoneHref:a,directionsLabel:d,directionsHref:c}){let[x,g]=(0,i.useState)(()=>l(e));return((0,i.useEffect)(()=>{g(l(e))},[e]),x)?c&&d?(0,n.jsx)("div",{style:{marginTop:"18px"},children:(0,n.jsxs)(t.default,{href:c,className:"news-directions-link",children:[(0,n.jsx)("span",{children:d}),(0,n.jsx)("span",{"aria-hidden":"true",children:"→"})]})}):null:(0,n.jsxs)("div",{style:{marginTop:"24px",padding:"clamp(20px, 3.2vw, 28px)",background:"var(--color-cream)",border:"1px solid rgba(23, 50, 77, 0.12)",borderLeft:"4px solid var(--color-primary)"},children:[(0,n.jsx)("p",{style:{fontSize:"16px",color:"var(--color-deep-blue)",lineHeight:1.6,margin:"0 0 20px 0"},children:r}),(0,n.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"14px 22px"},children:[(0,n.jsx)("a",{href:a,className:"btn btn-primary news-call-btn",style:{minHeight:"48px",padding:"13px 26px",fontSize:"15px",fontWeight:600,borderRadius:0,display:"inline-flex",alignItems:"center",justifyContent:"center",textDecoration:"none",boxSizing:"border-box"},children:o}),(0,n.jsx)("a",{href:a,className:"news-phone-text-link",style:{minHeight:"44px",display:"inline-flex",alignItems:"center",fontSize:"17px",fontWeight:700,color:"var(--color-deep-blue)",textDecoration:"none",letterSpacing:"0.01em"},children:s})]}),c&&d&&(0,n.jsx)("div",{style:{marginTop:"16px"},children:(0,n.jsxs)(t.default,{href:c,className:"news-directions-link",children:[(0,n.jsx)("span",{children:d}),(0,n.jsx)("span",{"aria-hidden":"true",children:"→"})]})})]})},"NewsCardArchiveBadge",0,function({endsAtIso:e,badgeText:t="Мероприятие завершено"}){let[r,o]=(0,i.useState)(()=>l(e));return((0,i.useEffect)(()=>{o(l(e))},[e]),r)?(0,n.jsx)("span",{style:{display:"inline-block",fontSize:"12px",fontWeight:600,color:"var(--color-deep-blue)",background:"#EAF1F6",border:"1px solid rgba(23, 50, 77, 0.14)",padding:"3px 10px",lineHeight:1.4},children:t}):null},"NewsEventArchiveNotice",0,function({endsAtIso:e,noticeText:t}){let[r,o]=(0,i.useState)(()=>l(e));return((0,i.useEffect)(()=>{o(l(e))},[e]),r&&t)?(0,n.jsx)("div",{role:"status",style:{marginBottom:"26px",padding:"14px 18px",background:"#EAF1F6",borderLeft:"4px solid var(--color-primary)",fontSize:"15px",fontWeight:600,color:"var(--color-deep-blue)",lineHeight:1.5},children:t}):null}])},63248,e=>{"use strict";var n=e.i(43476),i=e.i(71645);e.s(["default",0,function({images:e}){let[t,l]=(0,i.useState)(null);(0,i.useEffect)(()=>{if(null===t)return;let n=document.body.style.overflow;document.body.style.overflow="hidden";let i=n=>{"Escape"===n.key?l(null):"ArrowRight"===n.key&&e.length>1?l(n=>null===n?0:(n+1)%e.length):"ArrowLeft"===n.key&&e.length>1&&l(n=>null===n?0:(n-1+e.length)%e.length)};return window.addEventListener("keydown",i),()=>{document.body.style.overflow=n,window.removeEventListener("keydown",i)}},[t,e.length]);let r=null!==t?e[t]:null;return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("div",{className:"news-gallery-grid",children:e.map((e,i)=>(0,n.jsx)("figure",{className:"news-gallery-item",children:(0,n.jsxs)("button",{type:"button",className:"news-gallery-trigger",onClick:()=>l(i),"aria-label":`Открыть в крупном размере: ${e.alt}`,children:[(0,n.jsx)("img",{src:e.src,alt:e.alt,width:e.width,height:e.height,loading:"lazy",decoding:"async",className:"news-gallery-img"}),(0,n.jsxs)("span",{className:"news-gallery-hint","aria-hidden":"true",children:[(0,n.jsxs)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,n.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,n.jsx)("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"}),(0,n.jsx)("line",{x1:"11",y1:"8",x2:"11",y2:"14"}),(0,n.jsx)("line",{x1:"8",y1:"11",x2:"14",y2:"11"})]}),(0,n.jsx)("span",{children:"Открыть крупнее"})]})]})},e.src))}),r&&(0,n.jsxs)("div",{className:"news-lightbox-backdrop",role:"dialog","aria-modal":"true","aria-label":r.alt,onClick:()=>l(null),children:[(0,n.jsx)("button",{type:"button",className:"news-lightbox-close",onClick:()=>l(null),"aria-label":"Закрыть",children:"×"}),(0,n.jsxs)("div",{className:"news-lightbox-content",onClick:e=>e.stopPropagation(),children:[(0,n.jsx)("img",{src:r.src,alt:r.alt,width:r.width,height:r.height,className:"news-lightbox-img"}),(0,n.jsxs)("div",{className:"news-lightbox-bar",children:[e.length>1&&(0,n.jsx)("button",{type:"button",className:"news-lightbox-nav",onClick:()=>l(n=>null===n?0:(n-1+e.length)%e.length),"aria-label":"Предыдущее изображение",children:"←"}),(0,n.jsx)("span",{className:"news-lightbox-caption",children:r.alt}),e.length>1&&(0,n.jsx)("button",{type:"button",className:"news-lightbox-nav",onClick:()=>l(n=>null===n?0:(n+1)%e.length),"aria-label":"Следующее изображение",children:"→"}),(0,n.jsx)("a",{href:r.src,target:"_blank",rel:"noopener noreferrer",className:"news-lightbox-link",children:"Открыть файл"})]})]})]}),(0,n.jsx)("style",{dangerouslySetInnerHTML:{__html:`
            .news-gallery-grid {
              margin-top: 32px;
              display: grid;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 24px;
              align-items: start;
            }
            @media (max-width: 640px) {
              .news-gallery-grid {
                grid-template-columns: 1fr;
                gap: 20px;
              }
            }
            .news-gallery-item {
              margin: 0;
            }
            .news-gallery-trigger {
              display: block;
              width: 100%;
              padding: 0;
              border: 1px solid rgba(23, 50, 77, 0.14);
              background: var(--color-cream, #F7F4ED);
              cursor: pointer;
              text-align: left;
              overflow: hidden;
              box-shadow: 0 4px 16px rgba(16, 39, 59, 0.06);
              transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
            }
            .news-gallery-trigger:hover {
              transform: translateY(-2px);
              border-color: var(--color-primary, #17324D);
              box-shadow: 0 10px 26px rgba(16, 39, 59, 0.12);
            }
            .news-gallery-trigger:focus-visible {
              outline: 3px solid var(--color-primary, #17324D);
              outline-offset: 3px;
            }
            .news-gallery-img {
              width: 100%;
              height: auto;
              display: block;
            }
            .news-gallery-hint {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 6px;
              padding: 10px 12px;
              font-size: 13px;
              font-weight: 500;
              color: var(--color-primary, #17324D);
              background: var(--color-white, #FFFFFF);
              border-top: 1px solid rgba(23, 50, 77, 0.1);
            }
            .news-lightbox-backdrop {
              position: fixed;
              inset: 0;
              z-index: 9999;
              background: rgba(10, 22, 34, 0.92);
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: 16px;
              box-sizing: border-box;
            }
            .news-lightbox-close {
              position: fixed;
              top: 16px;
              right: 16px;
              min-width: 44px;
              min-height: 44px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border: 1px solid rgba(255, 255, 255, 0.28);
              background: rgba(16, 39, 59, 0.85);
              color: #FFFFFF;
              font-size: 26px;
              line-height: 1;
              cursor: pointer;
              z-index: 10000;
              border-radius: 4px;
            }
            .news-lightbox-close:hover {
              background: rgba(255, 255, 255, 0.16);
            }
            .news-lightbox-close:focus-visible {
              outline: 2px solid #FFFFFF;
              outline-offset: 2px;
            }
            .news-lightbox-content {
              display: flex;
              flex-direction: column;
              align-items: center;
              max-width: min(94vw, 900px);
              max-height: 92vh;
            }
            .news-lightbox-img {
              max-width: min(94vw, 900px);
              max-height: 82vh;
              width: auto;
              height: auto;
              object-fit: contain;
              display: block;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
              background: #FFFFFF;
            }
            .news-lightbox-bar {
              margin-top: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 12px;
              flex-wrap: wrap;
              color: rgba(255, 255, 255, 0.92);
              font-size: 13.5px;
              text-align: center;
            }
            .news-lightbox-caption {
              max-width: 520px;
              line-height: 1.4;
            }
            .news-lightbox-nav {
              min-width: 44px;
              min-height: 44px;
              padding: 0 14px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border: 1px solid rgba(255, 255, 255, 0.28);
              background: rgba(255, 255, 255, 0.1);
              color: #FFFFFF;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              border-radius: 4px;
            }
            .news-lightbox-nav:hover {
              background: rgba(255, 255, 255, 0.2);
            }
            .news-lightbox-nav:focus-visible {
              outline: 2px solid #FFFFFF;
              outline-offset: 2px;
            }
            .news-lightbox-link {
              color: #DFC394;
              text-decoration: underline;
              text-underline-offset: 3px;
              min-height: 44px;
              display: inline-flex;
              align-items: center;
              padding: 0 6px;
            }
            .news-lightbox-link:hover {
              color: #FFFFFF;
            }
          `}})]})}])}]);