
// nút Login và Register
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');

// Khi bấm Login
loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  loginBtn.classList.add('active');
  registerBtn.classList.remove('active');
  showModal('login');
});

// Khi bấm Register
registerBtn.addEventListener('click', (e) => {
  e.preventDefault();
  registerBtn.classList.add('active');
  loginBtn.classList.remove('active');
  showModal('register');
});
// hàm hiển thị Login và Register
function showModal(type) {
  const modal = document.createElement('div');
  modal.className = 'modal fade';
  modal.id = 'authModal';
  modal.tabIndex = -1;

  modal.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">${type === 'login' ? 'Login' : 'Register'}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form id="${type}Form">
            ${type === 'register' ? `
              <div class="mb-3">
                <label for="fullName" class="form-label">Full Name</label>
                <input type="text" class="form-control" id="fullName" required>
              </div>
            ` : ''}
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" required pattern="^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$" >
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input type="password" class="form-control" id="password" required minlength="6">
            </div>
            ${type === 'register' ? `
              <div class="mb-3">
                <label for="confirmPassword" class="form-label">Confirm Password</label>
                <input type="password" class="form-control" id="confirmPassword" required minlength="6">
              </div>
            ` : ''}
            <button type="submit" class="btn btn-primary w-100">${type === 'login' ? 'Login' : 'Register'}</button>
          </form>
          <div class="text-center mt-3">
            <p class="mb-0">
              ${type === 'login' ? 'Don\'t have account?' : 'Already have account?'}
              <a href="#" class="text-primary" onclick="switchAuthModal('${type === 'login' ? 'register' : 'login'}')">
                ${type === 'login' ? 'Register' : 'Login'}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  const modalInstance = new bootstrap.Modal(modal);
  modalInstance.show();

  // Xử lý form submit
  const form = document.getElementById(type + 'Form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleAuthSubmit(type, form);
  });
}

function switchAuthModal(newType) {
  const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  modal.hide();
  setTimeout(() => showModal(newType), 300);
}

function handleAuthSubmit(type, form) {
  if (type === 'register') {
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Password Mismatch!',
        text: 'Please make sure both passwords are the same.',
      });
      return;
    }
  }

  Swal.fire({
    icon: 'success',
    title: type === 'login' ? 'Login Successful!' : 'Registration Successful!',
    text: type === 'login'
      ? 'Welcome back!'
      : 'Your account has been created successfully!',
    timer: 3000,
    showConfirmButton: false,
  });

  const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  modal.hide();
  setTimeout(() => {
    document.getElementById('authModal').remove();
  }, 300);
}


// tìm kiếm Lấy tất cả các liên kết danh mục
const categoryLinks = document.querySelectorAll('.nav-link');
// Lấy tất cả thẻ sản phẩm
const allProducts = document.querySelectorAll('.product-card');
// tìm kiếm sản phẩm
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Gắn sự kiện click cho từng danh mục
categoryLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // Bỏ class "active" khỏi các link khác
    categoryLinks.forEach(l => l.classList.remove('active', 'disabled'));

    // Thêm class "active" vào link đang chọn
    link.classList.add('active');

    // Lấy tên danh mục (chuyển về chữ thường)
    const category = link.textContent.trim().toLowerCase();

    // Lọc sản phẩm
    allProducts.forEach(product => {
      const title = product.querySelector('.card-title').textContent.toLowerCase();
      const productCategories = getProductCategories(title);

      // Hiển thị sản phẩm nếu cùng loại hoặc nếu là "All"
      if (category === 'all' || productCategories.includes(category)) {
        product.parentElement.style.display = "block";
      } else {
        product.parentElement.style.display = "none";
      }
    });
  });
});

// Hàm xác định loại sản phẩm dựa theo tên
function getProductCategories(title) {
  const categories = {
    'sofa': ['sofa', 'sofa light', 'sofa dark'],
    'chair': ['chair', 'light chair'],
    'table': ['tea table', 'bedside table', 'table lamp'],
    'stool': ['stool'],
    'bed': ['bed'],
    'closet': ['closet'],
    'cabinet': ['cabinet']
  };

  const matches = Object.keys(categories).filter(cat =>
    categories[cat].some(item => title.includes(item.toLowerCase()))
  );

  return matches.length ? matches : ['all'];
}

// Hàm tìm kiếm sản phẩm theo tên
searchBtn.onclick = function() {
  const keyword = searchInput.value.toLowerCase();

  allProducts.forEach(product => {
    const title = product.querySelector('.card-title').textContent.toLowerCase();

    // Hiển thị nếu có chứa từ khóa
    if (title.includes(keyword)) {
      product.parentElement.style.display = "block";
    } else {
      product.parentElement.style.display = "none";
    }
  });
}

// lướt silder lướt sang phải trước.
const slider = document.querySelector('.slider');
const cards = document.querySelectorAll('.testimonial-card');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let index = 0;

// Lấy chiều rộng thực tế của một card (bao gồm khoảng cách)
const cardWidth = cards[0].offsetWidth + 20; // 20 là khoảng cách giữa các thẻ, có thể chỉnh

// Khi nhấn nút Next
nextBtn.addEventListener('click', () => {
  index = (index + 1) % cards.length; 
  slider.style.transform = `translateX(-${index * cardWidth}px)`;
});

// Khi nhấn nút Prev
prevBtn.addEventListener('click', () => {
  index = (index - 1 + cards.length) % cards.length; 
  slider.style.transform = `translateX(-${index * cardWidth}px)`;
});


// gửi cái email
const newsletterInput = document.querySelector('.newsletter input');
const newsletterBtn = document.querySelector('.newsletter button');
// hàm kiểm tra email nhập có @
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
if (newsletterBtn) {
  newsletterBtn.addEventListener('click', () => {
    const email = newsletterInput.value.trim(); 
    // Kiểm tra email hợp lệ
    if (validateEmail(email)) {
      // Hiện popup đăng ký thành công
      Swal.fire({
        icon: 'success',
        title: 'Subscribed!',
        text: 'Thank you for subscribing to our newsletter.',
        showConfirmButton: false,
        timer: 2000
      });

      // Hiệu ứng đổi nút và khung input
      newsletterBtn.innerHTML = '<i class="fas fa-check text-success"></i> Subscribed!';
      newsletterBtn.style.backgroundColor = '#28a745';
      newsletterInput.style.borderColor = '#28a745';
      
      setTimeout(() => {
        newsletterInput.value = '';
        newsletterBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        newsletterBtn.style.backgroundColor = '';
        newsletterInput.style.borderColor = '';
      }, 2000);
    } else {
      // Hiện popup báo lỗi email sai
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email!',
        text: 'Please enter a valid email address.',
        confirmButtonColor: '#E91E63'
      });
    }
  });
  
  newsletterInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      newsletterBtn.click();
    }
  });
}


