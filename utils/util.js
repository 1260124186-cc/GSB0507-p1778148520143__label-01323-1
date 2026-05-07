/**
 * 工具函数模块 - util.js
 * @description 提供全局通用的工具函数
 */

/**
 * 格式化日期
 * @param {Date} date - 日期对象
 * @param {String} format - 格式字符串，如 'YYYY-MM-DD'
 * @returns {String} 格式化后的日期字符串
 */
const formatDate = (date, format = 'YYYY-MM-DD') => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
};

/**
 * 验证手机号格式
 * @param {String} phone - 手机号
 * @returns {Boolean} 是否有效
 */
const validatePhone = (phone) => {
  const phoneReg = /^1[3-9]\d{9}$/;
  return phoneReg.test(phone);
};

/**
 * 显示加载提示
 * @param {String} title - 提示文字
 */
const showLoading = (title = '加载中...') => {
  wx.showLoading({
    title: title,
    mask: true
  });
};

/**
 * 隐藏加载提示
 */
const hideLoading = () => {
  wx.hideLoading();
};

/**
 * 显示消息提示
 * @param {String} title - 提示内容
 * @param {String} icon - 图标类型
 */
const showToast = (title, icon = 'none') => {
  wx.showToast({
    title: title,
    icon: icon,
    duration: 2000
  });
};

/**
 * 防抖函数
 * @param {Function} fn - 需要防抖的函数
 * @param {Number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
const debounce = (fn, delay = 300) => {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
};

/**
 * 节流函数
 * @param {Function} fn - 需要节流的函数
 * @param {Number} interval - 间隔时间（毫秒）
 * @returns {Function} 节流后的函数
 */
const throttle = (fn, interval = 300) => {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
};

const SEARCH_HISTORY_KEY = 'searchHistory';
const MAX_HISTORY_COUNT = 15;

const getSearchHistory = () => {
  try {
    return wx.getStorageSync(SEARCH_HISTORY_KEY) || [];
  } catch (e) {
    return [];
  }
};

const addSearchHistory = (keyword) => {
  if (!keyword || !keyword.trim()) return [];
  const trimmed = keyword.trim();
  let history = getSearchHistory();
  history = history.filter(item => item !== trimmed);
  history.unshift(trimmed);
  if (history.length > MAX_HISTORY_COUNT) {
    history = history.slice(0, MAX_HISTORY_COUNT);
  }
  try {
    wx.setStorageSync(SEARCH_HISTORY_KEY, history);
  } catch (e) {}
  return history;
};

const removeSearchHistory = (keyword) => {
  let history = getSearchHistory();
  history = history.filter(item => item !== keyword);
  try {
    wx.setStorageSync(SEARCH_HISTORY_KEY, history);
  } catch (e) {}
  return history;
};

const clearSearchHistory = () => {
  try {
    wx.removeStorageSync(SEARCH_HISTORY_KEY);
  } catch (e) {}
  return [];
};

module.exports = {
  formatDate,
  validatePhone,
  showLoading,
  hideLoading,
  showToast,
  debounce,
  throttle,
  getSearchHistory,
  addSearchHistory,
  removeSearchHistory,
  clearSearchHistory
};
