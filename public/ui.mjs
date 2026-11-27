export const escape = (value = '') => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const icons = {
  cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  heart:'<path d="M20.8 8.6c0 4.2-8.8 9.8-8.8 9.8S3.2 12.8 3.2 8.6A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.4Z"/>',
  bag:'<path d="M5 7h14l2 13H3L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  ruler:'<path d="m4 15 11-11 5 5L9 20zM8 11l2 2m1-5 2 2m1-5 2 2"/>',
  shield:'<path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
  location:'<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  cloud:'<path d="M5 15a4 4 0 1 1 1-7.9A6 6 0 0 1 17.5 9 3 3 0 1 1 18 15H5Zm3 3-1 2m6-2-1 2m6-2-1 2"/>',
  photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-5 5 6"/>',
  expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  comparison:'<path d="M4 7h16M4 12h16M4 17h16M9 4v6m6-1v6m-5-1v6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18"/>',
  truck:'<path d="M3 5h12v12H3zM15 9h3l3 4v4h-6"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  wallet:'<path d="M20 8V5H5a2 2 0 0 0 0 4h15v11H5a2 2 0 0 1-2-2V7"/><path d="M20 12h-5a2 2 0 0 0 0 4h5"/><path d="M15 14h.01"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  document:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  alert:'<path d="M12 4 2.8 20h18.4L12 4Zm0 6v4m0 3h.01"/>',
  flag:'<path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>',
  return:'<path d="m8 6-5 5 5 5m-5-5h12a5 5 0 0 1 0 10h-2"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1.2-1 2m0 3h.01"/>',
  sort:'<path d="M5 7h14M7 12h10m-8 5h6"/>'
};
export const icon = name => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name] || '')+'</svg>';
export const e = escape;
export const htmlText = value => e(value).replace(/\n/g,'<br>');
export const link = (url,label,look = 'primary') => '<a class="btn '+look+'" href="'+e(url)+'">'+e(label)+'</a>';
export const button = (label,action,look='primary',attrs='') => '<button class="btn '+look+'" type="button" data-action="'+e(action)+'" '+attrs+'>'+e(label)+'</button>';
export const iconButton = (name,label,action,attrs='') => '<button class="icon-btn" type="button" aria-label="'+e(label)+'" title="'+e(label)+'" data-action="'+e(action)+'" '+attrs+'>'+icon(name)+'</button>';
export const field = (name,label,{type='text',value='',required=true,min,max,autocomplete,placeholder}={}) =>
  '<label class="field"><span>'+e(label)+'</span><input name="'+e(name)+'" type="'+e(type)+'" value="'+e(value)+'"'+(required?' required':'')+(min!==undefined?' '+(type==='number'?'min':'minlength')+'="'+min+'"':'')+(max!==undefined?' '+(type==='number'?'max':'maxlength')+'="'+max+'"':'')+(autocomplete?' autocomplete="'+e(autocomplete)+'"':'')+(placeholder?' placeholder="'+e(placeholder)+'"':'')+'></label>';
export const textarea = (name,label,{value='',required=true,min=10,max=3500}={}) =>
  '<label class="field"><span>'+e(label)+'</span><textarea name="'+e(name)+'" minlength="'+min+'" maxlength="'+max+'" rows="4"'+(required?' required':'')+'>'+e(value)+'</textarea></label>';
export const select = (name,label,opts,current='',extra='') =>
  '<label class="field"><span>'+e(label)+'</span><select name="'+e(name)+'" '+extra+'>'+opts.map(([value,text])=>'<option value="'+e(value)+'"'+(value===current?' selected':'')+'>'+e(text)+'</option>').join('')+'</select></label>';
export const form = (name,fields,cta,attrs='') =>
  '<form data-form="'+e(name)+'" '+attrs+'>'+fields+'<p class="form-error" role="alert" hidden></p><button class="btn primary" type="submit">'+e(cta)+'</button></form>';
export const image = (url,alt,attrs='') =>
  '<img src="'+e(url)+'" alt="'+e(alt)+'" '+attrs+'>';
