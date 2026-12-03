// Each entry contains Vietnamese, English and Korean, in switcher order.
const WeddingLanguage = (() => {
  "use strict";
  const languages = ["vi", "en", "ko"];
  const messages = {
    ceremonyRsvp: ["12/12 · Lễ thành hôn tại Hưng Yên","12 Dec · Wedding ceremony in Hưng Yên","12월 12일 · 흥옌(Hưng Yên) 결혼식"],
    receptionRsvp: ["20/12 · Lễ báo hỷ tại Đà Nẵng","20 Dec · Wedding celebration in Đà Nẵng","12월 20일 · 다낭 결혼 축하연"],
    eventChoice: ["Chọn phản hồi","Select your response","참석 여부를 선택해 주세요"],
    notAttending: ["Không tham dự","Not attending","불참"],
    bothRequired: ["Vui lòng chọn số người hoặc “Không tham dự” cho từng buổi.","For each event, choose a guest count or “Not attending”.","두 행사 각각 참석 인원 또는 ‘불참’을 선택해 주세요."],
    eventsSaved: ["Cảm ơn {name}! Gia đình đã ghi nhận số khách: Hưng Yên (12/12) – {ceremony} người, Đà Nẵng (20/12) – {reception} người.","Thank you, {name}! Your guest counts are saved: Hưng Yên (12 Dec) – {ceremony}, Đà Nẵng (20 Dec) – {reception}.","{name}님, 감사합니다! 흥옌(12월 12일) {ceremony}명, 다낭(12월 20일) {reception}명으로 접수했습니다."],
    ceremonyDate: ["12.12.2026", "12 Dec 2026", "2026년 12월 12일"],
    receptionDate: ["20.12.2026", "20 Dec 2026", "2026년 12월 20일"],
    rsvpShort: ["Phản hồi", "RSVP", "응답"],
    invitation: ["Thiệp mời cưới","Wedding invitation","결혼식에 초대합니다"],
    open: ["Mở thiệp cưới","Open invitation","청첩장 열기"],
    closeInvite: ["Đóng thiệp","Close invitation","청첩장 닫기"],
    days: ["ngày","days","일"],
    hours: ["giờ","hours","시간"],
    minutes: ["phút","minutes","분"],
    seconds: ["giây","seconds","초"],
    groom: ["Chú rể","Groom","신랑"],
    bride: ["Cô dâu","Bride","신부"],
    korea: ["Hàn Quốc","South Korea","대한민국"],
    vietnam: ["Việt Nam","Vietnam","베트남"],
    quote: ["Tình yêu của anh và em là một hành trình kỳ diệu, vượt qua bao thử thách để cùng nhau bước đến ngày trọng đại – đám cưới của chúng mình. Đám cưới này là lời cam kết chân thành, là sự bắt đầu của một chương mới – nơi chúng ta cùng vun đắp tổ ấm, cùng sẻ chia mọi vui buồn và cùng nắm tay nhau đi đến cuối con đường mang tên hạnh phúc.","Together, we’ve found our way through every challenge to this wedding day. Today we promise to make a home together, to share the joys and sorrows, and to keep holding hands through all the years ahead.","함께 웃고 때로는 어려움을 이겨 내며, 드디어 결혼을 약속하는 날을 맞았습니다. 이제 한 가정을 이루어 기쁨도 슬픔도 나누고, 평생 서로의 손을 놓지 않겠습니다."],
    invite: ["Trân trọng kính mời Quý Khách đến chung vui cùng gia đình chúng tôi","Together with our families, we invite you to celebrate our wedding","양가 가족과 함께 소중한 분들을 초대합니다"],
    groomFamily: ["NHÀ TRAI","Groom’s family","신랑 측"],
    brideFamily: ["NHÀ GÁI","Bride’s family","신부 측"],
    groomDad: ["Bố: [Tên Bố Chú Rể]","Father: [Groom’s father’s name]","아버지: [신랑 아버님 성함]"],
    groomMom: ["Mẹ: [Tên Mẹ Chú Rể]","Mother: [Groom’s mother’s name]","어머니: [신랑 어머님 성함]"],
    brideDad: ["Bố: Nhữ Ngọc Ký","Father: Nhữ Ngọc Ký","아버지: Nhữ Ngọc Ký"],
    brideMom: ["Mẹ: Đinh Thị Vui","Mother: Đinh Thị Vui","어머니: Đinh Thị Vui"],
    ceremony: ["LỄ THÀNH HÔN","Wedding ceremony","결혼식"],
    ceremonyTime: ["THỨ BẢY · ĐÓN KHÁCH 10:30 · LÀM LỄ 11:00","Saturday · Guests arrive at 10:30 AM · Ceremony at 11:00 AM","토요일 오전 10시 30분 하객 맞이 · 오전 11시 예식"],
    venue1: ["Nhà văn hóa thôn Tiền Kiều","Tiền Kiều Village Community Hall","Tiền Kiều 마을 회관"],
    address1: ["Xã Bãi Sậy, Huyện Ân Thi, Tỉnh Hưng Yên","Bãi Sậy Commune, Ân Thi District, Hưng Yên Province","Hưng Yên성 Ân Thi현 Bãi Sậy면"],
    map: ["XEM CHỈ ĐƯỜNG","Get directions","오시는 길"],
    reception: ["LỄ BÁO HỶ","Wedding celebration","결혼 축하연"],
    receptionTime: ["ĐÓN KHÁCH 18:00 • KHAI TIỆC 18:30 - CHỦ NHẬT","Sunday · Welcome at 6:00 PM · Dinner at 6:30 PM","일요일 오후 6시 하객 맞이 · 6시 30분 만찬"],
    venue2: ["Khách sạn Vanda – Đà Nẵng (Tầng 19)","Vanda Hotel, Đà Nẵng · 19th floor","다낭 반다 호텔 19층"],
    address2: ["Số 03 Nguyễn Văn Linh, Hải Châu, Đà Nẵng","03 Nguyễn Văn Linh, Hải Châu, Đà Nẵng","다낭 Hải Châu, Nguyễn Văn Linh 03번지"],
    story: ["Chuyện chúng mình","Our love story","우리 이야기"],
    storyText: ["Mỗi câu chuyện tình yêu đều có một hành trình riêng. Sau những ngày tháng cùng nhau trưởng thành, chúng tôi quyết định về chung một nhà và viết tiếp câu chuyện ấy bằng tình yêu, sự tin tưởng và hạnh phúc.","Every love story takes its own path. Over the years we’ve grown together, and now we’ve chosen to share a home and write the next chapter with love and trust.","모든 사랑에는 저마다의 이야기가 있습니다. 함께 성장해 온 저희는 이제 한 가정을 이루어 사랑과 믿음으로 다음 이야기를 써 내려가려 합니다."],
    calendarIntro: ["ĐÁM CƯỚI CỦA CHÚNG MÌNH DIỄN RA VÀO","Our wedding month","저희가 결혼하는 달"],
    album: ["Album ảnh cưới","Wedding album","웨딩 앨범"],
    rsvpLead: ["Hãy xác nhận sự có mặt của Quý Khách để gia đình chúng tôi chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng!","Please let us know whether you can join us so our families can prepare a warm welcome for you.","정성껏 모실 수 있도록 참석 여부를 알려 주시면 감사하겠습니다."],
    rsvp: ["Xác nhận tham dự","RSVP","참석 여부"],
    name: ["Họ và tên","Full name","성함"],
    nameHint: ["Nhập tên của bạn","Enter your name","성함을 입력해 주세요"],
    attending: ["Bạn sẽ tham dự chứ?","Will you be joining us?","참석하시나요?"],
    yes: ["Có, tôi sẽ tham dự","Yes, I’ll be there","네, 참석합니다"],
    no: ["Tôi bận, rất tiếc không thể tham dự","Sorry, I can’t attend","아쉽지만 참석하지 못합니다"],
    count: ["Số lượng người tham dự","Number of guests","참석 인원"],
    chooseCount: ["Chọn số người tham dự","Select the number attending","참석 인원을 선택해 주세요"],
    many: ["Từ 5 người trở lên","5 or more guests","5명 이상"],
    message: ["Lời nhắn gửi cặp đôi (không bắt buộc)","Message for the couple (optional)","두 사람에게 전할 말 (선택)"],
    messageHint: ["Gửi lời chúc phúc đến Ju Won & Trà My...","Write a wish for Ju Won & Trà My…","Ju Won & Trà My에게 축하 메시지를 남겨 주세요"],
    submit: ["Gửi xác nhận","Send RSVP","응답 보내기"],
    thanksText: ["Cảm ơn Quý Khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của Quý Khách chính là món quà ý nghĩa nhất mà gia đình chúng tôi vô cùng trân quý khi được cùng Quý Khách chia sẻ niềm hạnh phúc trong ngày trọng đại này.","Thank you for all the love you’ve shown our families. Having you with us to share the happiness of our wedding day is the greatest gift we could ask for.","저희 두 사람과 가족에게 보내 주신 마음에 감사드립니다. 소중한 날의 기쁨을 함께 나눌 수 있다는 것이 저희에게는 가장 큰 선물입니다."],
    wishHint: ["Gửi lời chúc...","Send a wish…","축하 메시지…"],
    gifts: ["Quà Tặng Mừng Cưới","Wedding gifts","축의금 안내"],
    giftDesc: ["Sự hiện diện của Quý Khách là món quà trân quý nhất. Nếu ở xa không thể tham dự, Quý Khách có thể gửi lời chúc phúc tới gia đình chúng tôi qua thông tin dưới đây.","Your presence is the greatest gift. If distance keeps you from joining us and you would like to send a wedding gift, you’ll find the details below.","함께해 주시는 마음이 가장 큰 선물입니다. 멀리 계셔서 오시기 어려운 분들을 위해 마음 전하실 곳을 안내드립니다."],
    giftGroom: ["MỪNG CƯỚI CHÚ RỂ","Gift for the groom","신랑에게 마음 전하기"],
    giftBride: ["MỪNG CƯỚI CÔ DÂU","Gift for the bride","신부에게 마음 전하기"],
    bankGroom: ["Ngân hàng • [Số tài khoản Chú Rể]","Bank · [Groom’s account number]","은행 · [신랑 계좌번호]"],
    bankBride: ["Ngân hàng • [Số tài khoản Cô Dâu]","Bank · [Bride’s account number]","은행 · [신부 계좌번호]"],
    copy: ["Sao chép STK","Copy account number","계좌번호 복사"],
    copied: ["Đã sao chép","Copied","복사했어요"],
    copyFailed: ["Chưa sao chép được","Couldn’t copy","복사하지 못했어요"],
    qr: ["Mã QR","QR code","QR 코드"],
    language: ["Ngôn ngữ","Language","언어"],
    music: ["Bật hoặc tắt nhạc nền","Toggle background music","배경 음악 켜기 또는 끄기"],
    hero: ["Mở đầu thiệp cưới","Wedding invitation","청첩장"],
    countdownLabel: ["Đếm ngược ngày cưới","Wedding countdown","결혼식까지 남은 시간"],
    couple: ["Giới thiệu Chú rể và Cô dâu","Meet the couple","신랑 신부 소개"],
    seal: ["Con dấu sáp vàng đồng","Gold wax seal","금빛 봉인"],
    portrait: ["Ảnh cưới Ju Won và Trà My","Wedding portrait of Ju Won and Trà My","Ju Won과 Trà My의 웨딩 사진"],
    groomPhoto: ["Chú rể Ju Won","Ju Won, the groom","신랑 Ju Won"],
    bridePhoto: ["Cô dâu Trà My","Trà My, the bride","신부 Trà My"],
    families: ["Lời mời và thông tin hai bên gia đình","An invitation from our families","양가 가족의 초대"],
    bannerAlt: ["Ju Won và Trà My – Just Married","Ju Won and Trà My on their wedding day","결혼을 기념하는 Ju Won과 Trà My"],
    events: ["Thông tin lễ cưới và địa điểm","Wedding events and venues","예식 일정과 장소"],
    storyPhoto: ["Khoảnh khắc tình yêu Ju Won và Trà My","A moment shared by Ju Won and Trà My","Ju Won과 Trà My가 함께한 순간"],
    calendar: ["Lịch ngày cưới tháng 12","December wedding calendar","12월 예식 일정"],
    calendarGrid: ["Lịch tháng 12 năm 2026","December 2026 calendar","2026년 12월 달력"],
    date12: ["Ngày 12 tháng 12 – Lễ Thành Hôn","December 12 · Wedding ceremony","12월 12일 · 결혼식"],
    date20: ["Ngày 20 tháng 12 – Lễ báo hỷ","December 20 · Wedding celebration","12월 20일 · 결혼 축하연"],
    footerPhoto: ["Ju Won và Trà My – Lời cảm ơn","With thanks from Ju Won and Trà My","감사의 마음을 전하는 Ju Won과 Trà My"],
    toolbar: ["Thu gọn hoặc mở rộng thanh công cụ","Expand or collapse the toolbar","도구 모음 펼치기 또는 접기"],
    quickWish: ["Gửi lời chúc nhanh","Send a short wish","짧은 축하 메시지 보내기"],
    burst: ["Bắn tim chúc phúc","Send celebratory hearts","축하 하트 보내기"],
    giftOpen: ["Mở hộp quà mừng cưới","Open wedding gift details","축의금 안내 열기"],
    like: ["Thích thiệp cưới","Like this invitation","청첩장에 좋아요 누르기"],
    viewPhoto: ["Xem ảnh cưới kích thước lớn","View wedding photo","웨딩 사진 크게 보기"],
    close: ["Đóng","Close","닫기"],
    prev: ["Ảnh trước","Previous photo","이전 사진"],
    next: ["Ảnh tiếp theo","Next photo","다음 사진"],
    groomQr: ["Khung đặt mã QR Nhà Trai","Groom’s QR code","신랑 측 QR 코드"],
    brideQr: ["Khung đặt mã QR Nhà Gái","Bride’s QR code","신부 측 QR 코드"],
    nameRequired: ["Quý Khách vui lòng nhập họ và tên.","Please enter your full name.","성함을 입력해 주세요."],
    countRequired: ["Quý Khách vui lòng chọn số người tham dự.","Please select the number of guests.","참석 인원을 선택해 주세요."],
    sending: ["Đang gửi…","Sending…","전송 중…"],
    pending: ["Đang gửi xác nhận của Quý Khách…","Sending your RSVP…","응답을 보내고 있습니다…"],
    accepted: ["Cảm ơn {name}! Gia đình đã ghi nhận số người tham dự: {count}.","Thank you, {name}! We’ve saved your RSVP. Guests attending: {count}.","{name}님, 감사합니다! 참석 인원 {count}명으로 접수했습니다."],
    acceptedMany: ["Cảm ơn {name}! Gia đình đã ghi nhận nhóm từ 5 người trở lên sẽ tham dự.","Thank you, {name}! We’ve saved your RSVP for 5 or more guests.","{name}님, 감사합니다! 참석 인원 5명 이상으로 접수했습니다."],
    declined: ["Cảm ơn {name} đã phản hồi. Rất tiếc khi chưa thể đón tiếp Quý Khách trong dịp này.","Thank you for letting us know, {name}. We’ll miss you on our wedding day.","{name}님, 알려 주셔서 감사합니다. 이번에 뵙지 못해 아쉽습니다."],
    unconfigured: ["Hiện chưa thể gửi xác nhận. Vui lòng liên hệ cô dâu hoặc chú rể.","RSVPs are currently unavailable. Please contact the couple.","현재 참석 여부를 보낼 수 없습니다. 신랑 또는 신부에게 연락해 주세요."],
    failed: ["Chưa xác nhận được việc lưu phản hồi. Thông tin vẫn được giữ lại; Quý Khách vui lòng thử gửi lại.","We couldn’t confirm that your RSVP was saved. Your details are still here. Please try again.","응답이 저장되었는지 확인하지 못했습니다. 입력하신 내용은 그대로 있으니 다시 보내 주세요."],
    wish: ["Lời chúc: {text}","Wedding wish: {text}","축하 메시지: {text}"],
    sample1: ["Hà: Chúc hai bạn trăm năm hạnh phúc!","Hà: Wishing you both a lifetime of happiness!","Hà: 두 분 오래오래 행복하세요!"],
    sample2: ["Huy: Chúc mừng đám cưới Ju Won & Trà My ❤️","Huy: Happy wedding day, Ju Won & Trà My ❤️","Huy: Ju Won & Trà My, 결혼을 축하해요 ❤️"],
    pageTitle: ["Thiệp cưới Ju Won & Trà My","Ju Won & Trà My’s wedding invitation","Ju Won & Trà My의 청첩장"],
    albumPhoto1: ["Ảnh cưới album 1","Wedding photo 1","웨딩 사진 1"],
    guest1: ["1 người","1 guest","1명"],
    storyPhoto1: ["Khoảnh khắc bên nhau 1","A moment together 1","함께한 순간 1"],
    albumPhoto2: ["Ảnh cưới album 2","Wedding photo 2","웨딩 사진 2"],
    guest2: ["2 người","2 guests","2명"],
    storyPhoto2: ["Khoảnh khắc bên nhau 2","A moment together 2","함께한 순간 2"],
    albumPhoto3: ["Ảnh cưới album 3","Wedding photo 3","웨딩 사진 3"],
    guest3: ["3 người","3 guests","3명"],
    storyPhoto3: ["Khoảnh khắc bên nhau 3","A moment together 3","함께한 순간 3"],
    albumPhoto4: ["Ảnh cưới album 4","Wedding photo 4","웨딩 사진 4"],
    guest4: ["4 người","4 guests","4명"],
    albumPhoto5: ["Ảnh cưới album 5","Wedding photo 5","웨딩 사진 5"],
    albumPhoto6: ["Ảnh cưới album 6","Wedding photo 6","웨딩 사진 6"]
  };
  const params = new WeakMap();
  let language = "vi";
  function text(key, values = {}) {
    return messages[key][languages.indexOf(language)].replace(/\{(\w+)\}/g, (_, name) => String(values[name]));
  }
  function write(element, key, values = {}) {
    element.dataset.i18n = key;
    params.set(element, values);
    element.textContent = text(key, values);
  }
  function apply(next) {
    if (!languages.includes(next)) return;
    language = next;
    document.documentElement.lang = next;
    document.title = text("pageTitle");
    document.querySelector('meta[name="description"]').content = text("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = text(el.dataset.i18n, params.get(el));
    });
    for (const attr of ["aria-label", "alt", "title", "placeholder", "data-caption"]) {
      document.querySelectorAll("[data-i18n-" + attr + "]").forEach(el => {
        el.setAttribute(attr, text(el.getAttribute("data-i18n-" + attr)));
      });
    }
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === next));
    });
    document.dispatchEvent(new Event("weddinglanguagechange"));
  }
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      apply(button.dataset.lang);
      try { localStorage.setItem("wedding-language", language); } catch {}
    });
  });
  let saved;
  try { saved = localStorage.getItem("wedding-language"); } catch {}
  apply(languages.includes(saved) ? saved : "vi");
  return { text, write };
})();
