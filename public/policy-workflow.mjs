import { policies, policyUpdated } from './policy-data.mjs';

export const policyStates = {
  draft: ['Bản nháp', 'Draft'],
  review: ['Chờ duyệt', 'Review'],
  published: ['Đã ban hành (mô phỏng)', 'Published (demo)']
};

const baseRevisions = Object.fromEntries(policies.map(entry=>{
  const body = index=>entry.sections.map(([title,text])=>title[index]+'\n'+text[index]).join('\n\n');
  return [entry.id,[{
    id:entry.id,rev:0,version:'1.0',status:'draft',updatedAt:policyUpdated,effectiveDate:'',
    titleVi:entry.title[0],titleEn:entry.title[1],bodyVi:body(0),bodyEn:body(1)
  }]];
}));
const historyFor = (revisions,id) => Object.hasOwn(revisions,id) ? revisions[id] :
  Object.hasOwn(baseRevisions,id) ? baseRevisions[id] : [];
const fail = (error = 'invalid-fields') => { throw new Error(error); };
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(+date) && date.toISOString().slice(0,10)===value;
}
export function managePolicies(demo, id, data, method) {
  const revisions = demo.policyRevisions ??= {};
  if (method==='GET') {
    if (id) return historyFor(revisions,id);
    return [...new Set([...Object.keys(baseRevisions),...Object.keys(revisions)])].map(key=>historyFor(revisions,key)[0]);
  }

  const key = id || data.id?.trim();
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(key || '') || key.length>36 || key==='new') fail();
  const history = historyFor(revisions,key);
  const previous = history[0];
  if ((!id && previous) || (id && !previous)) fail();
  const fields = Object.fromEntries(['titleVi','titleEn','bodyVi','bodyEn','version'].map(name=>[name,data[name]?.trim() || '']));
  if (![fields.titleVi,fields.titleEn].every(value=>value.length>=3 && value.length<=160)
      || ![fields.bodyVi,fields.bodyEn].every(value=>value.length>=10 && value.length<=18000)
      || !/^[A-Za-z0-9][A-Za-z0-9.-]{0,31}$/.test(fields.version)) fail();
  const { status, approved } = data;
  const effectiveDate = data.effectiveDate || '';
  if (!Object.hasOwn(policyStates,status) || (effectiveDate && !validDate(effectiveDate))) fail();
  if (previous?.rev!==undefined && Number(data.baseRevision)!==previous.rev) fail('policy-stale');
  if ((!previous && status!=='draft') || (previous?.status==='published' && status!=='draft')
      || (status==='published' && (previous?.status!=='review' || approved!==true || !effectiveDate))) fail('policy-workflow');
  if (status==='published' && Object.keys(fields).some(name=>fields[name]!==previous[name])) fail('policy-review-changed');
  const record = {
    ...fields,id:key,rev:(previous?.rev ?? 0)+1,status,effectiveDate,updatedAt:new Date().toISOString().slice(0,10)
  };
  revisions[key] = [record,...history];
  return record;
}
