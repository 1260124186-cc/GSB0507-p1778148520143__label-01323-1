/**
 * 首页 - index.js
 * @description 校园服务小程序首页，展示轮播图、快捷入口和校园资讯
 */
const app = getApp();
const { addSearchHistory, getSearchHistory, removeSearchHistory, clearSearchHistory } = require('../../utils/util.js');

Page({
  /**
   * 页面初始数据
   */
  data: {
    // 搜索关键词
    searchKeyword: '',
    showSearchHistory: false,
    searchHistory: [],

    // 轮播图数据（使用本地校园场景高清图片）
    bannerList: [
      {
        id: 1,
        imageUrl: '/images/jiaoxuelou.png',
        title: '2024校园文化节精彩回顾'
      },
      {
        id: 2,
        imageUrl: '/images/tushuguan.jpg',
        title: '图书馆新书推荐活动'
      },
      {
        id: 3,
        imageUrl: '/images/caochang.png',
        title: '校园运动会报名开始'
      }
    ],

    // 当前轮播索引
    currentBannerIndex: 0,

    // 快捷功能入口（题目要求：图书借阅、报修申请、失物招领）
    quickEntries: [
      { id: 1, name: '图书借阅', emoji: '📚', url: '/pages/book/book' },
      { id: 2, name: '报修申请', emoji: '🔧', url: '/pages/repair/repair' },
      { id: 3, name: '失物招领', emoji: '🔍', url: '/pages/lostfound/lostfound' }
    ],

    // 校园资讯列表
    newsList: [
      {
        id: 1,
        title: '关于期末考试安排的通知',
        date: '2024-12-20',
        type: '教务通知'
      },
      {
        id: 2,
        title: '图书馆延长开放时间公告',
        date: '2024-12-19',
        type: '图书馆'
      },
      {
        id: 3,
        title: '寒假宿舍留校申请开始',
        date: '2024-12-18',
        type: '学生处'
      }
    ],

    // 页面是否加载完成（用于动画控制）
    pageLoaded: false,

    // 图片预览相关
    previewVisible: false,
    previewImages: [],
    previewCurrent: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function () {
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);

    const previewImages = this.data.bannerList.map(item => item.imageUrl);
    this.setData({ previewImages });

    this.setData({ searchHistory: getSearchHistory() });
  },

  /**
   * 页面显示时设置tabBar选中状态
   */
  onShow: function () {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    }
  },

  /**
   * 轮播图切换事件
   * @param {Object} e - 事件对象，包含当前索引
   */
  onBannerChange: function (e) {
    this.setData({
      currentBannerIndex: e.detail.current
    });
  },

  /**
   * 点击轮播图预览大图
   * @param {Object} e - 事件对象，包含图片索引
   */
  onBannerTap: function (e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.bannerList.map(item => item.imageUrl);

    // 使用微信预览图片API，支持左右滑动切换
    wx.previewImage({
      current: images[index],
      urls: images
    });
  },

  /**
   * 搜索输入事件
   * @param {Object} e - 事件对象，包含输入值
   */
  onSearchInput: function (e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  onSearchFocus: function () {
    this.setData({
      showSearchHistory: true,
      searchHistory: getSearchHistory()
    });
  },

  onSearchBlur: function () {
    setTimeout(() => {
      this.setData({ showSearchHistory: false });
    }, 150);
  },

  onHistoryTap: function (e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({
      searchKeyword: keyword,
      showSearchHistory: false
    });
    app.globalData.searchKeyword = keyword;
    wx.switchTab({
      url: '/pages/service/service'
    });
  },

  onDeleteHistory: function (e) {
    const keyword = e.currentTarget.dataset.keyword;
    const history = removeSearchHistory(keyword);
    this.setData({ searchHistory: history });
  },

  onClearHistory: function () {
    const history = clearSearchHistory();
    this.setData({ searchHistory: history });
  },

  /**
   * 执行搜索
   * @description 根据关键词搜索校园服务
   */
  onSearch: function () {
    const keyword = this.data.searchKeyword.trim();
    if (!keyword) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      });
      return;
    }

    const history = addSearchHistory(keyword);
    this.setData({
      searchHistory: history,
      showSearchHistory: false
    });

    app.globalData.searchKeyword = keyword;
    
    wx.switchTab({
      url: '/pages/service/service'
    });
  },

  /**
   * 快捷入口点击
   * @param {Object} e - 事件对象，包含跳转URL
   */
  onEntryTap: function (e) {
    // 检查登录状态
    if (!app.checkLogin()) return;

    const url = e.currentTarget.dataset.url;

    // 判断是否为tabBar页面
    if (url === '/pages/service/service') {
      wx.switchTab({ url });
    } else {
      wx.navigateTo({ url });
    }
  },

  /**
   * 资讯项点击，跳转到详情页
   * @param {Object} e - 事件对象，包含资讯ID
   */
  onNewsTap: function (e) {
    // 检查登录状态
    if (!app.checkLogin()) return;

    const newsId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/news/news?id=${newsId}`
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function () {
    // 模拟刷新数据
    setTimeout(() => {
      wx.stopPullDownRefresh();
      wx.showToast({
        title: '刷新成功',
        icon: 'success'
      });
    }, 1000);
  }
});
