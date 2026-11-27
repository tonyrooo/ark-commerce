import { policyStates } from './policy-workflow.mjs';
import { e, field, form, htmlText, link, select, textarea } from './ui.mjs';

const route = '/admin?tab=policies';
const editorPath = id => route+'&id='+encodeURIComponent(id);

export function policyAdmin(ctx) {
  const { l,t,state } = ctx;
  const label = key=>t(...policyStates[key]);
  const notice = '<p class="notice">'+e(t(
    'Mô-đun quản trị demo. Nội dung và trạng thái lưu trong phiên trình duyệt. Ban hành mô phỏng chỉ xuất hiện trong quản trị.',
    'Admin demo. Content and statuses are stored in the browser session. Simulated publication is visible only in admin.'
  ))+'</p>';
  const metadata = row => '<span class="pill">'+e(label(row.status))+'</span> <span>'+
    e(t('Phiên bản ', 'Version ')+row.version+' · '+t('Lần lưu ', 'Revision ')+row.rev+' · '+t('Cập nhật ', 'Updated ')+row.updatedAt)+
    (row.effectiveDate?' · '+e(t('Hiệu lực ', 'Effective ')+row.effectiveDate):'')+'</span>';
  const controls = (entry,editing) => {
    const options = Object.keys(policyStates).filter(status=>!editing || entry.status==='published'
      ? status==='draft' : status!=='published' || entry.status==='review').map(status=>[status,label(status)]);
    return (!editing?field('id',t('Định danh đường dẫn', 'URL identifier'),{min:2,max:36,placeholder:'customer-policy'}):
      '<input type="hidden" name="baseRevision" value="'+e(entry.rev)+'">')+
      '<div class="form-grid">'+field('titleVi',t('Tiêu đề tiếng Việt','Vietnamese title'),{value:entry.titleVi,min:3,max:160})+
      field('titleEn',t('Tiêu đề tiếng Anh','English title'),{value:entry.titleEn,min:3,max:160})+'</div>'+
      textarea('bodyVi',t('Nội dung tiếng Việt','Vietnamese content'),{value:entry.bodyVi,max:18000})+
      textarea('bodyEn',t('Nội dung tiếng Anh','English content'),{value:entry.bodyEn,max:18000})+
      '<div class="form-grid">'+field('version',t('Phiên bản','Version'),{value:entry.version || '1.0',min:1,max:32})+
      field('effectiveDate',t('Ngày hiệu lực (nếu đã xác nhận)','Effective date (if confirmed)'),{value:entry.effectiveDate,type:'date',required:false})+'</div>'+
      select('status',l('status'),options,options.some(([id])=>id===entry.status)?entry.status:'draft')+
      (entry.status==='review'?'<label class="check"><input type="checkbox" name="approved"><span>'+
      e(t('Xác nhận đã duyệt nội dung để mô phỏng ban hành.','Confirm this content has been reviewed for simulated publication.'))+'</span></label>':'');
  };
  return function renderPolicyAdmin(data,key,params) {
    if (!key) {
      return notice+'<div class="care-actions">'+link(editorPath('new'),t('Tạo chính sách','Create policy'))+'</div>'+
        '<div class="admin-policy-list">'+data.map(row=>'<article class="surface"><h2><a href="'+e(editorPath(row.id))+'">'+
        e(state.lang==='vi'?row.titleVi:row.titleEn)+'</a></h2><p class="policy-meta">'+metadata(row)+'</p></article>').join('')+'</div>';
    }
    const editing = key!=='new';
    const entry = editing?data[0]:{};
    const back = link(route,t('Quản lý chính sách','Policy Management'),'outline');
    if (!entry) return notice+'<p>'+e(l('noData'))+'</p>'+back;
    const preview = params.get('preview');
    if (editing && ['vi','en'].includes(preview)) {
      const row = params.has('rev')?data.find(record=>String(record.rev)===params.get('rev')):entry;
      if (!row) return notice+'<p>'+e(l('noData'))+'</p>'+back;
      const suffix = preview==='vi'?'Vi':'En';
      return notice+'<article class="surface admin-sub" lang="'+preview+'"><p class="eyebrow">'+e(t('Xem trước','Preview'))+'</p>'+
        '<h2>'+e(row['title'+suffix])+'</h2><p class="policy-meta">'+metadata(row)+'</p><p>'+htmlText(row['body'+suffix])+'</p></article>'+
        '<div class="care-actions">'+link(editorPath(key),t('Về trình chỉnh sửa','Back to editor'),'outline')+'</div>';
    }
    return notice+'<div class="care-actions">'+back+'</div><div class="surface admin-sub"><h2>'+
      e(editing?t('Chỉnh sửa chính sách','Edit policy'):t('Tạo chính sách','Create policy'))+'</h2>'+
      (editing?'<p class="policy-meta">'+metadata(entry)+'</p><div class="inline-cta care-actions">'+
      link(editorPath(key)+'&preview=vi',t('Xem trước tiếng Việt','Preview Vietnamese'),'outline')+
      link(editorPath(key)+'&preview=en',t('Xem trước tiếng Anh','Preview English'),'outline')+'</div>':'')+
      form('admin-policy',controls(entry,editing),t('Lưu phiên bản','Save revision'),editing?'data-key="'+e(key)+'"':'')+'</div>'+
      (editing?'<section class="surface admin-sub"><h2>'+e(t('Lịch sử thay đổi','Revision history'))+'</h2><ol class="policy-history">'+
      data.map(row=>'<li><span class="policy-meta">'+metadata(row)+'</span><div class="inline-cta">'+
        '<a href="'+e(editorPath(key)+'&preview=vi&rev='+row.rev)+'">'+e(t('Xem tiếng Việt','View Vietnamese'))+'</a>'+
        '<a href="'+e(editorPath(key)+'&preview=en&rev='+row.rev)+'">'+e(t('Xem tiếng Anh','View English'))+'</a></div></li>').join('')+'</ol></section>':'');
  };
}
