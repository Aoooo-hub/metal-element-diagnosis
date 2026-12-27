/* Share card renderer. Local assets only; does not upload answers. */
(() => {
  "use strict";
  const data = {
    Fe:[26,"Iron"],Al:[13,"Aluminium"],Cu:[29,"Copper"],Ti:[22,"Titanium"],
    Ni:[28,"Nickel"],Cr:[24,"Chromium"],Mn:[25,"Manganese"],In:[49,"Indium"],
    Ag:[47,"Silver"],Au:[79,"Gold"],W:[74,"Tungsten"],Si:[14,"Silicon"],
    Zn:[30,"Zinc"],Co:[27,"Cobalt"],Ga:[31,"Gallium"],Pt:[78,"Platinum"],
    Nd:[60,"Neodymium"],Sm:[62,"Samarium"],Eu:[63,"Europium"],Gd:[64,"Gadolinium"],
    Tb:[65,"Terbium"],Dy:[66,"Dysprosium"],Ho:[67,"Holmium"],Yb:[70,"Ytterbium"]
  };
  const canvas = document.getElementById("shareCanvas");
  const preview = document.getElementById("shareCardImage");
  const box = preview.parentElement;
  const pending = document.getElementById("shareCardPending");
  const share = document.getElementById("imageShareBtn");
  const save = document.getElementById("imageSaveBtn");
  const status = document.getElementById("imageShareStatus");
  const openLink = document.getElementById("imageOpenLink");
  const lineGuide = document.getElementById("lineSaveGuide");
  const inLine = /(?:^|[\s;])LINE(?:[\s/;]|$)/i.test(navigator.userAgent || "");
  const ctx = canvas.getContext("2d");
  if (inLine) {
    share.textContent="画像の保存方法を見る";
    save.hidden=true;
    openLink.hidden=true;
    lineGuide.hidden=false;
    const textShare=document.getElementById("shareBtn");
    if(textShare)textShare.hidden=true;
  }
  let seq = 0, blob = null, objectURL = null, filename = "";
  const fontFamily = '"Noto Sans JP","Hiragino Sans","Yu Gothic",Meiryo,sans-serif';
  const imgCache = new Map();
  function loadImage(src) {
    if (!imgCache.has(src)) imgCache.set(src,new Promise(resolve => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    }));
    return imgCache.get(src);
  }
  function line(x1,y1,x2,y2,color,width=1) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function text(str,x,y,size,color="#fff",weight=500,align="left",maxWidth=Infinity) {
    ctx.font = `${weight} ${size}px ${fontFamily}`; ctx.fillStyle=color;
    ctx.textAlign=align;ctx.textBaseline="alphabetic";
    if (maxWidth!==Infinity) {
      while(ctx.measureText(str).width>maxWidth && size>12) {
        size--;ctx.font=`${weight} ${size}px ${fontFamily}`;
      }
    }
    ctx.fillText(str,x,y);
  }
  function rounded(x,y,w,h,r,fill,stroke) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke();}
  }
  function fitImage(im,x,y,w,h,blend=false) {
    if(!im) return;
    const s=Math.min(w/im.naturalWidth,h/im.naturalHeight);
    const dw=im.naturalWidth*s,dh=im.naturalHeight*s;
    ctx.save(); if(blend)ctx.globalCompositeOperation="screen";
    ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
    ctx.restore();
  }
  // Reuse the existing five-/ten-fold lab hologram, rather than inventing a second logo.
  function background(rare) {
    const g=ctx.createLinearGradient(0,0,1080,1350);
    g.addColorStop(0,"#080b10");g.addColorStop(.48,"#11191e");g.addColorStop(1,"#06080b");
    ctx.fillStyle=g;ctx.fillRect(0,0,1080,1350);
    const glow=ctx.createRadialGradient(540,650,42,540,650,750);
    glow.addColorStop(0,rare?"rgba(160,112,30,.12)":"rgba(73,141,167,.12)");
    glow.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1350);
    const schematic=document.querySelector(".hologram svg");
    if(schematic) {
      ctx.save();ctx.translate(540,600);ctx.scale(5.9,5.9);ctx.translate(-160,-85);
      ctx.globalAlpha=.12;ctx.strokeStyle=rare?"#e8bd6a":"#89c9e5";ctx.lineWidth=.65;
      for(const p of schematic.querySelectorAll("path")) {
        const d=p.getAttribute("d");if(d)ctx.stroke(new Path2D(d));
      }
      ctx.fillStyle=rare?"#e8bd6a":"#addef2";
      for(const c of schematic.querySelectorAll("circle")) {
        ctx.beginPath();ctx.arc(+c.getAttribute("cx"),+c.getAttribute("cy"),1.7,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    ctx.strokeStyle=rare?"#6b5638":"#394750";ctx.lineWidth=2;
    ctx.strokeRect(30,30,1020,1290);
    const accent=rare?"#f4d28a":"#a5dce9";
    for(const [x,y,sx,sy] of [[30,30,1,1],[1050,30,-1,1],[30,1320,1,-1],[1050,1320,-1,-1]]){
      line(x,y,x+sx*32,y,accent,3);line(x,y,x,y+sy*32,accent,3);
    }
  }
  function elementTile(e,name,im,x,y,w,h,accent) {
    rounded(x,y,w,h,10,"rgba(3,7,11,.70)","#46545e");
    const pad=Math.min(22,w*.08);
    const compact=h<195;
    text(String(data[e][0]),x+pad,y+pad+15,compact?21:28,accent,700);
    const symbolSize=compact?56:76;
    text(e,x+pad,y+pad+15+symbolSize,symbolSize,"#f4f7fb",750);
    if(im) {
      if(h>300)fitImage(im,x+pad,y+118,w-2*pad,h-185,true);
      else fitImage(im,x+w*.37,y+8,w*.60,h-55,true);
    }
    else {
      ctx.save();ctx.globalAlpha=.32;
      ctx.strokeStyle=accent;ctx.strokeRect(x+w*.62,y+18,w*.28,Math.min(h-65,w*.28));
      ctx.restore();
      text(e,x+w*.76,y+Math.min(h-60,20+w*.18),Math.min(44,w*.15),accent,600,"center");
    }
    text(name,x+pad,y+h-28,compact?23:30,"#fff",700,"left",w-2*pad);
    text(data[e][1],x+pad,y+h-8,compact?14:17,"#a4b2bd",500,"left",w-2*pad);
  }
  async function render(model) {
    const token=++seq;blob=null;
    if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}
    preview.hidden=true;preview.removeAttribute("src");box.classList.remove("ready");
    pending.textContent="共有画像を生成中…";status.textContent="共有画像を生成中です…";share.disabled=save.disabled=true;
    openLink.hidden=true;openLink.removeAttribute("href");
    const {winners,score,isRare,names,rarity,tagline}=model;
    try {
      const [logo,qr,...photos]=await Promise.all([
        loadImage("images/title-banner.webp"),loadImage("images/share-qr.png"),
        ...winners.map(e=>loadImage(`images/share-${e}.webp`))
      ]);
      if(token!==seq)return;
      if(!qr)throw Error("QR image missing");
      if(document.fonts?.ready)await document.fonts.ready;
      if(token!==seq)return;
      const accent=isRare?"#f3d18a":"#a7dbe9";
      background(isRare);
      if(logo)fitImage(logo,132,67,816,210,true);
      else text("金属元素タイプ診断",540,182,64,"#f6f8fb",800,"center",960);
      line(70,277,1010,277,"#46525b",1);
      text(isRare?"RARE EARTH DISCOVERY":"MATERIAL ANALYSIS COMPLETE",540,320,25,accent,700,"center");
      const n=winners.length;
      if(n===1){
        const e=winners[0];
        if(photos[0])fitImage(photos[0],350,342,660,530,true);
        else {
          rounded(640,375,290,290,16,"rgba(4,8,12,.45)",accent);
          text(String(data[e][0]),670,432,34,accent,650);
          text(e,785,564,125,"#dce7ee",750,"center");
          text(data[e][1],785,625,25,"#b2c4cf",500,"center",246);
        }
        text(String(data[e][0]).padStart(2,"0"),77,393,39,accent,700);
        text(e,70,567,190,"#f4f7fb",750);
        text(names[e],76,627,48,"#f4f7fb",720,"left",310);
        text(data[e][1],77,666,27,"#a9b8c4",500,"left",300);
        if(isRare&&tagline){text("あなたは"+names[e]+"！",540,882,45,"#f9fafb",780,"center",940);text(tagline,540,937,36,accent,700,"center",940);}else text("あなたは"+names[e]+"！",540,924,51,"#f9fafb",780,"center",940);
      } else {
        text("複数の元素が検出されました",540,372,34,"#f7fafc",700,"center");
        const cols=n<=4?2:n<=9?3:4, rows=Math.ceil(n/cols);
        const gap=14, tileW=(940-gap*(cols-1))/cols, tileH=Math.min(n===2?500:260,(550-gap*(rows-1))/rows);
        for(let i=0;i<n;i++) {
          const r=Math.floor(i/cols), c=i%cols, count=Math.min(cols,n-r*cols);
          const start=70+(940-count*tileW-(count-1)*gap)/2;
          elementTile(winners[i],names[winners[i]],photos[i],start+c*(tileW+gap),405+r*(tileH+gap),tileW,tileH,accent);
        }
      }
      line(70,970,1010,970,"#46525b",1);
      text("一致度  /  MATCH",76,1011,26,accent,650);
      text(`${score*10}%`,72,1092,80,"#f4f7fa",760);
      text(`${score}/10 問`,320,1085,26,"#a9b8c4",500);
      line(521,997,521,1100,"#46525b",1);
      text("診断タイプ",555,1011,26,accent,650);
      text((isRare?"希土類・":"")+(n>1?"複合元素":"単一元素"),555,1061,38,"#f4f7fa",750,"left",440);
      text(n>1?`${n}元素が同率`:isRare&&rarity?"全回答パターン中 "+rarity:isRare?"希土類8元素内":"基本16元素内",555,1094,23,"#a9b8c4",500);
      line(70,1121,1010,1121,"#46525b",1);
      text("TAMURA LAB",76,1194,48,"#f2f5f7",800);
      text("あなたも材料解析を体験しよう",78,1238,26,"#a7b7c2",550);
      text("金属元素タイプ診断",78,1273,24,accent,600);
      const qrSide=qr.naturalWidth/2;ctx.imageSmoothingEnabled=false;
      ctx.drawImage(qr,1010-qrSide,1132,qrSide,qrSide);ctx.imageSmoothingEnabled=true;
      filename=`TAMURA-LAB-${winners.join("-")}.png`;
      const png=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
      if(token!==seq)return;
      if(!png)throw Error("PNG generation failed");
      blob=png;objectURL=URL.createObjectURL(blob);
      preview.src=objectURL;preview.alt=`${winners.map(e=>names[e]).join("・")}、一致度${score*10}%の共有用診断カード`;
      preview.hidden=false;box.classList.add("ready");
      share.disabled=save.disabled=false;
      openLink.href=objectURL;openLink.hidden=inLine;
      status.textContent=inLine?"上の画像を長押しして保存してください。":"共有画像が完成しました。共有・保存できます。";
    } catch (e) {
      if(token!==seq)return;
      pending.textContent="共有画像を作成できませんでした。";
      status.textContent=e.message==="QR image missing"?"共有用QRコードが読み込めません。images/share-qr.png が公開されているか確認してください。":"共有画像の生成に失敗しました。ページを再読み込みしてください。テキストの共有は引き続き利用できます。";
      console.warn("Share card:",e);
    }
  }
  window.prepareShareCard=render;
  function showLineSaveGuide() {
    status.textContent="画像を長押ししてください。保存メニューが出ない場合は上の案内をご覧ください。";
    lineGuide.hidden=false;
    lineGuide.scrollIntoView({behavior:"auto",block:"start"});
  }
  function downloadImage(message) {
    if(inLine){showLineSaveGuide();return;}
    if(!blob||!objectURL){status.textContent="共有画像がまだ準備できていません。";return;}
    try{
      const a=document.createElement("a");a.href=objectURL;a.download=filename;
      document.body.appendChild(a);a.click();a.remove();
      status.textContent=message;
    }catch(e){
      status.textContent="自動保存ができません。下の「画像だけを開く」から画像を保存してください。";
    }
  }
  save.addEventListener("click",()=>downloadImage("画像の保存を開始しました。保存できない場合は「画像だけを開く」から長押し・右クリックで保存してください。"));
  share.addEventListener("click",async()=>{
    if(!blob){status.textContent="共有画像がまだ準備できていません。";return;}
    if(inLine){showLineSaveGuide();return;}
    let file;
    let canShareImage=false;
    try {
      file=new File([blob],filename,{type:"image/png"});
      canShareImage=typeof navigator.share==="function" && typeof navigator.canShare==="function" && navigator.canShare({files:[file]});
    } catch(e) {}
    if(!canShareImage){
      downloadImage("このブラウザは画像の直接共有に対応していないため、画像の保存を開始しました。保存した画像を共有先のアプリで送信してください。");
      return;
    }
    status.textContent="共有メニューを開いています。開かない場合は「画像を保存する」をお試しください。";
    share.disabled=true;
    try {
      await navigator.share({files:[file],title:"金属元素タイプ診断"});
      status.textContent="共有操作が完了しました。";
    }catch(e){
      status.textContent=e.name==="AbortError"?"共有がキャンセルされたか、共有先を開けませんでした。画像を保存して共有することもできます。":"画像を直接共有できませんでした。「画像を保存する」または「画像だけを開く」から保存して共有してください。";
    }finally{
      share.disabled=false;
    }
  });
})();
