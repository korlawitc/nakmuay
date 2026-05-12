async function loadComponent(id, file) {
  const element = document.getElementById(id);
  if (!element) return;

  const response = await fetch(file);
  const html = await response.text();
  element.innerHTML = html;

  element.querySelectorAll('style').forEach(oldStyle => {
    const newStyle = document.createElement('style');
    newStyle.textContent = oldStyle.textContent;
    document.head.appendChild(newStyle);
    oldStyle.remove();
  });

  element.querySelectorAll('script').forEach(oldScript => {
    const newScript = document.createElement('script');
    newScript.textContent = oldScript.textContent;
    document.body.appendChild(newScript);
    oldScript.remove();
  });
}

async function initPage() {
  // โหลด navbar และ footer ทุกหน้า
  await loadComponent("navbar", "/components/navbar.html");
  await loadComponent("footer", "/components/footer.html");

  // โหลด component เฉพาะหน้า Home เท่านั้น
  const currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "Home.html" || currentPage === "index.html" || currentPage === "") {
    await loadComponent("hero",     "/components/hero.html");
    await loadComponent("heritage", "/components/heritage.html");
  }

  // Set active nav link
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    link.classList.remove("active");
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) link.classList.add("active");
  });

  initLang();
}

initPage();