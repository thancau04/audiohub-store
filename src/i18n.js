const SUPPORTED_LANGS = ['en', 'vi'];
const DEFAULT_LANG = process.env.DEFAULT_LANG === 'vi' ? 'vi' : 'en';
const LANG_COOKIE = 'audiohub_lang';

const CATEGORY_EN = {
  'Tai nghe chụp tai': 'Over-Ear Headphones',
  'Tai nghe in-ear': 'In-Ear Monitors (IEM)',
  'Tai nghe true wireless': 'True Wireless Earbuds',
  'Loa Bluetooth': 'Bluetooth Speakers',
  'Loa để bàn': 'Desktop Speakers',
  Micro: 'Microphones',
  'DAC / Amp': 'DAC / Amp',
  'Phụ kiện': 'Accessories',
};

const CONNECTION_EN = {
  'Có dây': 'Wired',
  Bluetooth: 'Bluetooth',
  'Có dây + Bluetooth': 'Wired + Bluetooth',
  'Không dây 2.4GHz': '2.4GHz Wireless',
};

const PRODUCT_NAME_EN = {
  'MDP-CABLE-44': 'Moondrop 4.4mm Upgrade Cable',
  'Dây nâng cấp 4.4mm Moondrop': 'Moondrop 4.4mm Upgrade Cable',
};

const PRODUCT_DESC_EN = {
  'SNY-WH1000XM5': 'Active noise-cancelling headphones with long battery life and clear call quality.',
  'SEN-HD600': 'Open-back reference headphones for studio monitoring and audiophile listening.',
  'ATH-M50X': 'Popular studio monitor headphones, foldable design, includes 3 detachable cables.',
  'HPX-CLOUD2': 'Gaming headset with virtual 7.1 surround sound and detachable microphone.',
  'BOS-QC45': 'Comfortable all-day ANC headphones with Quiet and Aware modes.',
  'MDP-ARIA2': 'Dynamic-driver IEM tuned close to the Harman target with detachable cable.',
  'SHR-SE215': 'Sound-isolating stage monitor IEM popular for live performance.',
  'SNY-WF1000XM5': 'Compact active noise-cancelling true wireless earbuds with wireless charging case.',
  'JBL-TUNE230NC': 'Accessible ANC true wireless earbuds with up to 40 hours total battery.',
  'JBL-FLIP6': 'Portable IP67 waterproof and dustproof speaker with punchy bass.',
  'JBL-CHARGE5': 'High-capacity Bluetooth speaker that doubles as a power bank.',
  'EDF-R1280DB': '2.0 bookshelf speakers with Bluetooth, optical, and coaxial inputs.',
  'EDF-MR4': 'Near-field studio monitor speakers for home music production.',
  'SHR-MV7': 'Dynamic USB and XLR microphone built for podcasting and livestreaming.',
  'HPX-QUADCAST': 'USB condenser microphone with RGB lighting and 4 polar patterns.',
  'FII-KA3': 'Portable USB-C DAC/Amp with 3.5mm single-ended and 4.4mm balanced outputs.',
  'FII-K5PRO': 'Desktop DAC/Amp with 6.35mm, 4.4mm, and XLR outputs.',
  'MDP-CABLE-44': 'Silver-plated copper cable with 4.4mm balanced plug and 0.78mm 2-pin connectors.',
};

const USER_DISPLAY_EN = {
  'Quản trị viên': 'Administrator',
  'Nhân viên bán hàng': 'Sales Staff',
};

const NOTE_EXACT_EN = {
  'Nhập lô hàng đầu kỳ': 'Initial stock receipt',
  'Khách mua trực tiếp tại quầy': 'In-store retail purchase',
  'Nhập kho thủ công': 'Manual stock-in',
  'Xuất kho thủ công': 'Manual stock-out',
};

const DICTS = {
  en: {
    // Layout & Navigation
    'nav.overview': 'Overview',
    'nav.products': 'Products',
    'nav.guide': 'Deploy Guide',
    'nav.inventory': 'Inventory',
    'nav.orders': 'Orders',
    'nav.reports': 'Reports',
    'nav.users': 'Staff',
    'nav.addShort': 'Add',
    'nav.login': 'Sign in',
    'nav.logout': 'Sign out',
    'footer.text': 'AudioHub · Audio Equipment & Headphone Store Management · Node.js + PostgreSQL on Render.',
    'lang.switchToEn': 'Switch language to English',
    'lang.switchToVi': 'Switch language to Vietnamese',

    // Titles
    'title.home': 'Overview',
    'title.guide': 'Deployment & PostgreSQL Guide',
    'title.products': 'Products',
    'title.productNew': 'Add Product',
    'title.productEdit': 'Edit Product',
    'title.productEditNamed': 'Edit: {name}',
    'title.login': 'Sign in',
    'title.users': 'Staff Management',
    'title.inventory': 'Inventory In / Out',
    'title.orders': 'Orders',
    'title.orderNew': 'Create Order',
    'title.orderDetail': 'Order {code}',
    'title.reports': 'Reports & Export',
    'title.notFound': 'Page Not Found',
    'title.serverError': 'Server Error',
    'title.invalidSession': 'Invalid Session',
    'title.forbidden': 'Insufficient Permissions',
    'title.cannotDeleteProduct': 'Cannot Delete Product',

    // Common buttons & labels
    'btn.addProduct': 'Add Product',
    'btn.saveChanges': 'Save Changes',
    'btn.search': 'Search',
    'btn.clearFilter': 'Clear filter',
    'btn.viewAll': 'View all',
    'btn.edit': 'Edit',
    'btn.delete': 'Delete',
    'btn.cancel': 'Cancel',
    'btn.backToList': 'Back to list',
    'btn.list': 'List',
    'btn.prev': 'Previous',
    'btn.next': 'Next',
    'btn.details': 'Details',
    'btn.backHome': 'Back to overview',
    'common.checkAgain': 'Please check the following:',

    // Home
    'home.title': 'Store Overview',
    'home.subtitle': 'Track inventory levels and newly added products at a glance.',
    'home.stat.products': 'Total Products',
    'home.stat.stock': 'Total Stock (units)',
    'home.stat.value': 'Inventory Value',
    'home.stat.lowStock': 'Low Stock (≤ 5)',
    'home.searchPlaceholder': 'Quick search by product name, brand, or SKU...',
    'home.latestTitle': 'Recently Added Products',
    'home.latestEmpty': 'No products yet.',
    'home.lowStockTitle': 'Restock Needed',
    'home.lowStockOk': 'All products have sufficient stock.',
    'home.byCategoryTitle': 'By Category',
    'home.col.product': 'Product',
    'home.col.brand': 'Brand',
    'home.col.price': 'Price',
    'badge.left': '{n} left',
    'badge.outOfStock': 'out of stock',

    // Products list / detail / form
    'products.subtitle': 'Manage headphones and audio equipment catalog.',
    'products.searchPlaceholder': 'Search by name, brand, or SKU...',
    'products.allCategories': 'All categories',
    'products.foundFilter': 'Found <strong>{total}</strong> matching products',
    'products.foundFilterQuery': 'Found <strong>{total}</strong> matching products for “{q}”.',
    'products.totalCount': 'Total <strong>{total}</strong> products.',
    'products.col.sku': 'SKU',
    'products.col.product': 'Product',
    'products.col.category': 'Category',
    'products.col.connection': 'Connection',
    'products.col.price': 'Price',
    'products.col.stock': 'Stock',
    'products.deleteConfirm': 'Are you sure you want to delete this product?',
    'products.pageInfo': 'Page {page} / {totalPages}',
    'products.empty': 'No products found.',
    'products.addNew': 'Add New Product',

    'detail.stockCount': '{n} in stock',
    'detail.specs': 'Specifications',
    'detail.sku': 'SKU',
    'detail.category': 'Category',
    'detail.brand': 'Brand',
    'detail.connection': 'Connection Type',
    'detail.impedance': 'Impedance',
    'detail.driverSize': 'Driver Size',
    'detail.freqResponse': 'Frequency Response',
    'detail.createdAt': 'Created At',
    'detail.updatedAt': 'Updated At',

    'form.sku': 'SKU *',
    'form.skuPh': 'e.g. SNY-WH1000XM5',
    'form.name': 'Product Name *',
    'form.namePh': 'e.g. Sony WH-1000XM5',
    'form.category': 'Category *',
    'form.selectCategory': '-- Select category --',
    'form.brand': 'Brand *',
    'form.selectBrand': '-- Select brand --',
    'form.price': 'Price (VND) *',
    'form.pricePh': 'e.g. 7490000',
    'form.stock': 'Stock *',
    'form.connection': 'Connection Type',
    'form.freqResponse': 'Frequency Response',
    'form.freqResponsePh': 'e.g. 4 Hz - 40 kHz',
    'form.impedance': 'Impedance (Ω)',
    'form.impedancePh': 'e.g. 32',
    'form.driverSize': 'Driver Size (mm)',
    'form.driverSizePh': 'e.g. 40',
    'form.uploadTitle': 'Upload Image to Cloudinary',
    'form.cloudinaryConnected': 'Connected',
    'form.cloudinaryUnconfigured': 'Not configured',
    'form.uploadHint': 'JPG, PNG, WebP, or GIF (max 5MB). Uploading a file updates the Cloudinary URL automatically.',
    'form.imageUrl': 'Or paste image URL (optional)',
    'form.imagePreviewAlt': 'Image preview',
    'form.description': 'Description',
    'form.descriptionPh': 'Short product description...',

    // Login
    'login.title': 'Sign in',
    'login.subtitle': 'Sign in to manage AudioHub inventory, orders, and reports.',
    'login.username': 'Username',
    'login.usernamePh': 'Enter your username',
    'login.password': 'Password',
    'login.submit': 'Sign in',
    'login.demoTitle': 'Demo accounts (coursework):',
    'login.demoAdmin': 'Admin:',
    'login.demoStaff': 'Staff:',

    // Admin Users
    'users.title': 'Staff Management',
    'users.subtitle': 'Manage administrator (admin) and sales staff (staff) accounts.',
    'users.listTitle': 'Account Directory',
    'users.col.account': 'Account',
    'users.col.role': 'Role',
    'users.col.status': 'Status',
    'users.statusActive': 'Active',
    'users.statusLocked': 'Locked',
    'users.lock': 'Lock',
    'users.unlock': 'Unlock',
    'users.createTitle': 'Create New Account',
    'users.username': 'Username *',
    'users.usernamePh': 'e.g. staff2',
    'users.fullName': 'Full Name *',
    'users.fullNamePh': 'e.g. Alex Nguyen',
    'users.password': 'Password (min 6 characters) *',
    'users.role': 'Role *',
    'users.roleStaff': 'Sales Staff (staff)',
    'users.roleAdmin': 'Administrator (admin)',
    'users.createBtn': 'Create Account',

    // Inventory
    'inv.title': 'Inventory In / Out',
    'inv.subtitle': 'Update stock safely inside PostgreSQL transactions with full audit history.',
    'inv.formTitle': 'Create Stock Adjustment',
    'inv.product': 'Product *',
    'inv.selectProduct': '-- Select product --',
    'inv.type': 'Movement Type *',
    'inv.typeIn': 'Stock In (+)',
    'inv.typeOut': 'Stock Out (-)',
    'inv.quantity': 'Quantity *',
    'inv.note': 'Note',
    'inv.notePh': 'e.g. New shipment from distributor',
    'inv.submit': 'Submit Adjustment',
    'inv.historyTitle': 'Recent Stock Movements',
    'inv.col.type': 'Type',
    'inv.col.product': 'Product',
    'inv.col.qty': 'Qty',
    'inv.col.after': 'After',
    'inv.col.noteActor': 'Note / Actor',
    'inv.badgeIn': 'IN',
    'inv.badgeOut': 'OUT',
    'inv.empty': 'No stock movements recorded yet.',
    'inv.unitStock': 'stock {n}',

    // Orders
    'orders.title': 'Orders',
    'orders.subtitle': 'Process sales orders and deduct stock atomically in one transaction.',
    'orders.newBtn': 'Create Order',
    'orders.col.code': 'Order Code',
    'orders.col.customer': 'Customer',
    'orders.col.qty': 'Items',
    'orders.col.total': 'Total',
    'orders.col.status': 'Status',
    'orders.col.creator': 'Created By',
    'orders.unitSuffix': 'pcs',
    'orders.statusCompleted': 'Completed',
    'orders.statusCancelled': 'Cancelled',
    'orders.empty': 'No orders yet.',
    'orders.emptyBtn': 'Create First Order',

    'orderNew.title': 'Create New Order',
    'orderNew.subtitle': 'Verify stock, deduct quantities, and record inventory history in a single transaction.',
    'orderNew.back': 'Order List',
    'orderNew.customerName': 'Customer Name *',
    'orderNew.customerNamePh': 'e.g. John Doe',
    'orderNew.customerPhone': 'Phone Number',
    'orderNew.customerPhonePh': 'e.g. 0901234567',
    'orderNew.itemsTitle': 'Order Items',
    'orderNew.addRow': 'Add line',
    'orderNew.selectProduct': '-- Select in-stock product --',
    'orderNew.qtyAria': 'Quantity',
    'orderNew.removeRow': 'Remove line',
    'orderNew.note': 'Order Note',
    'orderNew.notePh': 'e.g. Same-day delivery / 12-month warranty',
    'orderNew.subtotal': 'Estimated order total:',
    'orderNew.submit': 'Confirm Order',
    'orderNew.leftInline': '{n} left',

    'orderDetail.heading': 'Order',
    'orderDetail.meta': 'Created at {date} by {actor}',
    'orderDetail.cancelConfirm': 'Cancel this order and restore stock?',
    'orderDetail.cancelBtn': 'Cancel Order & Restock',
    'orderDetail.customerCard': 'Customer Information',
    'orderDetail.customer': 'Customer',
    'orderDetail.phone': 'Phone',
    'orderDetail.status': 'Status',
    'orderDetail.note': 'Note',
    'orderDetail.total': 'Total Amount',
    'orderDetail.itemsCard': 'Line Items',
    'orderDetail.col.product': 'Product',
    'orderDetail.col.unitPrice': 'Unit Price',
    'orderDetail.col.qty': 'Qty',
    'orderDetail.col.lineTotal': 'Subtotal',

    // Reports
    'reports.title': 'Revenue & Inventory Reports',
    'reports.subtitle': 'Sales revenue overview and Excel-compatible CSV exports.',
    'reports.exportInventory': 'Export Inventory CSV',
    'reports.exportOrders': 'Export Orders CSV',
    'reports.stat.totalRevenue': 'Total Revenue',
    'reports.stat.revenue7d': '7-Day Revenue',
    'reports.stat.completedOrders': 'Completed Orders',
    'reports.stat.movements': 'In / Out Movements',
    'reports.topProducts': 'Top Selling Products',
    'reports.col.product': 'Product',
    'reports.col.sold': 'Sold',
    'reports.col.revenue': 'Revenue',
    'reports.topEmpty': 'No sales data yet.',
    'reports.dailyRevenue': 'Last 14 Days Revenue',
    'reports.col.date': 'Date',
    'reports.col.orders': 'Orders',
    'reports.dailyEmpty': 'No orders in the last 14 days.',

    // Flash, errors, validation
    'msg.productCreated': 'Product added successfully.',
    'msg.productUpdated': 'Product updated successfully.',
    'msg.productDeleted': 'Product deleted.',
    'msg.loggedOut': 'Signed out successfully.',
    'msg.userCreated': 'Account created successfully.',
    'msg.userToggled': 'Account status updated.',
    'msg.cannotToggleSelf': 'You cannot lock the currently signed-in account.',
    'msg.invIn': 'Stock-in adjustment recorded.',
    'msg.invOut': 'Stock-out adjustment recorded.',
    'msg.orderCreated': 'Order created and stock deducted successfully.',
    'msg.orderCancelled': 'Order cancelled and stock restored.',

    'err.404': 'The page you requested does not exist or the product has been removed.',
    'err.500': 'An unexpected error occurred. Please try again later.',
    'err.csrfInvalid': 'Invalid CSRF protection token or expired session. Please reload and try again.',
    'err.csrfMismatch': 'CSRF protection token mismatch. Please reload and try again.',
    'err.adminOnly': 'This action is restricted to Administrator (admin) accounts.',
    'err.rateLimitedLogin': 'Too many sign-in attempts. Please wait a few minutes and try again.',
    'err.loginRequired': 'Please enter both username and password.',
    'err.loginFailed': 'Invalid username or password (or account is locked).',
    'err.userUsername': 'Username must be 3–30 lowercase letters, digits, or _ . -',
    'err.userFullName': 'Full name is required (max 100 characters).',
    'err.userPassword': 'Password must be at least 6 characters.',
    'err.userDuplicate': 'Username already exists.',

    'err.uploadSize': 'Image file exceeds the 5MB limit.',
    'err.uploadMime': 'Only JPG, PNG, WebP, or GIF images are supported.',
    'err.uploadRead': 'Unable to read the uploaded image file.',
    'err.cloudinaryMissing': 'Cloudinary is not configured on this server. Paste an image URL or set Cloudinary environment variables.',
    'err.cloudinaryMissingShort': 'Cloudinary is not configured on this server.',
    'err.productDeleteInOrder': 'This product appears in existing orders and cannot be deleted to preserve transaction history.',

    'val.skuRequired': 'SKU is required.',
    'val.skuMax': 'SKU must be at most 40 characters.',
    'val.nameRequired': 'Product name is required.',
    'val.nameMax': 'Product name must be at most 200 characters.',
    'val.categoryRequired': 'Please select a category.',
    'val.brandRequired': 'Please select a brand.',
    'val.priceInt': 'Price must be a non-negative integer (VND).',
    'val.stockInt': 'Stock must be a non-negative integer.',
    'val.positiveInt': '{label} must be a positive integer or blank.',
    'val.impedanceLabel': 'Impedance',
    'val.driverLabel': 'Driver size',
    'val.connectionInvalid': 'Invalid connection type.',
    'val.imageUrlInvalid': 'Image URL must start with http:// or https://.',

    'db.duplicateSku': 'SKU already exists. Please use a different SKU.',
    'db.fkInvalid': 'Selected category or brand does not exist.',
    'db.checkViolation': 'Data violates database constraints (price, stock, or specifications).',

    'val.invSelectProduct': 'Please select a product.',
    'val.invTypeInvalid': 'Movement type must be Stock In or Stock Out.',
    'val.invQtyPositive': 'Quantity must be a positive integer.',
    'val.invNotFound': 'Product does not exist.',
    'val.invInsufficient': '"{name}" only has {stock} in stock; cannot deduct {qty}.',

    'val.orderCustomerRequired': 'Customer name is required (max 120 characters).',
    'val.orderItemsRequired': 'Please select at least 1 product with a valid quantity (> 0).',
    'val.orderProductMissing': 'One or more selected products do not exist.',
    'val.orderInsufficient': '"{name}" only has {stock} units left; cannot fulfill quantity {qty}.',

    // CSV headers
    'csv.ordersHeaders': ['Order Code', 'Customer', 'Phone', 'Total (VND)', 'Status', 'Created By', 'Created At'],
    'csv.inventoryHeaders': ['SKU', 'Product Name', 'Category', 'Brand', 'Unit Price (VND)', 'Stock', 'Stock Value (VND)'],
  },

  vi: {
    'nav.overview': 'Tổng quan',
    'nav.products': 'Sản phẩm',
    'nav.guide': 'Hướng dẫn Deploy',
    'nav.inventory': 'Kho',
    'nav.orders': 'Đơn hàng',
    'nav.reports': 'Báo cáo',
    'nav.users': 'Nhân viên',
    'nav.addShort': 'Thêm',
    'nav.login': 'Đăng nhập',
    'nav.logout': 'Đăng xuất',
    'footer.text': 'AudioHub · Hệ thống quản lý cửa hàng tai nghe và thiết bị âm thanh · Node.js + PostgreSQL trên Render.',
    'lang.switchToEn': 'Chuyển sang Tiếng Anh',
    'lang.switchToVi': 'Chuyển sang Tiếng Việt',

    'title.home': 'Tổng quan',
    'title.guide': 'Hướng dẫn Deploy & PostgreSQL',
    'title.products': 'Sản phẩm',
    'title.productNew': 'Thêm sản phẩm',
    'title.productEdit': 'Sửa sản phẩm',
    'title.productEditNamed': 'Sửa: {name}',
    'title.login': 'Đăng nhập',
    'title.users': 'Quản lý nhân viên',
    'title.inventory': 'Nhập / Xuất kho',
    'title.orders': 'Đơn hàng',
    'title.orderNew': 'Tạo đơn hàng',
    'title.orderDetail': 'Đơn {code}',
    'title.reports': 'Báo cáo & Xuất dữ liệu',
    'title.notFound': 'Không tìm thấy trang',
    'title.serverError': 'Lỗi máy chủ',
    'title.invalidSession': 'Phiên không hợp lệ',
    'title.forbidden': 'Không đủ quyền',
    'title.cannotDeleteProduct': 'Không thể xóa sản phẩm',

    'btn.addProduct': 'Thêm sản phẩm',
    'btn.saveChanges': 'Lưu thay đổi',
    'btn.search': 'Tìm kiếm',
    'btn.clearFilter': 'Xóa bộ lọc',
    'btn.viewAll': 'Xem tất cả',
    'btn.edit': 'Sửa',
    'btn.delete': 'Xóa',
    'btn.cancel': 'Hủy',
    'btn.backToList': 'Về danh sách',
    'btn.list': 'Danh sách',
    'btn.prev': 'Trước',
    'btn.next': 'Sau',
    'btn.details': 'Chi tiết',
    'btn.backHome': 'Về trang tổng quan',
    'common.checkAgain': 'Vui lòng kiểm tra lại:',

    'home.title': 'Tổng quan cửa hàng',
    'home.subtitle': 'Theo dõi nhanh tồn kho và sản phẩm mới.',
    'home.stat.products': 'Số sản phẩm',
    'home.stat.stock': 'Tổng tồn kho (chiếc)',
    'home.stat.value': 'Giá trị tồn kho',
    'home.stat.lowStock': 'Sắp hết hàng (≤ 5)',
    'home.searchPlaceholder': 'Tìm nhanh theo tên, thương hiệu hoặc mã SKU...',
    'home.latestTitle': 'Sản phẩm mới thêm',
    'home.latestEmpty': 'Chưa có sản phẩm nào.',
    'home.lowStockTitle': 'Cần nhập thêm hàng',
    'home.lowStockOk': 'Tất cả sản phẩm đều còn đủ hàng.',
    'home.byCategoryTitle': 'Theo danh mục',
    'home.col.product': 'Sản phẩm',
    'home.col.brand': 'Hãng',
    'home.col.price': 'Giá',
    'badge.left': 'còn {n}',
    'badge.outOfStock': 'hết hàng',

    'products.subtitle': 'Quản lý danh mục tai nghe và thiết bị âm thanh.',
    'products.searchPlaceholder': 'Tìm theo tên, thương hiệu hoặc mã SKU...',
    'products.allCategories': 'Tất cả danh mục',
    'products.foundFilter': 'Tìm thấy <strong>{total}</strong> sản phẩm phù hợp.',
    'products.foundFilterQuery': 'Tìm thấy <strong>{total}</strong> sản phẩm phù hợp với “{q}”.',
    'products.totalCount': 'Tổng cộng <strong>{total}</strong> sản phẩm.',
    'products.col.sku': 'SKU',
    'products.col.product': 'Sản phẩm',
    'products.col.category': 'Danh mục',
    'products.col.connection': 'Kết nối',
    'products.col.price': 'Giá',
    'products.col.stock': 'Tồn',
    'products.deleteConfirm': 'Bạn chắc chắn muốn xóa sản phẩm này?',
    'products.pageInfo': 'Trang {page} / {totalPages}',
    'products.empty': 'Không tìm thấy sản phẩm nào.',
    'products.addNew': 'Thêm sản phẩm mới',

    'detail.stockCount': 'Còn {n} sản phẩm',
    'detail.specs': 'Thông số',
    'detail.sku': 'Mã SKU',
    'detail.category': 'Danh mục',
    'detail.brand': 'Thương hiệu',
    'detail.connection': 'Kiểu kết nối',
    'detail.impedance': 'Trở kháng',
    'detail.driverSize': 'Kích thước driver',
    'detail.freqResponse': 'Đáp tuyến tần số',
    'detail.createdAt': 'Ngày tạo',
    'detail.updatedAt': 'Cập nhật',

    'form.sku': 'Mã SKU *',
    'form.skuPh': 'VD: SNY-WH1000XM5',
    'form.name': 'Tên sản phẩm *',
    'form.namePh': 'VD: Sony WH-1000XM5',
    'form.category': 'Danh mục *',
    'form.selectCategory': '-- Chọn danh mục --',
    'form.brand': 'Thương hiệu *',
    'form.selectBrand': '-- Chọn thương hiệu --',
    'form.price': 'Giá bán (VND) *',
    'form.pricePh': 'VD: 7490000',
    'form.stock': 'Tồn kho *',
    'form.connection': 'Kiểu kết nối',
    'form.freqResponse': 'Đáp tuyến tần số',
    'form.freqResponsePh': 'VD: 4 Hz - 40 kHz',
    'form.impedance': 'Trở kháng (Ω)',
    'form.impedancePh': 'VD: 32',
    'form.driverSize': 'Kích thước driver (mm)',
    'form.driverSizePh': 'VD: 40',
    'form.uploadTitle': 'Tải ảnh lên Cloudinary',
    'form.cloudinaryConnected': 'Đã kết nối',
    'form.cloudinaryUnconfigured': 'Chưa cấu hình',
    'form.uploadHint': 'JPG, PNG, WebP hoặc GIF (tối đa 5MB). Nếu chọn file, link bên phải sẽ tự cập nhật theo Cloudinary.',
    'form.imageUrl': 'Hoặc dán link ảnh (tùy chọn)',
    'form.imagePreviewAlt': 'Xem trước ảnh',
    'form.description': 'Mô tả',
    'form.descriptionPh': 'Mô tả ngắn về sản phẩm...',

    'login.title': 'Đăng nhập',
    'login.subtitle': 'Đăng nhập để quản lý kho, đơn hàng và báo cáo AudioHub.',
    'login.username': 'Tên đăng nhập',
    'login.usernamePh': 'Nhập tên đăng nhập',
    'login.password': 'Mật khẩu',
    'login.submit': 'Đăng nhập',
    'login.demoTitle': 'Tài khoản demo (môn học):',
    'login.demoAdmin': 'Admin:',
    'login.demoStaff': 'Nhân viên:',

    'users.title': 'Quản lý nhân viên',
    'users.subtitle': 'Phân quyền tài khoản quản trị (admin) và nhân viên bán hàng (staff).',
    'users.listTitle': 'Danh sách tài khoản',
    'users.col.account': 'Tài khoản',
    'users.col.role': 'Vai trò',
    'users.col.status': 'Trạng thái',
    'users.statusActive': 'Hoạt động',
    'users.statusLocked': 'Đã khóa',
    'users.lock': 'Khóa',
    'users.unlock': 'Mở khóa',
    'users.createTitle': 'Tạo tài khoản mới',
    'users.username': 'Tên đăng nhập *',
    'users.usernamePh': 'VD: nhanvien2',
    'users.fullName': 'Họ và tên *',
    'users.fullNamePh': 'VD: Trần Văn An',
    'users.password': 'Mật khẩu (tối thiểu 6 ký tự) *',
    'users.role': 'Vai trò *',
    'users.roleStaff': 'Nhân viên (staff)',
    'users.roleAdmin': 'Quản trị viên (admin)',
    'users.createBtn': 'Tạo tài khoản',

    'inv.title': 'Nhập / Xuất kho',
    'inv.subtitle': 'Cập nhật tồn kho an toàn bằng transaction PostgreSQL và lưu vết lịch sử.',
    'inv.formTitle': 'Tạo phiếu điều chỉnh kho',
    'inv.product': 'Sản phẩm *',
    'inv.selectProduct': '-- Chọn sản phẩm --',
    'inv.type': 'Loại phiếu *',
    'inv.typeIn': 'Nhập kho (+)',
    'inv.typeOut': 'Xuất kho (-)',
    'inv.quantity': 'Số lượng *',
    'inv.note': 'Ghi chú',
    'inv.notePh': 'VD: Nhập lô mới từ nhà phân phối',
    'inv.submit': 'Xác nhận phiếu',
    'inv.historyTitle': 'Lịch sử biến động kho gần nhất',
    'inv.col.type': 'Loại',
    'inv.col.product': 'Sản phẩm',
    'inv.col.qty': 'SL',
    'inv.col.after': 'Tồn sau',
    'inv.col.noteActor': 'Ghi chú / Người thực hiện',
    'inv.badgeIn': 'NHẬP',
    'inv.badgeOut': 'XUẤT',
    'inv.empty': 'Chưa có phiếu nhập/xuất nào.',
    'inv.unitStock': 'tồn {n}',

    'orders.title': 'Đơn hàng',
    'orders.subtitle': 'Bán hàng và tự động trừ tồn kho trong một transaction.',
    'orders.newBtn': 'Tạo đơn hàng',
    'orders.col.code': 'Mã đơn',
    'orders.col.customer': 'Khách hàng',
    'orders.col.qty': 'Số lượng',
    'orders.col.total': 'Tổng tiền',
    'orders.col.status': 'Trạng thái',
    'orders.col.creator': 'Người tạo',
    'orders.unitSuffix': 'sp',
    'orders.statusCompleted': 'Hoàn thành',
    'orders.statusCancelled': 'Đã hủy',
    'orders.empty': 'Chưa có đơn hàng nào.',
    'orders.emptyBtn': 'Tạo đơn hàng đầu tiên',

    'orderNew.title': 'Tạo đơn hàng mới',
    'orderNew.subtitle': 'Kiểm tra tồn kho, trừ số lượng và ghi lịch sử kho đồng thời trong một transaction.',
    'orderNew.back': 'Danh sách đơn',
    'orderNew.customerName': 'Tên khách hàng *',
    'orderNew.customerNamePh': 'VD: Nguyễn Văn A',
    'orderNew.customerPhone': 'Số điện thoại',
    'orderNew.customerPhonePh': 'VD: 0901234567',
    'orderNew.itemsTitle': 'Sản phẩm trong đơn',
    'orderNew.addRow': 'Thêm dòng',
    'orderNew.selectProduct': '-- Chọn sản phẩm còn hàng --',
    'orderNew.qtyAria': 'Số lượng',
    'orderNew.removeRow': 'Xóa dòng',
    'orderNew.note': 'Ghi chú đơn hàng',
    'orderNew.notePh': 'VD: Giao nhanh nội thành / Bảo hành 12 tháng',
    'orderNew.subtotal': 'Tạm tính đơn hàng:',
    'orderNew.submit': 'Xác nhận tạo đơn',
    'orderNew.leftInline': 'còn {n}',

    'orderDetail.heading': 'Đơn hàng',
    'orderDetail.meta': 'Tạo lúc {date} bởi {actor}',
    'orderDetail.cancelConfirm': 'Hủy đơn hàng này và hoàn trả tồn kho?',
    'orderDetail.cancelBtn': 'Hủy đơn & hoàn kho',
    'orderDetail.customerCard': 'Thông tin khách hàng',
    'orderDetail.customer': 'Khách hàng',
    'orderDetail.phone': 'Số điện thoại',
    'orderDetail.status': 'Trạng thái',
    'orderDetail.note': 'Ghi chú',
    'orderDetail.total': 'Tổng thanh toán',
    'orderDetail.itemsCard': 'Chi tiết mặt hàng',
    'orderDetail.col.product': 'Sản phẩm',
    'orderDetail.col.unitPrice': 'Đơn giá',
    'orderDetail.col.qty': 'SL',
    'orderDetail.col.lineTotal': 'Thành tiền',

    'reports.title': 'Báo cáo doanh thu & kho',
    'reports.subtitle': 'Tổng hợp doanh thu bán hàng và xuất dữ liệu CSV cho Excel.',
    'reports.exportInventory': 'Xuất tồn kho CSV',
    'reports.exportOrders': 'Xuất đơn hàng CSV',
    'reports.stat.totalRevenue': 'Tổng doanh thu',
    'reports.stat.revenue7d': 'Doanh thu 7 ngày',
    'reports.stat.completedOrders': 'Đơn hoàn thành',
    'reports.stat.movements': 'Phiếu nhập / xuất',
    'reports.topProducts': 'Sản phẩm bán chạy',
    'reports.col.product': 'Sản phẩm',
    'reports.col.sold': 'Đã bán',
    'reports.col.revenue': 'Doanh thu',
    'reports.topEmpty': 'Chưa có dữ liệu bán hàng.',
    'reports.dailyRevenue': 'Doanh thu 14 ngày gần nhất',
    'reports.col.date': 'Ngày',
    'reports.col.orders': 'Số đơn',
    'reports.dailyEmpty': 'Chưa có đơn hàng trong 14 ngày qua.',

    'msg.productCreated': 'Đã thêm sản phẩm mới.',
    'msg.productUpdated': 'Đã cập nhật sản phẩm.',
    'msg.productDeleted': 'Đã xóa sản phẩm.',
    'msg.loggedOut': 'Đã đăng xuất khỏi hệ thống.',
    'msg.userCreated': 'Đã tạo tài khoản mới.',
    'msg.userToggled': 'Đã cập nhật trạng thái tài khoản.',
    'msg.cannotToggleSelf': 'Không thể tự khóa tài khoản đang đăng nhập.',
    'msg.invIn': 'Đã ghi nhận phiếu nhập kho.',
    'msg.invOut': 'Đã ghi nhận phiếu xuất kho.',
    'msg.orderCreated': 'Đã tạo đơn hàng và trừ tồn kho thành công.',
    'msg.orderCancelled': 'Đã hủy đơn hàng và hoàn trả tồn kho.',

    'err.404': 'Trang bạn tìm không tồn tại hoặc sản phẩm đã bị xóa.',
    'err.500': 'Đã có lỗi xảy ra. Vui lòng thử lại sau.',
    'err.csrfInvalid': 'Mã bảo vệ CSRF không hợp lệ hoặc phiên đã hết hạn. Vui lòng tải lại trang và thử lại.',
    'err.csrfMismatch': 'Mã bảo vệ CSRF không khớp. Vui lòng tải lại trang và thử lại.',
    'err.adminOnly': 'Thao tác này chỉ dành cho tài khoản Quản trị viên (admin).',
    'err.rateLimitedLogin': 'Bạn đã thử đăng nhập quá nhiều lần. Vui lòng đợi vài phút rồi thử lại.',
    'err.loginRequired': 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.',
    'err.loginFailed': 'Tên đăng nhập hoặc mật khẩu không đúng (hoặc tài khoản đã bị khóa).',
    'err.userUsername': 'Tên đăng nhập gồm 3–30 ký tự chữ thường, số hoặc _ . -',
    'err.userFullName': 'Họ tên không được để trống (tối đa 100 ký tự).',
    'err.userPassword': 'Mật khẩu phải có ít nhất 6 ký tự.',
    'err.userDuplicate': 'Tên đăng nhập đã tồn tại.',

    'err.uploadSize': 'File ảnh vượt quá giới hạn 5MB.',
    'err.uploadMime': 'Chỉ hỗ trợ file ảnh JPG, PNG, WebP hoặc GIF.',
    'err.uploadRead': 'Không thể đọc file ảnh tải lên.',
    'err.cloudinaryMissing': 'Server chưa cấu hình Cloudinary để tải ảnh lên. Vui lòng dán link ảnh hoặc cấu hình biến môi trường Cloudinary.',
    'err.cloudinaryMissingShort': 'Server chưa cấu hình Cloudinary để tải ảnh lên.',
    'err.productDeleteInOrder': 'Sản phẩm này đã xuất hiện trong đơn hàng nên không thể xóa để giữ lịch sử giao dịch.',

    'val.skuRequired': 'Mã SKU không được để trống.',
    'val.skuMax': 'Mã SKU tối đa 40 ký tự.',
    'val.nameRequired': 'Tên sản phẩm không được để trống.',
    'val.nameMax': 'Tên sản phẩm tối đa 200 ký tự.',
    'val.categoryRequired': 'Vui lòng chọn danh mục.',
    'val.brandRequired': 'Vui lòng chọn thương hiệu.',
    'val.priceInt': 'Giá phải là số nguyên không âm (VND).',
    'val.stockInt': 'Tồn kho phải là số nguyên không âm.',
    'val.positiveInt': '{label} phải là số nguyên dương hoặc để trống.',
    'val.impedanceLabel': 'Trở kháng',
    'val.driverLabel': 'Kích thước driver',
    'val.connectionInvalid': 'Kiểu kết nối không hợp lệ.',
    'val.imageUrlInvalid': 'Link ảnh phải bắt đầu bằng http:// hoặc https://.',

    'db.duplicateSku': 'Mã SKU đã tồn tại, vui lòng dùng mã khác.',
    'db.fkInvalid': 'Danh mục hoặc thương hiệu không tồn tại.',
    'db.checkViolation': 'Dữ liệu vi phạm ràng buộc của cơ sở dữ liệu (giá, tồn kho hoặc thông số).',

    'val.invSelectProduct': 'Vui lòng chọn sản phẩm.',
    'val.invTypeInvalid': 'Loại phiếu phải là Nhập kho hoặc Xuất kho.',
    'val.invQtyPositive': 'Số lượng phải là số nguyên dương.',
    'val.invNotFound': 'Sản phẩm không tồn tại.',
    'val.invInsufficient': '"{name}" chỉ còn {stock} sản phẩm trong kho, không đủ để xuất {qty}.',

    'val.orderCustomerRequired': 'Tên khách hàng không được để trống (tối đa 120 ký tự).',
    'val.orderItemsRequired': 'Vui lòng chọn ít nhất 1 sản phẩm với số lượng hợp lệ (> 0).',
    'val.orderProductMissing': 'Có sản phẩm không tồn tại trong hệ thống.',
    'val.orderInsufficient': '"{name}" chỉ còn {stock} chiếc, không đủ số lượng {qty}.',

    'csv.ordersHeaders': ['Mã đơn', 'Khách hàng', 'Số điện thoại', 'Tổng tiền (VND)', 'Trạng thái', 'Người tạo', 'Ngày tạo'],
    'csv.inventoryHeaders': ['SKU', 'Tên sản phẩm', 'Danh mục', 'Thương hiệu', 'Đơn giá (VND)', 'Tồn kho', 'Giá trị tồn (VND)'],
  },
};

function parseCookies(header) {
  const out = {};
  if (typeof header !== 'string' || !header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function resolveLang(req) {
  const cookies = parseCookies(req.headers && req.headers.cookie);
  const candidate = cookies[LANG_COOKIE];
  if (SUPPORTED_LANGS.includes(candidate)) return candidate;
  return DEFAULT_LANG;
}

function safeNextPath(raw) {
  if (typeof raw !== 'string') return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/lang/')) {
    return '/';
  }
  return trimmed;
}

function translate(lang, key, params = {}) {
  const dict = DICTS[lang] || DICTS[DEFAULT_LANG];
  const fallback = DICTS[DEFAULT_LANG];
  const template = dict[key] !== undefined ? dict[key] : fallback[key];
  if (template === undefined) return key;
  if (typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    params[name] !== undefined && params[name] !== null ? String(params[name]) : match
  );
}

function translateCategory(lang, name) {
  if (lang !== 'en' || !name) return name;
  return CATEGORY_EN[name] || name;
}

function translateConnection(lang, value) {
  if (lang !== 'en' || !value) return value;
  return CONNECTION_EN[value] || value;
}

function translateProductName(lang, sku, name) {
  if (lang !== 'en') return name;
  if (sku && PRODUCT_NAME_EN[sku]) return PRODUCT_NAME_EN[sku];
  if (name && PRODUCT_NAME_EN[name]) return PRODUCT_NAME_EN[name];
  return name;
}

function translateProductDesc(lang, sku, desc) {
  if (lang !== 'en') return desc;
  if (sku && PRODUCT_DESC_EN[sku]) return PRODUCT_DESC_EN[sku];
  return desc;
}

function translateUserDisplay(lang, name) {
  if (lang !== 'en' || !name) return name;
  return USER_DISPLAY_EN[name] || name;
}

function translateNote(lang, note) {
  if (lang !== 'en' || !note) return note;
  if (NOTE_EXACT_EN[note]) return NOTE_EXACT_EN[note];
  if (note.startsWith('Xuất bán đơn ')) {
    return `Sold via order ${note.slice('Xuất bán đơn '.length)}`;
  }
  if (note.startsWith('Hoàn kho hủy đơn ')) {
    return `Restocked from cancelled order ${note.slice('Hoàn kho hủy đơn '.length)}`;
  }
  return note;
}

function i18nMiddleware(req, res, next) {
  const lang = resolveLang(req);
  req.lang = lang;
  req.t = (key, params) => translate(lang, key, params);

  res.locals.lang = lang;
  res.locals.isEn = lang === 'en';
  res.locals.isVi = lang === 'vi';
  res.locals.currentPath = safeNextPath(req.originalUrl || '/');
  next();
}

module.exports = {
  SUPPORTED_LANGS,
  DEFAULT_LANG,
  LANG_COOKIE,
  parseCookies,
  resolveLang,
  safeNextPath,
  translate,
  translateCategory,
  translateConnection,
  translateProductName,
  translateProductDesc,
  translateUserDisplay,
  translateNote,
  i18nMiddleware,
};

