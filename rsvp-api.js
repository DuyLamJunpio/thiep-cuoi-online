(function () {
  "use strict";

  window.WeddingRsvp = {
    async submit(payload) {
      const endpoint = window.WEDDING_RSVP_URL || "";
      if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) {
        const error = new Error("RSVP endpoint is not configured.");
        error.code = "RSVP_UNCONFIGURED";
        throw error;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 30000);
      try {
        // URLSearchParams tránh CORS preflight. Luôn đọc kết quả, không dùng no-cors.
        const response = await fetch(endpoint, {
          method: "POST",
          body: new URLSearchParams(payload),
          credentials: "omit",
          redirect: "follow",
          signal: controller.signal
        });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const result = await response.json();
        if (result.ok !== true || result.submissionId !== payload.submissionId) {
          throw new Error("Phản hồi chưa được xác nhận lưu.");
        }
        return result;
      } catch (error) {
        throw new Error("Chưa xác nhận được việc lưu phản hồi. Thông tin vẫn được giữ lại; Quý Khách vui lòng thử gửi lại.");
      } finally {
        window.clearTimeout(timeout);
      }
    }
  };
})();
