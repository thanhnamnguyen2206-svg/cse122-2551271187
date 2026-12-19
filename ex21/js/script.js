(function () {
  const TOPICS = {
    html: {
      heading: "Bài tập HTML cơ bản",
      sub: ["• Đảo chuỗi", "• Phân tích chuỗi", "• Tìm và thay thế"],
      body: "<p>Thiết kế trang web có nội dung như sau:</p><div class='center-sample'><p>Trung Tâm Tin học – ĐH KHTN</p><p>Chào mừng các bạn đến với ngôn ngữ HTML</p></div>"
    },
    js: {
      heading: "Bài tập Ngôn ngữ JavaScript",
      sub: ["• Biến & Hàm", "• Câu lệnh điều kiện", "• Vòng lặp & Mảng"],
      body: "<p>Thực hành xử lý sự kiện DOM, tính toán và kiểm tra dữ liệu bằng JavaScript thuần.</p>"
    },
    objects: {
      heading: "Các đối tượng trong JavaScript",
      sub: ["• Đối tượng Date", "• Đối tượng Math", "• Đối tượng String"],
      body: "<p>Ứng dụng đối tượng Date để in lịch, đồng hồ số và xử lý chuỗi trong biểu mẫu.</p>"
    },
    css: {
      heading: "CSS và bố cục hiện đại",
      sub: ["• CSS Flexbox", "• CSS Grid", "• Responsive Design"],
      body: "<p>Xây dựng bố cục 4 vùng chuẩn HTML5/CSS3 thích ứng linh hoạt trên máy tính và điện thoại.</p>"
    }
  };

  const sidebarMenu = document.getElementById("sidebarMenu");
  const mainHeading = document.getElementById("mainHeading");
  const submenuBox = document.getElementById("submenuBox");
  const contentBox = document.getElementById("contentBox");

  sidebarMenu.addEventListener("click", function (event) {
    const link = event.target.closest("a[data-topic]");
    if (!link) return;
    event.preventDefault();

    const data = TOPICS[link.dataset.topic];
    if (!data) return;

    sidebarMenu.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a === link);
    });

    mainHeading.textContent = data.heading;
    submenuBox.innerHTML = data.sub.map(function (s) {
      return "<span>" + s + "</span>";
    }).join("");
    contentBox.innerHTML = data.body;
  });
})();
