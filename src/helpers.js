// Các hàm hỗ trợ (helper) dùng trong template Handlebars
const i18n = require('./i18n');

const vnd = new Intl.NumberFormat('vi-VN');
const dateFmtVi = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh',
});
const dateFmtEn = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh',
});

function getLang(options) {
  return (options && options.data && options.data.root && options.data.root.lang) || i18n.DEFAULT_LANG;
}

module.exports = {
  // 7490000 -> "7.490.000 ₫"
  formatPrice(value) {
    const n = Number(value);
    return Number.isFinite(n) ? `${vnd.format(n)} ₫` : '';
  },
  formatNumber(value) {
    const n = Number(value);
    return Number.isFinite(n) ? vnd.format(n) : '';
  },
  formatDate(value, options) {
    if (!value) return '';
    const lang = getLang(options);
    return (lang === 'vi' ? dateFmtVi : dateFmtEn).format(new Date(value));
  },
  eq(a, b) {
    return a === b;
  },
  or(a, b) {
    return Boolean(a || b);
  },
  inc(n) {
    return Number(n) + 1;
  },
  // Tồn kho thấp (<= 5) -> hiển thị cảnh báo
  isLowStock(stock) {
    return Number(stock) <= 5;
  },
  // Giá trị rỗng -> dấu gạch ngang
  orDash(value) {
    return value === null || value === undefined || value === '' ? '—' : value;
  },
  t(key, options) {
    const lang = getLang(options);
    const params = (options && options.hash) || {};
    return i18n.translate(lang, key, params);
  },
  tCat(name, options) {
    return i18n.translateCategory(getLang(options), name);
  },
  tConn(value, options) {
    return i18n.translateConnection(getLang(options), value);
  },
  tProdName(skuOrName, maybeName, options) {
    if (options === undefined) {
      return i18n.translateProductName(getLang(maybeName), '', skuOrName);
    }
    return i18n.translateProductName(getLang(options), skuOrName, maybeName);
  },
  tProdDesc(sku, desc, options) {
    return i18n.translateProductDesc(getLang(options), sku, desc);
  },
  tUser(name, options) {
    return i18n.translateUserDisplay(getLang(options), name);
  },
  tNote(note, options) {
    return i18n.translateNote(getLang(options), note);
  },
  urlEncode(value) {
    return encodeURIComponent(value === null || value === undefined ? '' : String(value));
  },
};
