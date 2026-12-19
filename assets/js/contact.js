(function(){ const {db,h}=window.WLBC; const $=id=>document.getElementById(id);
  $('c-send').onclick=async()=>{
    const body=$('c-body').value.trim(); if(!body){ $('c-msg').innerHTML='<span style="color:#c0392b">Please write a message.</span>'; return; }
    const r=await db.submitMessage($('c-type').value,$('c-name').value.trim(),$('c-email').value.trim(),body);
    if(r.offline){ $('c-msg').innerHTML='<span style="color:#c0392b">Messaging goes live once Supabase is connected.</span>'; return; }
    if(!r.ok){ $('c-msg').innerHTML='<span style="color:#c0392b">'+h.esc(r.error?.message||'Something went wrong')+'</span>'; return; }
    $('c-msg').innerHTML='<span style="color:#1e7a46">Thank you — your message has been sent.</span>';
    ['c-name','c-email','c-body'].forEach(id=>$(id).value='');
  };
})();
