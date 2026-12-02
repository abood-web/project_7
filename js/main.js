$(document).ready(function() {
  const slider = $('#drag-slider');
  let isDown = false;
  let startX;
  let scrollLeft;

  // لما تضغط كليك بالماوس جوه السلايدر
  slider.on('mousedown', function(e) {
    isDown = true;
    startX = e.pageX - slider.offset().left;
    scrollLeft = slider.scrollLeft();
  });

  // لما الماوس يخرج بره منطقة السلايدر
  slider.on('mouseleave', function() {
    isDown = false;
  });

  // لما تسيب الكليك
  slider.on('mouseup', function() {
    isDown = false;
  });

  // أثناء حركة الماوس وأنت ضاغط
  slider.on('mousemove', function(e) {
    if (!isDown) return; // لو مش ضاغط، متعملش حاجة
    e.preventDefault();
    const x = e.pageX - slider.offset().left;
    const walk = (x - startX) * 2; // رقم 2 بيحدد سرعة السحب (ممكن تزوده لو عايز السحب أسرع)
    slider.scrollLeft(scrollLeft - walk);
  });
});


// =============================================================================
// إضافات وإصلاحات
// =============================================================================

// ===== رسالة بدل ما الفورم يعمل reload، وللينكات اللي ملهاش صفحة =====
const toast = document.createElement('p');
toast.className = 'demo_toast';
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
document.body.appendChild(toast);
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('This is a showcase site, so nothing was sent.');
    form.reset();
  });
});

// ===== قايمة Resources: ضغطة بتفتحها وضغطة بره بتقفلها (للموبايل) =====
const resourcesItem = document.querySelector('#lis_nav > li:nth-child(2)');

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href="#"]');
  const inResources = resourcesItem && resourcesItem.contains(e.target);

  if (resourcesItem && !inResources) resourcesItem.classList.remove('dd_open');

  if (!link) return;
  e.preventDefault();

  if (inResources && link.parentElement === resourcesItem) {
    resourcesItem.classList.toggle('dd_open');
    return;
  }
  if (inResources) resourcesItem.classList.remove('dd_open');
  showToast('This is a showcase site, so that page does not exist.');
});
