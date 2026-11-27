import { inquiryKinds, supportKinds } from './copy.mjs';
import { policies, policyTitle, policyDescription, policyTopics, policyUpdated, safetyNotices } from './policy-data.mjs';
import { supportExamples } from './mock-data.mjs';
import { e, icon, link, field, select, textarea, form, htmlText } from './ui.mjs?v=care-1';

const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
const policyPath = entry => '/policies/'+entry.id;
const notice = (title,body,kind = '') => '<aside class="notice care-notice '+kind+'"><strong>'+e(title)+'</strong><p>'+e(body)+'</p></aside>';
const faq = (question,answer) => '<details><summary>'+e(question)+'</summary><p>'+htmlText(answer)+'</p></details>';
const addressLabel = ['Email hoặc số điện thoại', 'Email or phone number'];
const proofLabel = ['Mã đơn hàng (nếu có)', 'Order number (optional)'];
const attemptLabel = ['Xem trước yêu cầu demo', 'Preview demo request'];

export function productSafety(kind,t) {
  return '<aside class="notice care-notice safety-notice">'+icon('alert')+'<div><strong>'+
    e(t('Lưu ý an toàn sản phẩm','Product safety notice'))+'</strong><p>'+e(t(...safetyNotices[kind]))+
    '</p><a href="/policies/safety">'+e(t('Đọc hướng dẫn an toàn','Read the safety guide'))+'</a></div></aside>';
}

export function filterPolicyCenter(root) {
  const search = root.querySelector('[data-policy-query]');
  const topic = root.querySelector('[data-policy-topic]');
  if (!search || !topic) return;
  const query = normalize(search.value.trim()).replace(/\s+/g,' ');
  let count = 0;
  for (const card of root.querySelectorAll('[data-policy-card]')) {
    const matches = (!topic.value || card.dataset.topic===topic.value)
      && card.dataset.policySearch.includes(query);
    card.hidden = !matches;
    root.querySelector('[data-policy-index="'+card.id+'"]').hidden = !matches;
    if (matches) count++;
  }
  root.querySelector('[data-policy-empty]').hidden = count>0;
  root.querySelector('[data-policy-count]').textContent = count;
}

export function customerCare(ctx,view) {
  const { l,t,state,content,orderStatus,ticketStatus } = ctx;
  const { heading } = view;
  const localize = pair => t(...pair);
  const options = choices => choices.map(([value,vi,en])=>[value,t(vi,en)]);
  const draftLabel = () => t('Dự thảo · Chưa ban hành','Draft · Not issued');
  const draftNote = () => notice(draftLabel(),t(
    'Nội dung phục vụ đồ án Business Plan. Các thời hạn và điều kiện đề xuất đang chờ ARK phê duyệt.',
    'Prepared for the Business Plan project. Proposed timeframes and conditions are awaiting ARK approval.'
  ));
  const headingTrail = (title,leadingLink) => '<nav class="breadcrumbs" aria-label="'+e(t('Đường dẫn','Breadcrumb'))+'"><a href="/">'+e(l('home'))+'</a><span aria-hidden="true">/</span>'+
    (leadingLink?'<a href="/policies">'+e(localize(policyTitle))+'</a><span aria-hidden="true">/</span>':'')+'<span aria-current="page">'+e(title)+'</span></nav>';
  const meta = () => '<div class="policy-meta"><span class="pill">'+e(draftLabel())+'</span><span>'+e(t('Cập nhật ', 'Updated '))+
    '<time datetime="'+policyUpdated+'">'+e(new Intl.DateTimeFormat(state.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(policyUpdated)))+'</time></span></div>';
  const safetyBox = kind => productSafety(kind,t);
  const consent = () => '<div class="consent"><label class="check"><input name="privacyRead" type="checkbox" required><span>'+
    e(t('Tôi đã đọc chính sách bảo mật dữ liệu.','I have read the Privacy Policy.'))+
    '</span></label><a href="/policies/privacy" target="_blank" rel="noopener">'+e(t('Đọc chính sách bảo mật (tab mới)','Read the Privacy Policy (new tab)'))+'</a></div>';
  const formatDay = value => new Intl.DateTimeFormat(state.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(value));
  const submitResult = () => '<div class="care-result" aria-live="polite" tabindex="-1" hidden></div>';
  const requestTypes = [...supportKinds,
    ['defect','Báo lỗi sản phẩm','Report a product defect'],
    ['incident','Báo nguy cơ mất an toàn','Report a safety concern'],
    ['billing','Hóa đơn','Billing inquiry'],
    ['privacy','Yêu cầu về quyền riêng tư','Privacy request']
  ];
  function policyHub() {
    const byId = id => policies.find(entry=>entry.id===id);
    const topicOptions = Object.entries(policyTopics).map(([id,name])=>[id,localize(name)]);
    return heading('ARK',localize(policyTitle),localize(policyDescription))+
      '<div class="wrap content-section care-page">'+headingTrail(localize(policyTitle))+draftNote()+
      '<section class="policy-controls surface" aria-label="'+e(t('Tìm và lọc chính sách','Find and filter policies'))+'">'+
      '<label class="field"><span>'+e(t('Tìm chính sách','Search policies'))+'</span><span class="policy-search">'+icon('search')+
      '<input type="search" data-policy-query maxlength="120" placeholder="'+e(t('Ví dụ: đổi size','For example: size exchange'))+'"></span></label>'+
      select('policyTopic',t('Chủ đề','Topic'),[['',t('Tất cả chủ đề','All topics')],...topicOptions],'','data-policy-topic')+
      '<p class="policy-count" role="status"><span data-policy-count>'+policies.length+'</span> '+e(t('chính sách','policies'))+'</p></section>'+
      '<div class="policy-layout"><aside class="surface policy-toc"><nav aria-labelledby="policy-toc-title"><h2 id="policy-toc-title">'+
      e(t('Mục lục','On this page'))+'</h2>'+policies.map(entry=>'<a data-policy-index="'+entry.id+'" href="#'+entry.id+'">'+e(localize(entry.title))+'</a>').join('')+'</nav>'+
      link('/support',t('Trung tâm hỗ trợ','Support Center'),'outline')+'</aside>'+
      '<div><p class="notice" data-policy-empty hidden>'+e(t('Không có chính sách phù hợp. Hãy thử từ khóa hoặc chủ đề khác.','No matching policies. Try another keyword or topic.'))+'</p>'+
      '<div class="policy-card-grid">'+policies.map(entry=>{
        const terms = [policyTopics[entry.topic],entry.title,entry.summary,entry.sections,entry.faq].flat(Infinity).join(' ');
        return '<article class="surface policy-card" id="'+entry.id+'" tabindex="-1" data-policy-card data-topic="'+entry.topic+'" data-policy-search="'+e(normalize(terms))+'">'+
          (entry.id==='returns'?'<span id="refund" tabindex="-1"></span>':'')+'<span class="care-icon">'+icon(entry.icon)+'</span><h2><a href="'+policyPath(entry)+'">'+e(localize(entry.title))+'</a></h2>'+
          '<p>'+e(localize(entry.summary))+'</p>'+meta()+
          '<details><summary>'+e(t('Câu hỏi nhanh','Quick answer'))+'</summary><p><strong>'+e(localize(entry.faq[0]))+'</strong></p><p>'+
          e(localize(entry.faq[1]))+'</p></details><a class="care-link" href="'+policyPath(entry)+'">'+e(t('Đọc chính sách','Read policy'))+' <span aria-hidden="true">→</span></a></article>';
      }).join('')+'</div></div></div>'+
      '<section class="care-faq" id="faq" tabindex="-1"><h2>'+e(t('Câu hỏi về chính sách','Policy FAQs'))+'</h2>'+
      ['warranty','returns','shipping','payment'].map(id=>faq(...byId(id).faq.map(localize))).join('')+'</section></div>';
  }
  function policyPage(entry) {
    const title = localize(entry.title);
    const recall = entry.id==='incidents';
    const safety = entry.id==='safety';
    return heading('ARK',title,localize(entry.summary))+'<div class="wrap content-section care-page">'+headingTrail(title,true)+
      '<div class="policy-layout"><aside class="surface policy-toc"><nav aria-labelledby="article-toc-title"><h2 id="article-toc-title">'+
      e(t('Trong chính sách này','In this policy'))+'</h2>'+entry.sections.map(([section],i)=>'<a href="#section-'+(i+1)+'">'+e(localize(section))+'</a>').join('')+
      (recall?'<a href="#recall-notices">'+e(t('Thông báo thu hồi','Recall notices'))+'</a>':'')+
      '<a href="#faq">'+e(t('Câu hỏi thường gặp','Frequently asked questions'))+'</a></nav>'+link('/policies',t('Tất cả chính sách','All policies'),'outline')+'</aside>'+
      '<article class="surface policy-article">'+meta()+draftNote()+
      (safety?notice(t('Lưu ý an toàn sản phẩm','Product safety notice'),t(
        'Ưu tiên an toàn con người. Dừng sử dụng nếu thiết bị hoặc điều kiện xung quanh có dấu hiệu nguy hiểm.',
        'Put personal safety first. Stop using the product if the equipment or surroundings become unsafe.')):'')+
      (recall?'<section id="recall-notices" tabindex="-1"><h2>'+e(t('Thông báo thu hồi','Recall notices'))+'</h2><p>'+
      e(t('Hiện chưa có thông báo thu hồi đã xác minh được đăng trên trang này.','No verified recall notices have been posted on this page.'))+'</p></section>':'')+
      entry.sections.map(([title,body],i)=>'<section id="section-'+(i+1)+'" tabindex="-1"><h2>'+e(localize(title))+'</h2><p>'+e(localize(body))+'</p></section>').join('')+
      '<section id="faq" tabindex="-1"><h2>'+e(t('Câu hỏi thường gặp','Frequently asked questions'))+'</h2>'+faq(...entry.faq.map(localize))+'</section>'+
      '<div class="inline-cta care-actions">'+
      (entry.action?link(entry.action,({warranty:t('Yêu cầu bảo hành','Warranty request'),returns:t('Yêu cầu đổi trả','Return request'),
      shipping:t('Tra cứu đơn hàng','Track an order'),privacy:t('Hỗ trợ quyền riêng tư','Privacy help'),safety:t('Xem hướng dẫn','View guides'),
      incidents:t('Báo cáo sự cố hoặc lỗi','Report a hazard or defect'),partnership:t('Đăng ký quan tâm','Express interest')})[entry.id]):'')+
      (recall?link('/support?request=defect#request',t('Báo lỗi sản phẩm','Report a product defect'),'outline'):'')+
      link('/support',t('Trung tâm hỗ trợ','Support Center'),'outline')+'</div></article></div></div>';
  }
  function careCard(href,glyph,title,body) {
    return '<a class="surface care-card" href="'+href+'"><span class="care-icon">'+icon(glyph)+'</span><div><strong>'+
      e(title)+'</strong><p>'+e(body)+'</p></div><span aria-hidden="true">→</span></a>';
  }
  function orderLookup(warranty) {
    const id = warranty?'warranty-lookup':'order-lookup';
    return '<section id="'+id+'" class="surface" tabindex="-1"><h2>'+e(warranty?t('Tra cứu bảo hành','Check warranty'):t('Tra cứu đơn hàng','Track an order'))+'</h2><p class="muted">'+
      e(warranty?t('Xem thông tin từ đơn mẫu đã giao. Thời hạn 6 tháng đang ở mức đề xuất.','Check a delivered sample order. Six months is a proposed period.'):
        t('Tra đơn mẫu bằng mã đơn và email đã dùng để đặt.','Find a sample order using the reference and checkout email.'))+'</p>'+
      form(id,
        field('id',t('Mã đơn hàng','Order number'),{value:supportExamples[warranty?'deliveredOrder':'order'],min:8,max:32,autocomplete:'off'})+
        field('email',l('email'),{value:supportExamples.email,type:'email',max:254,autocomplete:'off'}),
        t('Tra cứu mẫu','Look up sample'))+submitResult()+'</section>';
  }
  function requestForm() {
    const params = new URLSearchParams(location.search);
    const suggested = params.get('request');
    const requested = requestTypes.some(([id])=>id===suggested) ? suggested : 'general';
    const sampleOrder = params.get('order') || '';
    const order = /^(?:[a-f0-9]{8}|[a-f0-9]{32})$/i.test(sampleOrder)?sampleOrder:'';
    const lines = [['',t('Chưa xác định','Not sure')],['floodguard','ARK FLOODGUARD'],['daily-kit','ARK DAILY KIT']];
    const allowed = 'accept="image/jpeg,image/png,image/webp" aria-describedby="support-photo-help"';
    return '<section id="request" class="surface care-request" tabindex="-1"><h2>'+e(t('Biểu mẫu hỗ trợ','Support request form'))+'</h2><p class="muted">'+
      e(t('Dùng dữ liệu mẫu để xem trước yêu cầu. Thông tin chỉ hiển thị trên trang này.',
        'Use sample data to preview your request. Your entries are displayed on this page only.'))+'</p>'+
      form('ticket-preview',select('kind',t('Loại yêu cầu','Request type'),options(requestTypes),requested)+
        '<div class="form-grid">'+field('name',t('Họ và tên','Full name'),{min:2,max:90,autocomplete:'off'})+
        field('contact',localize(addressLabel),{max:254,autocomplete:'off'})+'</div>'+
        '<div class="form-grid">'+field('orderId',localize(proofLabel),{value:order,required:false,max:64})+
        select('line',t('Sản phẩm','Product'),lines)+'</div>'+
        field('version',t('Phiên bản hoặc kích thước (nếu biết)','Variant or size (if known)'),{required:false,max:60,placeholder:'S, M, L / Basic, Plus, Premium'})+
        textarea('body',t('Mô tả vấn đề','Describe the issue'))+
        '<label class="field"><span>'+e(t('Ảnh minh họa (không bắt buộc)','Optional photo'))+'</span><input name="photo" type="file" '+allowed+'></label>'+
        '<p class="muted" id="support-photo-help">'+e(t('JPG, PNG hoặc WebP, tối đa 5 MB. Chỉ chọn ảnh có sẵn hoặc lấy được an toàn. Ảnh không được tải lên.',
          'JPG, PNG or WebP, up to 5 MB. Only select a photo you already have or can obtain safely. The file is not uploaded.'))+'</p>'+
        consent(),localize(attemptLabel))+submitResult()+'</section>';
  }
  function support() {
    const extraFaq = state.content.filter(row=>row.key.startsWith('faq.')&&row.key.endsWith('.title')).map(row=>[content(row.key),content(row.key.replace(/title$/,'body'))]);
    const faqs = [
      [t('ARK đã mở bán chưa?','Is ARK taking orders?'),t('Giá và tồn kho dùng để minh họa. Đơn mẫu chỉ lưu trong phiên trình duyệt.','Prices and stock are illustrative. Sample orders are stored in this browser session.')],
      [t('Tôi tìm kích cỡ bằng cách nào?','How do I find the right size?'),t('Dùng công cụ Tìm kích cỡ để đối chiếu số đo mẫu. Các giới hạn chính thức đang chờ xác nhận.','Use the size finder to check sample measurements. Official limits remain pending.')],
      [t('Tôi cần làm gì khi có nguy cơ mất an toàn?','What should I do if I spot a safety risk?'),t('Dừng sử dụng, giữ khoảng cách và xem hướng dẫn báo cáo sự cố. Đừng thử lại khi điều kiện nguy hiểm.','Stop use, keep your distance and read the incident guidance. Do not retest in a hazardous situation.')],
      ...extraFaq
    ];
    const title = t('Trung tâm hỗ trợ ARK','ARK Customer Support Center');
    return heading('ARK',title,t('Tìm hướng dẫn, kiểm tra đơn hàng mẫu và chuẩn bị thông tin cần thiết cho yêu cầu hỗ trợ.',
      'Find guidance, check sample orders and see what information to prepare for a support request.'))+
      '<div class="wrap content-section care-page">'+headingTrail(title)+
      '<div class="care-card-grid">'+[
        ['#order-lookup','truck',t('Tra cứu đơn hàng','Track an order'),t('Kiểm tra tình trạng đơn mẫu','Check a sample order status')],
        ['#warranty-lookup','search',t('Tra cứu bảo hành','Check warranty'),t('Xem thông tin phiên bản và giao hàng mẫu','Check sample variants and delivery')],
        ['/support?request=warranty#request','shield',t('Yêu cầu bảo hành','Warranty request'),t('Chuẩn bị mã đơn và mô tả lỗi','Prepare purchase details and a description')],
        ['/support?request=return#request','return',t('Yêu cầu đổi trả','Returns and exchanges'),t('Chọn lý do và xem chính sách áp dụng','Choose a reason and read the draft policy')],
        ['/policies/incidents','flag',t('Báo lỗi và sự cố','Report a defect or incident'),t('Hướng dẫn dừng sử dụng và thu hồi','Stop-use and recall guidance')],
        ['#guides','document',t('Hướng dẫn sử dụng','Product guides'),t('Xem hướng dẫn theo dòng sản phẩm','Find guidance for each product line')],
        ['#faq','help',t('Câu hỏi thường gặp','FAQs'),t('Câu trả lời về sản phẩm và đơn mẫu','Answers about products and demo orders')],
        ['#contact','people',t('Liên hệ hỗ trợ','Contact support'),t('Tình trạng các kênh chính thức','Official contact channel availability')]
      ].map(args=>careCard(...args)).join('')+'</div>'+
      '<div class="care-workspace">'+requestForm()+'<div class="stack">'+orderLookup(false)+orderLookup(true)+
      '<section id="sample-requests" class="surface" tabindex="-1"><h2>'+e(t('Tra cứu yêu cầu mẫu','Look up a sample request'))+'</h2><p class="muted">'+
      e(t('Dùng dữ liệu mẫu điền sẵn hoặc tra cứu hồ sơ demo có từ trước trong phiên này.',
        'Use the prefilled sample or look up an earlier demo record in this session.'))+'</p>'+
      form('track-ticket',field('id',t('Mã yêu cầu mẫu','Sample request ID'),{value:supportExamples.ticket,min:32,max:32})+
      field('email',l('email'),{value:supportExamples.email,type:'email',max:254}),t('Tra cứu mẫu','Look up sample'))+submitResult()+'</section></div></div>'+
      '<div class="care-lower"><section class="surface" id="guides" tabindex="-1"><h2>'+e(t('Hướng dẫn sử dụng và an toàn','Product guidance and safety'))+'</h2>'+
      safetyBox('floodguard')+safetyBox('daily-kit')+'<div class="inline-cta care-actions">'+
      link('/how-it-works',t('Cấu tạo FLOODGUARD','FLOODGUARD design'),'outline')+link('/size-finder',l('finder'),'outline')+'</div></section>'+
      '<section id="contact" class="surface" tabindex="-1"><h2>'+e(t('Liên hệ chăm sóc khách hàng','Contact customer support'))+'</h2><p>'+
      e(t('Kênh liên hệ và đầu mối quyền riêng tư chính thức sẽ được cập nhật khi ARK xác minh.',
        'Official customer support and privacy contacts will be listed once verified.'))+'</p><div class="inline-cta care-actions">'+
      link('/support?request=general#request',t('Mở biểu mẫu demo','Open demo form'),'outline')+
      link('/policies/incidents',t('Hướng dẫn khi có sự cố','Incident guidance'),'outline')+'</div></section></div>'+
      '<section id="faq" class="care-faq" tabindex="-1"><h2>'+e(t('Câu hỏi thường gặp','Frequently asked questions'))+'</h2>'+
      faqs.map(args=>faq(...args)).join('')+'<div class="care-actions">'+link('/policies',localize(policyTitle),'outline')+'</div></section></div>';
  }
  function partners() {
    return heading('ARK B2B',t('Hợp tác cùng ARK','Partner with ARK'),t('Tìm hiểu cơ hội phân phối, bán lẻ và sử dụng sản phẩm ARK tại cơ sở của bạn.',
      'Explore potential distribution, retail and on-site use of ARK products.'))+
      '<section class="wrap content-section care-page">'+headingTrail(t('Hợp tác','Partnerships'))+
      '<div class="two-col"><div><h2>'+e(t('Đối tượng quan tâm','Who can express interest'))+'</h2><div class="partner-list">'+[
        t('Cửa hàng phụ kiện xe máy','Motorcycle accessory shops'),t('Đại lý bán lẻ','Retail partners'),
        t('Đơn vị quản lý bãi đỗ xe','Parking operators'),t('Trường học','Schools'),t('Doanh nghiệp và tổ chức','Businesses and organizations')
      ].map(title=>'<div>'+icon('check')+e(title)+'</div>').join('')+'</div><div class="care-actions">'+link('/policies/partnership',t('Đọc chính sách hợp tác','Read the partnership policy'),'outline')+'</div></div>'+
      '<div class="surface care-request" id="partnership-form" tabindex="-1"><h2>'+e(t('Đăng ký quan tâm hợp tác','Express partnership interest'))+'</h2><p class="muted">'+
      e(t('Biểu mẫu demo cho phép xem lại thông tin. Dữ liệu không được gửi đến ARK.','Preview your details in this demo form. The information is not sent to ARK.'))+'</p>'+
      form('inquiry-preview',select('kind',t('Nhu cầu','Inquiry type'),options(inquiryKinds),'partnership')+
        field('organization',t('Tên tổ chức','Organization'),{min:2,max:120})+
        '<div class="form-grid">'+field('name',t('Người liên hệ','Contact name'),{min:2,max:90,autocomplete:'off'})+
        field('contact',localize(addressLabel),{max:254,autocomplete:'off'})+'</div>'+
        textarea('body',t('Mô tả nhu cầu','Describe your needs'))+consent(),t('Xem trước đăng ký demo','Preview demo inquiry'))+
      submitResult()+'</div></div></section>';
  }
  const resultRow = (label,value) => value ? '<div><dt>'+e(label)+'</dt><dd>'+htmlText(value)+'</dd></div>' : '';
  function requestPreview(data,formKind) {
    const partner = formKind==='inquiry-preview';
    const choices = partner?inquiryKinds:requestTypes;
    const requestType = choices.find(([key])=>key===data.kind);
    const product = {floodguard:'ARK FLOODGUARD','daily-kit':'ARK DAILY KIT'}[data.line];
    return '<h3>'+e(t('Bản xem trước · Chưa gửi','Preview · Not sent'))+'</h3><dl class="definition">'+
      resultRow(t('Loại yêu cầu','Request type'),requestType?t(requestType[1],requestType[2]):'')+
      resultRow(t('Tổ chức','Organization'),data.organization)+resultRow(t('Họ và tên','Full name'),data.name)+
      resultRow(localize(addressLabel),data.contact)+resultRow(localize(proofLabel),data.orderId)+
      resultRow(t('Sản phẩm','Product'),product)+resultRow(t('Phiên bản','Variant'),data.version)+
      resultRow(t('Nội dung','Description'),data.body)+resultRow(t('Ảnh đã chọn trên máy','Selected local file'),data.photo?.name)+'</dl>';
  }
  function lookupResult(row,kind) {
    if (kind==='track-ticket') {
      return '<h3>'+e(t('Hồ sơ hỗ trợ mẫu','Sample support record'))+'</h3><p>'+e(row.subject)+' · '+e(ticketStatus(row.status))+'</p>'+
        (row.reply?'<p>'+htmlText(row.reply)+'</p>':'');
    }
    const warranty = kind==='warranty-lookup';
    return '<h3>'+e(warranty?t('Thông tin bảo hành tham khảo','Sample warranty information'):t('Đơn hàng mẫu','Sample order'))+'</h3>'+
      '<dl class="definition">'+resultRow(t('Mã đơn','Order number'),row.id)+resultRow(l('status'),orderStatus(row.status))+
      resultRow(t('Sản phẩm','Products'),row.items.map(item=>item.title+' × '+item.quantity).join('\n'))+
      resultRow(t('Ngày nhận hàng mẫu','Sample delivery date'),row.deliveredAt?formatDay(row.deliveredAt):'')+'</dl>'+
      (warranty?'<p>'+e(row.status==='delivered'
        ?t('Thời hạn 6 tháng là đề xuất. Hồ sơ mẫu không xác nhận quyền bảo hành.', 'The proposed six-month period is indicative. Sample records do not establish warranty eligibility.')
        :t('Đơn mẫu chưa có xác nhận giao thành công.', 'This sample order has no confirmed delivery.'))+'</p>'+
        '<a class="care-link" href="/policies/warranty">'+e(t('Đọc chính sách bảo hành','Read the warranty policy'))+'</a>':'');
  }
  return { policyHub, policyPage, support, partners, requestPreview, lookupResult };
}
