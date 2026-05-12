// 导航栏滚动效果
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 移动端汉堡菜单
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  // 点击菜单项后关闭
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });
}

// 滚动淡入动画
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

fadeElements.forEach((el) => observer.observe(el));

// 联系表单验证
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = contactForm.querySelector("#name");
    const email = contactForm.querySelector("#email");
    const message = contactForm.querySelector("#message");

    // 清除之前的错误
    contactForm.querySelectorAll(".error-msg").forEach((el) => (el.style.display = "none"));
    contactForm.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));

    // 验证姓名
    if (!name.value.trim()) {
      showError(name, "请输入您的姓名");
      valid = false;
    }

    // 验证邮箱
    if (!email.value.trim()) {
      showError(email, "请输入您的邮箱");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "请输入有效的邮箱地址");
      valid = false;
    }

    // 验证留言
    if (!message.value.trim()) {
      showError(message, "请输入您的留言");
      valid = false;
    }

    if (valid) {
      const btn = contactForm.querySelector("button");
      const originalText = btn.textContent;
      btn.textContent = "发送中...";
      btn.disabled = true;

      // 模拟提交
      setTimeout(() => {
        btn.textContent = "发送成功！";
        btn.style.background = "#2ecc71";
        contactForm.reset();

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = "";
          btn.disabled = false;
        }, 2000);
      }, 800);
    }
  });
}

function showError(input, msg) {
  input.classList.add("error");
  const errorMsg = input.parentElement.querySelector(".error-msg");
  if (errorMsg) {
    errorMsg.textContent = msg;
    errorMsg.style.display = "block";
  }
}
