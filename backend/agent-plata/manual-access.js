'use strict';
const crypto = require('node:crypto');
const courseUrls = new Map([
  ['https://claude.danenachesoft.space', new URL('https://claude.danenachesoft.space/')],
  ['https://danenachesoft.space', new URL('https://danenachesoft.space/claude/')]
]);
const PRODUCT = 'manual-claude-ai';
const BUNDLE = 'Înscriere comună · Agent AI și Manualul Claude AI';
const COOKIE = '__Secure-inscriereManualAI';
const LIFETIME = 90 * 86400;

module.exports = function manualEnrollment({stripe, nameOf, readJson, send, tooMany, secret, checkout, cleanName, EMAIL, SID, recordCoursePayment = async () => {}}) {
  const sign = body => crypto.createHmac('sha256', secret).update('inscriere:' + PRODUCT + ':v2:' + body).digest('base64url');

  function session(req) {
    const pair = (req.headers.cookie || '').split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='));
    if (!pair || pair.length > 1500) return null;
    const parts = pair.slice(COOKIE.length+1).split('.');
    if (parts.length !== 2) return null;
    const [body,signature] = parts;
    const expected = Buffer.from(sign(body)), supplied = Buffer.from(signature);
    if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected,supplied)) return null;
    try {
      const data = JSON.parse(Buffer.from(body,'base64url').toString('utf8'));
      return data.produs === PRODUCT && Number.isSafeInteger(data.exp) && data.exp > Date.now() ? data : null;
    } catch { return null; }
  }

  function grantsManual(s) {
    if (s?.payment_status !== 'paid' || s.mode !== 'payment') return false;
    const payment = s.payment_intent;
    if (payment?.latest_charge?.refunded || payment?.latest_charge?.disputed) return false;
    if (s.metadata?.produs === PRODUCT) return true;
    // The short-lived bundled offer used the same metadata as Agent-only purchases.
    // Its server-supplied payment description distinguishes the original offer.
    return s.metadata?.produs === 'curs-agent-ai' && typeof s.metadata.nume === 'string'
      && payment?.description === BUNDLE + ' (' + s.metadata.nume + ')';
  }

  function grant(res,s,cookiePath) {
    const data={produs:PRODUCT,nume:nameOf(s),exp:Date.now()+1000*LIFETIME};
    const body=Buffer.from(JSON.stringify(data)).toString('base64url');
    res.setHeader('Set-Cookie',COOKIE+'='+body+'.'+sign(body)+'; Path='+cookiePath+'; Max-Age='+LIFETIME+'; HttpOnly; Secure; SameSite=Lax');
    send(res,200,{activ:true,nume:data.nume});
  }

  async function byReceipt(email,receipt) {
    for(const address of new Set([email,email.toLowerCase()])) {
      const q = new URLSearchParams({'customer_details[email]':address,status:'complete',limit:'100','expand[]':'data.payment_intent.latest_charge'});
      for (;;) {
        const batch=await stripe('GET','/v1/checkout/sessions?'+q);
        for(const s of batch.data||[]) {
          const charge=s.payment_intent?.latest_charge;
          if(grantsManual(s) && charge && (charge.receipt_number?.toUpperCase()===receipt.toUpperCase() || charge.receipt_url===receipt)) return s;
        }
        if(!batch.has_more || !batch.data?.length) break;
        q.set('starting_after',batch.data.at(-1).id);
      }
    }
    return null;
  }

  return async function handle(req,res,path,ip) {
    res.setHeader('Cache-Control','private, no-store');
    if(path==='/api/manual/stare' && req.method==='GET'){
      const data=session(req);send(res,data?200:401,data?{activ:true,nume:data.nume}:{activ:false});return;
    }
    if(!['/api/manual/cumpara','/api/manual/confirma','/api/manual/recupereaza'].includes(path) || req.method!=='POST'){send(res,404,{});return;}
    const course = courseUrls.get(req.headers.origin);
    if(!course || !/^application\/json\b/i.test(req.headers['content-type']||'')){send(res,403,{});return;}
    if(tooMany(ip,path,path.endsWith('/recupereaza')?5:15)){send(res,429,{});return;}
    const b=await readJson(req).catch(()=>null);
    if(!b || typeof b!=='object'){send(res,400,{});return;}
    if(path.endsWith('/confirma')){
      if(typeof b.sid!=='string'||!SID.test(b.sid)){send(res,400,{});return;}
      let s;
      try{s=await stripe('GET','/v1/checkout/sessions/'+b.sid+'?expand[]=payment_intent.latest_charge');}
      catch(e){if(e.status===404){send(res,404,{});return;}throw e;}
      if(!grantsManual(s)){send(res,402,{activ:false});return;}
      void recordCoursePayment(ip);
      grant(res,s,course.pathname);return;
    }
    const email=typeof b.email==='string'?b.email.trim():'';
    if(!EMAIL.test(email)){send(res,400,{camp:'email'});return;}
    if(path.endsWith('/recupereaza')){
      const receipt=typeof b.chitanta==='string'?b.chitanta.trim():'';
      if(!/^(?:[\dA-Z-]{6,32}|https:\/\/pay\.stripe\.com\/receipts\/\S{12,1200})$/i.test(receipt)){send(res,400,{camp:'chitanta'});return;}
      const s=await byReceipt(email,receipt);
      if(!s){send(res,404,{activ:false});return;}
      grant(res,s,course.pathname);return;
    }
    const nume=cleanName(b.nume);
    if(!nume){send(res,400,{camp:'nume'});return;}
    if(session(req)){send(res,200,{activ:true});return;}
    const s=await checkout(nume,email,{
      product:PRODUCT,name:'Manualul Claude AI · Curs interactiv',
      success:course.href+'#confirmare={CHECKOUT_SESSION_ID}',cancel:course.href+'#plata-anulata'
    });
    send(res,200,{url:s.url});
  };
};
