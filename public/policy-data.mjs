export const policyTitle = ['Trung tâm chính sách ARK', 'ARK Policy Center'];
export const policyDescription = [
  'Tra cứu dự thảo chính sách bảo hành, đổi trả, giao nhận, bảo mật và an toàn dành cho khách hàng ARK.',
  'Find ARK’s proposed customer policies on warranty, returns, delivery, privacy and product safety.'
];
export const policyUpdated = '2026-11-27';
export const policyTopics = {
  orders: ['Đơn hàng và hậu mãi', 'Orders and after-sales'],
  rights: ['Quyền lợi và bảo mật', 'Customer rights and privacy'],
  safety: ['An toàn sản phẩm', 'Product safety'],
  partners: ['Hợp tác', 'Partnerships']
};

export const safetyNotices = {
  floodguard: [
    'Chỉ dùng cho xe đang đỗ và trong điều kiện đã được xác nhận. Ưu tiên đưa xe đến nơi an toàn khi có thể. Dừng thao tác nếu khu vực có nguy cơ mất an toàn.',
    'Use only for parked vehicles in confirmed conditions. Move the vehicle somewhere safe when possible. Stop if conditions become unsafe.'
  ],
  'daily-kit': [
    'Kiểm tra khả năng tương thích trước khi dùng. Giữ thông thoáng bộ phận điều khiển, phanh, đèn, tản nhiệt và cổng sạc. DAILY KIT không phải thiết bị chống ngập.',
    'Check compatibility before use. Keep controls, brakes, lights, ventilation and charging ports unobstructed. DAILY KIT is not flood protection equipment.'
  ]
};

export const policies = [
  {
    id: 'warranty', topic: 'orders', icon: 'shield', source: 'P17',
    title: ['Chính sách bảo hành', 'Warranty Policy'],
    summary: [
      'ARK đề xuất bảo hành lỗi sản xuất của FLOODGUARD và DAILY KIT trong 6 tháng kể từ ngày nhận hàng thành công.',
      'ARK proposes six months of coverage for manufacturing defects in FLOODGUARD and DAILY KIT from successful receipt.'
    ],
    sections: [
      [['Phạm vi và điều kiện', 'Coverage and conditions'], [
        'Áp dụng dự kiến cho hàng do ARK hoặc kênh được ủy quyền bán, xác minh bằng mã đơn hoặc chứng từ mua hàng hợp lệ. Xem xét lỗi vật liệu, mối nối, van, khóa, đường may hoặc phụ kiện do sản xuất khi dùng đúng hướng dẫn và giới hạn đã công bố.',
        'Proposed coverage applies to purchases from ARK or authorized sellers with a valid order number or proof of purchase. It covers manufacturing faults in materials, seams, valves, fasteners, stitching or accessories when used as directed within published limits.'
      ]],
      [['Cách yêu cầu bảo hành', 'How to request service'], [
        'Chuẩn bị mã đơn hoặc chứng từ mua, phiên bản hoặc mã lô nếu có và mô tả lỗi. Chỉ cung cấp ảnh nếu lấy được an toàn. Khi tiếp nhận, ARK dự kiến xác nhận tình trạng và thống nhất thời gian xử lý phù hợp.',
        'Prepare the order number or proof of purchase, variant or batch number if available, and a description. Provide photos only if safe to obtain. ARK plans to confirm the condition at intake and agree on an appropriate service timeline.'
      ]],
      [['Sửa chữa, thay thế và hoàn tiền', 'Repair, replacement and refund'], [
        'Với bảo hành thuộc trách nhiệm ARK, ARK chịu chi phí sửa chữa và vận chuyển hai chiều. Nếu lỗi không thể khắc phục hoặc lặp lại, xem xét thay thế hoặc hoàn tiền theo quyền áp dụng. Có thể thỏa thuận sản phẩm dùng tạm hoặc giải pháp khác nếu phù hợp.',
        'When ARK is responsible for warranty service, ARK covers repairs and shipping both ways. If the defect cannot be resolved or recurs, replacement or refund is considered in line with applicable rights. A temporary replacement or another suitable option may be agreed.'
      ]],
      [['Đánh giá theo nguyên nhân', 'Assessment by cause'], [
        'Hao mòn, vết thủng, sửa đổi hoặc dùng sai được xem xét theo nguyên nhân cụ thể. Tiếp xúc nước hoặc mất hộp không tự động làm mất quyền bảo hành. Chi phí ngoài bảo hành cần báo trước và có sự đồng ý. Quyền bắt buộc của khách hàng vẫn được áp dụng.',
        'Wear, punctures, alterations and improper use are assessed by cause. Water exposure or missing packaging alone does not disqualify a claim. Out-of-warranty charges require prior disclosure and agreement. Mandatory consumer rights still apply.'
      ]]
    ],
    faq: [['Cần giữ hộp để yêu cầu bảo hành không?', 'Do I need the original box?'], [
      'Có thể dùng bằng chứng mua hàng hợp lệ. Tình trạng thiếu hộp được xem xét theo mức độ liên quan đến lỗi.',
      'Valid proof of purchase can be used. Missing packaging is considered only where relevant to the issue.'
    ]],
    action: '/support?request=warranty#request'
  },
  {
    id: 'returns', topic: 'orders', icon: 'return', source: 'P18',
    title: ['Chính sách đổi trả và hoàn tiền', 'Return, Exchange & Refund Policy'],
    summary: [
      'Xem cách xử lý hàng lỗi, giao sai, đổi kích cỡ, hủy đơn, hoàn tiền và thu hồi an toàn.',
      'Find guidance for defective or incorrect deliveries, size exchanges, cancellations, refunds and safety recalls.'
    ],
    sections: [
      [['Hàng lỗi, giao sai hoặc giao thiếu', 'Defective, incorrect or incomplete orders'], [
        'Gửi mã đơn và mô tả để ARK xác minh, bổ sung, đổi hoặc hoàn tiền phù hợp. ARK chịu chi phí cần thiết nếu lỗi thuộc trách nhiệm của ARK. Có thể cung cấp các bằng chứng hợp lệ khác ngoài video mở hộp.',
        'Share the order number and description for review, fulfillment, replacement or refund as appropriate. ARK covers necessary costs when responsible. Other valid evidence can be used in addition to an unboxing video.'
      ]],
      [['Đổi kích cỡ hoặc đổi ý', 'Size exchanges and change of mind'], [
        'Đề xuất tiếp nhận trong 7 ngày từ khi nhận hàng với đơn mua trực tiếp đủ điều kiện, hàng chưa sử dụng, đủ bộ và đủ điều kiện bán lại. Khách chịu phí đã được công bố và đồng ý. ARK chịu phí nếu tư vấn sai. Mốc này không hạn chế quyền xử lý hàng lỗi hoặc thu hồi.',
        'The proposed window is seven days from receipt for eligible direct orders with unused, complete, resalable items. Customers pay previously disclosed and agreed shipping costs. ARK pays if its advice was incorrect. This window does not restrict rights for defects or recalls.'
      ]],
      [['Hủy đơn, giao trễ hoặc không giao được', 'Cancellation, delays and non-delivery'], [
        'Có thể yêu cầu hủy trước khi đơn được bàn giao cho đơn vị vận chuyển. Nếu giao trễ, không giao được hoặc hết hàng, phương án có thể gồm chờ, đổi hoặc hủy. Khoản đã trả được xử lý theo quyền áp dụng và điều kiện của kênh bán.',
        'Cancellation can be requested before carrier handoff. Delays, non-delivery or unavailable stock may lead to waiting, replacement or cancellation. Amounts paid are handled under applicable rights and the sale channel’s terms.'
      ]],
      [['Cách xử lý hoàn tiền', 'How refunds are processed'], [
        'Mục tiêu đề xuất là khởi tạo hoàn tiền trong 5–7 ngày làm việc sau khi xác minh và phê duyệt hợp lệ, hoặc sớm hơn nếu quy định áp dụng yêu cầu. Ngân hàng hoặc nền tảng có thể cần thêm thời gian để ghi nhận tiền về.',
        'ARK’s proposed target is to initiate a refund within 5–7 business days after verification and valid approval, or sooner if required. Banks or platforms may take additional time to post the refund.'
      ]],
      [['Thu hồi vì an toàn', 'Safety recalls'], [
        'Dừng sử dụng khi có dấu hiệu mất an toàn. Làm theo hướng dẫn thu hồi và hoàn trả an toàn đã xác minh. Việc tiếp nhận yêu cầu thu hồi không phụ thuộc vào việc còn hộp.',
        'Stop using a product with suspected safety issues. Follow verified recall and safe return instructions. Original packaging is not a precondition for recall assistance.'
      ]]
    ],
    faq: [['Bao lâu tiền hoàn về tài khoản?', 'When will the refund reach my account?'], [
      'Mốc đề xuất 5–7 ngày làm việc là thời gian ARK khởi tạo sau xác minh và phê duyệt hợp lệ. Thời gian tiền về phụ thuộc phương thức hoàn tiền.',
      'The proposed 5–7 business days cover ARK’s initiation after verification and approval. Posting time depends on the payment method.'
    ]],
    action: '/support?request=return#request'
  },
  {
    id: 'shipping', topic: 'orders', icon: 'truck', source: 'P14',
    title: ['Chính sách vận chuyển và giao nhận', 'Shipping & Delivery Policy'],
    summary: [
      'Phạm vi phục vụ dự kiến tại Đà Nẵng. Phí và thời gian dự kiến cần được hiển thị trước khi xác nhận đơn.',
      'The proposed service area is Da Nang. Fees and expected timing should be shown before order confirmation.'
    ],
    sections: [
      [['Xác nhận và đóng gói', 'Confirmation and packing'], [
        'Kiểm tra phiên bản, số lượng, tồn kho, địa chỉ, giá, phí giao hàng và phương thức thanh toán. Sau khi xác nhận, đơn đủ điều kiện được kiểm đủ phụ kiện và đóng gói để bàn giao cho đơn vị vận chuyển.',
        'Confirm variant, quantity, stock, address, price, shipping fee and payment method. Confirmed eligible orders are checked for completeness and packed for carrier handoff.'
      ]],
      [['Bàn giao và theo dõi', 'Handoff and tracking'], [
        'Mục tiêu kế hoạch là bàn giao trong 24 giờ đối với đơn đã xác nhận, có hàng, đáp ứng giờ chốt và điều kiện an toàn. Đây là thời gian bàn giao dự kiến. Mã vận đơn được cung cấp khi kênh giao nhận thực tế hỗ trợ.',
        'The planning target is handoff within 24 hours for confirmed, in-stock orders that meet cutoff and safety conditions. This target covers dispatch. Tracking is provided when supported by the actual carrier.'
      ]],
      [['Chậm giao và thời tiết bất lợi', 'Delays and adverse weather'], [
        'Thời gian nhận hàng phụ thuộc tuyến giao. Khi có chậm trễ, khách được thông báo phương án chờ, đổi hoặc hủy phù hợp. Có thể tạm dừng tuyến nguy hiểm. ARK không bảo đảm giao được trước lũ và không yêu cầu đến điểm nhận thiếu an toàn.',
        'Arrival depends on the route. If delayed, customers should be offered appropriate waiting, replacement or cancellation options. Unsafe routes may be suspended. Arrival before flooding is not guaranteed, and customers should not travel to unsafe pickup points.'
      ]]
    ],
    faq: [['Bàn giao 24 giờ có nghĩa là nhận hàng trong ngày không?', 'Does a 24-hour handoff mean same-day delivery?'], [
      'Mốc 24 giờ là mục tiêu bàn giao đơn đủ điều kiện cho bên vận chuyển. Thời điểm nhận hàng phụ thuộc tuyến và điều kiện giao thực tế.',
      'The target is to hand eligible orders to the carrier within 24 hours. Arrival depends on the route and actual delivery conditions.'
    ]],
    action: '/support#order-lookup'
  },
  {
    id: 'payment', topic: 'orders', icon: 'wallet', source: 'P15, P16',
    title: ['Thanh toán và hóa đơn', 'Payment & Billing'],
    summary: [
      'Kiểm tra giá, thuế áp dụng, phí giao, chiết khấu và tổng trước khi xác nhận. Website hiện chỉ có COD mô phỏng.',
      'Review prices, applicable tax, delivery fees, discounts and the total before confirmation. The website currently offers simulated COD.'
    ],
    sections: [
      [['Phương thức dự kiến', 'Proposed payment methods'], [
        'Phương thức dự kiến gồm tiền mặt tại điểm bán, COD, chuyển khoản doanh nghiệp hoặc thanh toán qua nền tảng khi được xác minh. Bản demo không thu tiền, không phát hành hóa đơn và không cung cấp mã QR hay thông tin chuyển khoản.',
        'Proposed methods include cash at point of sale, COD, business bank transfer or platform payments once verified. The demo collects no money, issues no invoices and provides no QR codes or bank details.'
      ]],
      [['Tổng tiền và hủy đơn', 'Totals and cancellations'], [
        'Đơn thực tế cần hiển thị giá, thuế áp dụng nếu có, phí giao, giảm giá và tổng phải trả trước khi xác nhận. Có thể yêu cầu hủy trước khi bàn giao. Việc hoàn khoản đã thanh toán áp dụng theo chính sách đổi trả và quyền của khách hàng.',
        'Real orders should show product price, applicable taxes, shipping, discounts and the total before confirmation. Cancellation may be requested before handoff. Refunds follow the returns policy and applicable customer rights.'
      ]],
      [['Nhận hóa đơn và bảo mật', 'Invoices and payment security'], [
        'Hóa đơn và xác nhận đơn là hai loại chứng từ khác nhau. Khi mua thật, dùng mã đơn và kênh bán được ARK xác minh để nhận, tra cứu hoặc yêu cầu điều chỉnh hóa đơn. ARK không yêu cầu OTP, mật khẩu hoặc mã bảo mật thẻ.',
        'An invoice and an order confirmation are separate documents. For a real purchase, use the order number and a verified ARK sales channel to obtain, look up or correct an invoice. ARK never asks for an OTP, password or card security code.'
      ]]
    ],
    faq: [['Bản demo có trừ tiền không?', 'Will the demo charge me?'], [
      'COD trên website chỉ minh họa bước xem lại và xác nhận đơn. Không có khoản thu hay giao dịch thật.',
      'Demo COD illustrates the review and confirmation steps. It does not collect money or create a real transaction.'
    ]]
  },
  {
    id: 'privacy', topic: 'rights', icon: 'lock', source: 'P20',
    title: ['Chính sách bảo mật dữ liệu', 'Privacy Policy'],
    summary: [
      'Tìm hiểu dữ liệu trong bản demo, mục đích xử lý dự kiến và cách thực hiện quyền riêng tư khi ARK hoạt động.',
      'Learn what the demo stores, how ARK proposes to use customer information and how privacy rights would be exercised.'
    ],
    sections: [
      [['Dữ liệu trên bản demo', 'Data in the demo'], [
        'Giỏ hàng, đơn và tài khoản mẫu dùng bộ nhớ phiên của trình duyệt. Ngôn ngữ được nhớ trên trình duyệt. Bản demo không tích hợp công cụ phân tích hoặc cookie quảng cáo. Biểu mẫu hỗ trợ và hợp tác chỉ xem trước, dữ liệu nhập và ảnh chọn không được gửi.',
        'Sample carts, orders and accounts use browser session storage. The language preference is saved in the browser. The demo has no analytics integration or advertising cookies. Support and partnership forms only preview entries and do not transmit fields or selected images.'
      ]],
      [['Thông tin và căn cứ xử lý dự kiến', 'Proposed information and processing grounds'], [
        'Thông tin liên hệ, giao nhận, đơn, dòng xe hoặc kích cỡ, chứng từ cần thiết và hồ sơ hỗ trợ được dùng để thực hiện giao dịch, hỗ trợ, bảo hành và đáp ứng nghĩa vụ áp dụng. Việc xử lý dựa trên nhu cầu thực hiện giao dịch, nghĩa vụ pháp lý hoặc sự đồng ý khi phù hợp. Nhận quảng cáo cần lựa chọn riêng, tự nguyện và có thể rút lại.',
        'Contact, shipping, order, vehicle fit, necessary records and support data would be used for transactions, support, warranty and applicable obligations. Processing would rely on transaction needs, legal obligations or consent where appropriate. Marketing requires a separate voluntary choice that can be withdrawn.'
      ]],
      [['Bên nhận, thời gian lưu và bảo mật', 'Recipients, retention and safeguards'], [
        'Chỉ chia sẻ phần cần thiết với đơn vị giao nhận, thanh toán, nền tảng, kế toán hoặc bên xử lý phù hợp. Chứng từ theo nghĩa vụ lưu trữ. Hồ sơ bảo hành theo nhu cầu truy xuất và giải quyết khiếu nại. Dữ liệu marketing tới khi hết mục đích hoặc rút đồng ý. Biện pháp dự kiến gồm cấp quyền tối thiểu, xác thực và kiểm soát chia sẻ.',
        'Only necessary information would be shared with relevant carriers, payment providers, platforms, accountants or processors. Records follow applicable retention obligations, warranty files follow traceability and dispute needs, and marketing data is retained until its purpose ends or consent is withdrawn. Planned safeguards include least-privilege access, authentication and sharing controls.'
      ]],
      [['Quyền và đầu mối riêng tư', 'Privacy rights and contact'], [
        'Khách có thể yêu cầu truy cập, chỉnh sửa, xóa, hạn chế xử lý hoặc rút đồng ý theo quyền áp dụng. Khi ARK mở kênh chính thức, đầu mối riêng tư sẽ được công bố tại Trung tâm hỗ trợ. Bạn có thể dùng cài đặt trình duyệt để xóa dữ liệu demo của website.',
        'Customers may request access, correction, deletion, restriction or withdrawal of consent as applicable. ARK will list an official privacy contact in the Support Center when available. You can clear this site’s demo data in your browser settings.'
      ]]
    ],
    faq: [['Có tự động đăng ký nhận quảng cáo không?', 'Am I automatically subscribed to marketing?'], [
      'Bản demo không có đăng ký marketing. Nếu triển khai, lựa chọn nhận quảng cáo sẽ tách riêng và ở trạng thái chưa chọn mặc định.',
      'There is no marketing signup in the demo. A future marketing choice would be separate and unchecked by default.'
    ]],
    action: '/support?request=privacy#request'
  },
  {
    id: 'terms', topic: 'rights', icon: 'document', source: 'P13–P18, P20',
    title: ['Điều khoản và điều kiện', 'Terms & Conditions'],
    summary: [
      'Thông tin về phạm vi sử dụng website, đặt hàng, quyền lợi khách hàng, sở hữu trí tuệ và khiếu nại.',
      'Read about website use, order review, consumer rights, intellectual property and complaints.'
    ],
    sections: [
      [['Phạm vi website và đặt hàng', 'Website scope and orders'], [
        'Website là bản demo của đồ án Business Plan ARK. Khách có thể chọn phiên bản, sửa số lượng và xem tổng trước khi xác nhận đơn mẫu. Với giao dịch thật, khách cung cấp thông tin cần thiết chính xác và ARK xác nhận giá, tồn kho, chi phí và điều kiện áp dụng trước khi xử lý.',
        'This website is a demo for the ARK Business Plan. Visitors can choose a variant, edit quantities and review the total before creating a sample order. For a real transaction, customers supply accurate necessary information and ARK confirms stock, prices, fees and applicable terms before processing.'
      ]],
      [['Quyền và nghĩa vụ khi mua hàng', 'Purchase rights and responsibilities'], [
        'Điều kiện thanh toán, giao nhận, bảo hành và đổi trả áp dụng theo thông tin đã công bố và kênh bán thực tế. Khách có quyền nhận thông tin, sử dụng chứng từ hợp lệ để yêu cầu hỗ trợ và khiếu nại. Các điều khoản dự thảo không hạn chế quyền lợi bắt buộc của người tiêu dùng.',
        'Payment, delivery, warranty and returns follow the published terms and actual sales channel. Customers have the right to information, support using valid proof of purchase, and to raise complaints. These draft terms do not restrict mandatory consumer rights.'
      ]],
      [['Sử dụng nội dung và khiếu nại', 'Content use and complaints'], [
        'Tôn trọng quyền sở hữu trí tuệ đối với logo, hình ảnh và nội dung của bên có quyền. Khi phản ánh, cung cấp mã đơn hoặc chứng từ hợp lệ, mô tả vấn đề và phương án mong muốn. Khách có thể bổ sung bằng chứng và sử dụng các phương thức giải quyết theo quyền của mình.',
        'Respect the rights holders’ intellectual property in logos, images and content. For a complaint, share the order number or valid proof, a description and the requested resolution. Customers may provide additional evidence and use any dispute channels available to them.'
      ]]
    ],
    faq: [['Đơn hàng mẫu có tạo đơn thật không?', 'Does a sample order create a real order?'], [
      'Đơn mẫu chỉ tồn tại trong phiên trình duyệt và không phát sinh giao nhận, thanh toán hay hóa đơn.',
      'Sample orders exist only in the browser session and do not trigger shipping, payment or invoicing.'
    ]]
  },
  {
    id: 'safety', topic: 'safety', icon: 'alert', source: 'P08, P12, P13',
    title: ['Hướng dẫn và an toàn sản phẩm', 'Product Guidance & Safety'],
    summary: [
      'Xem điều kiện sử dụng riêng cho FLOODGUARD và DAILY KIT trước khi lựa chọn hoặc sử dụng.',
      'Review the separate safety guidance for FLOODGUARD and DAILY KIT before selecting or using a product.'
    ],
    sections: [
      [['ARK FLOODGUARD', 'ARK FLOODGUARD'], safetyNotices.floodguard],
      [['Các trường hợp cần dừng thao tác', 'When to stop'], [
        'Chỉ chuẩn bị trước khi nước dâng và khi an toàn. Không nổ máy, vận hành hoặc sạc xe trong bao. Không dùng để chở người, cứu hộ hoặc đi qua nước ngập. Không lắp, thu hồi hoặc quay lại vùng ngập để cứu xe, lấy sản phẩm hoặc chụp chứng cứ. Không tự chạm xe điện đã ngập.',
        'Prepare only before water rises and when it is safe. Do not start, operate or charge a vehicle inside the enclosure. Do not carry people, attempt rescue or cross floodwater with it. Do not deploy, recover or return to floodwater to retrieve a vehicle, product or evidence. Do not touch a flooded electric vehicle.'
      ]],
      [['ARK DAILY KIT', 'ARK DAILY KIT'], safetyNotices['daily-kit']],
      [['Chọn phiên bản và bảo quản', 'Choosing a variant and storing it'], [
        'Đối chiếu phiên bản DAILY KIT với mẫu xe. Tháo phụ kiện trước khi vận hành hoặc sạc nếu hướng dẫn yêu cầu. Chỉ vệ sinh, làm khô và cất giữ theo hướng dẫn đã xác nhận cho phiên bản. Dừng sử dụng nếu hư hỏng hoặc phụ kiện cản trở bộ phận của xe.',
        'Check the DAILY KIT variant against the vehicle model. Remove an accessory before operating or charging if directed. Clean, dry and store it according to confirmed instructions for that variant. Stop using damaged accessories or those that obstruct a vehicle component.'
      ]],
      [['Thông số và hình ảnh minh họa', 'Specifications and concept visuals'], [
        'Chỉ công bố giới hạn kỹ thuật đã kiểm chứng. Ảnh concept và mô hình 3D minh họa thiết kế. Mức bảo vệ thay đổi theo điều kiện đã thử và không có cam kết chống ngập tuyệt đối.',
        'Only verified technical limits will be published. Concept images and 3D models illustrate the design. Protection depends on tested conditions, and absolute flood protection is not promised.'
      ]]
    ],
    faq: [['Có thể sạc xe khi xe nằm trong bao FLOODGUARD không?', 'Can I charge a vehicle inside FLOODGUARD?'], [
      'Hãy để xe tắt máy và ngừng sạc khi nằm trong bao bảo vệ.',
      'Keep the vehicle switched off and do not charge it inside the enclosure.'
    ]],
    action: '/support#guides'
  },
  {
    id: 'incidents', topic: 'safety', icon: 'flag', source: 'P12',
    title: ['Báo cáo sự cố và thu hồi', 'Product Incident & Recall'],
    summary: [
      'Dừng sử dụng khi nghi có nguy cơ. Xem hướng dẫn báo lỗi, kiểm tra thông báo và hoàn trả an toàn.',
      'Stop use if you suspect a hazard. Find guidance for reporting issues, checking notices and returning products safely.'
    ],
    sections: [
      [['Ưu tiên an toàn', 'Put safety first'], [
        'Dừng thao tác và giữ khoảng cách an toàn. Khi có nguy hiểm tức thời, liên hệ lực lượng khẩn cấp phù hợp. Không quay lại vùng ngập để lấy sản phẩm, thu thập ảnh hoặc thử lại. Không tự chạm phương tiện điện đã bị ngập.',
        'Stop and keep a safe distance. Contact appropriate emergency services if there is immediate danger. Do not return to flooded areas to retrieve a product, take photos or retest it. Do not touch a flooded electric vehicle.'
      ]],
      [['Báo lỗi hoặc nguy cơ', 'Report a defect or hazard'], [
        'Nếu an toàn, ghi lại phiên bản, mã lô hoặc mã đơn và mô tả tình trạng. Với sự cố nghiêm trọng, ưu tiên báo nguy cơ an toàn và chờ hướng dẫn qua kênh chính thức khi có. Biểu mẫu trên bản demo chỉ minh họa thông tin cần chuẩn bị.',
        'If safe, note the variant, batch or order code and describe what happened. For serious incidents, prioritize reporting the safety risk and wait for guidance through a verified channel when available. The demo form shows what to prepare.'
      ]],
      [['Hoàn trả khi có hướng dẫn xác minh', 'Returns under verified instructions'], [
        'Thông báo xác minh sẽ nêu phiên bản hoặc lô bị ảnh hưởng, nguy cơ, cách dừng sử dụng, đầu mối và phương án trả hàng, khắc phục hoặc hoàn tiền. Chờ hướng dẫn trước khi tự đóng gói, vận chuyển hoặc đem trả sản phẩm có nguy cơ.',
        'A verified notice will identify affected variants or batches, risks, stop-use instructions, contact and options for return, remedy or refund. Wait for instructions before packing, shipping or returning a potentially unsafe product yourself.'
      ]]
    ],
    faq: [['Có cần thử lại hoặc chụp ảnh trong vùng ngập không?', 'Should I retest or take photos in floodwater?'], [
      'Hãy giữ khoảng cách an toàn và mô tả sự cố bằng những gì đã biết. Ảnh chỉ dùng nếu có sẵn hoặc lấy được an toàn.',
      'Stay in a safe area and describe what you already know. Share photos only if already available or safe to obtain.'
    ]],
    action: '/support?request=incident#request'
  },
  {
    id: 'partnership', topic: 'partners', icon: 'people', source: 'P19',
    title: ['Chính sách hợp tác cùng ARK', 'Partnership Policy'],
    summary: [
      'Cơ hội dự kiến cho cửa hàng phụ kiện, đại lý, đơn vị bãi đỗ, trường học và tổ chức phù hợp.',
      'Proposed opportunities for accessory shops, retailers, parking operators, schools and suitable organizations.'
    ],
    sections: [
      [['Đối tượng quan tâm', 'Who may express interest'], [
        'ARK tìm hiểu nhu cầu từ cửa hàng phụ kiện xe máy, đại lý bán lẻ, đơn vị quản lý bãi đỗ, trường học, doanh nghiệp và tổ chức. Có thể quan tâm mua để dùng, phân phối hoặc tìm hiểu phương án phù hợp cho cơ sở.',
        'ARK is exploring interest from motorcycle accessory shops, retailers, parking operators, schools, businesses and other organizations. Possible needs include own use, distribution or assessing products for a facility.'
      ]],
      [['Điều kiện hợp tác', 'Partnership conditions'], [
        'Các bên cần xác minh thông tin tổ chức, điều kiện sử dụng an toàn và năng lực tư vấn hoặc lưu kho. Giá, giao nhận, bảo hành và điều kiện tài chính được thống nhất bằng thỏa thuận được duyệt. Chưa có tỷ lệ chiết khấu, hoa hồng hoặc công nợ công bố.',
        'Parties should verify organizational information, safe-use conditions and advisory or storage capabilities. Pricing, delivery, warranty and financial terms require an approved agreement. No general discounts, commission or credit terms have been announced.'
      ]]
    ],
    faq: [['Gửi thông tin có tạo hợp đồng không?', 'Does expressing interest create an agreement?'], [
      'Biểu mẫu demo giúp chuẩn bị thông tin và nhu cầu. Thỏa thuận cần xác minh và phê duyệt riêng.',
      'The demo form helps prepare information about your needs. Any agreement requires separate verification and approval.'
    ]],
    action: '/partners#partnership-form'
  }
];

export function policyMeta(path, lang = 'vi') {
  const index = lang === 'en' ? 1 : 0;
  if (path === '/policies') return { title: policyTitle[index], description: policyDescription[index] };
  const policy = policies.find(entry => path === '/policies/' + entry.id);
  return policy ? { title: policy.title[index]+' | ARK', description: policy.summary[index] } : null;
}
