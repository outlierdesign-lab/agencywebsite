// iPad Safari can identify itself as a Mac, including when requesting a desktop site.
export function mobileKind(nav) {
  if (/iPhone|iPad|iPod/i.test(nav.userAgent) ||
      (/Mac/i.test(nav.platform || nav.userAgent) && nav.maxTouchPoints > 1)) return 'apple';
  if (/Android|Mobile/i.test(nav.userAgent) || nav.userAgentData?.mobile) return 'mobile';
  return 'desktop';
}

export function shareable(nav, file) {
  try {
    return !!file && typeof nav.share === 'function' && nav.canShare?.({files:[file]}) === true;
  } catch { return false }
}

export function saveImagePanel(dialog, blob, filename, kind) {
  const apple = kind === 'apple';
  const url = URL.createObjectURL(blob);
  let file;
  try { file = new File([blob],filename,{type:'image/png'}) } catch {}
  const supported = shareable(navigator,file);
  const fallback = apple
    ? 'Touch and hold the image, then choose Save to Photos or Save Image.'
    : 'Touch and hold the image to save it.';
  dialog.className = 'imageSave';
  dialog.innerHTML = `<button class="close" data-close aria-label="Close">×</button>
    <h2 id="saveTitle">${apple?'save to photos.':'save your board.'}</h2>
    <p role="status"></p>
    <img alt="Your full-resolution vision board">
    ${supported?'<button class="primary" data-share-file>Share to</button>':''}
    ${supported?'<p class="note"></p>':''}`;
  dialog.setAttribute('aria-labelledby','saveTitle');
  const image=dialog.querySelector('img'),status=dialog.querySelector('[role=status]');
  image.src=url;
  status.textContent = supported ? (apple
    ? 'Tap “Share to”, then choose “Save Image”.'
    : 'Tap “Share to” and choose an app.') : fallback;
  if(supported){
    const button=dialog.querySelector('[data-share-file]');
    dialog.querySelector('.note').textContent=fallback;
    // Keep share() directly inside this tap, after rendering is complete.
    button.onclick=async e=>{
      e.stopPropagation();
      button.disabled=true;
      try {
        await navigator.share({files:[file]});
      } catch(error) {
        if(error.name!=='AbortError'){
          status.textContent=fallback;
          button.hidden=true;
          dialog.querySelector('.note')?.remove();
        }
      } finally { button.disabled=false }
    }
  }
  dialog.addEventListener('close',()=>{
    dialog.removeAttribute('aria-labelledby');
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  },{once:true});
  dialog.showModal();dialog.scrollTop=0;
}
