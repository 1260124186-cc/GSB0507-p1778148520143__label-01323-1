/**
 * 首页 - index.js
 * @description 校园服务小程序首页，展示轮播图、快捷入口和校园资讯
 */
const app = getApp();

Page({
  /**
   * 页面初始数据
   */
  data: {
    // 搜索关键词
    searchKeyword: '',

    // 历史搜索记录
    searchHistory: [],

    // 是否显示历史搜索
    showSearchHistory: false,

    // 历史搜索记录最大数量
    maxHistoryLength: 10,

    // 本地存储key
    historyStorageKey: 'searchHistory',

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
    // 延迟设置加载完成，触发入场动画
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);

    // 初始化预览图片数组
    const previewImages = this.data.bannerList.map(item => item.imageUrl);
    this.setData({ previewImages });

    // 加载历史搜索记录
    this.loadSearchHistory();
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

  /**
   * 搜索框获得焦点事件
   */
  onSearchFocus: function () {
    if (this.data.searchHistory.length > 0) {
      this.setData({ showSearchHistory: true });
    }
  },

  /**
   * 搜索框失去焦点事件
   */
  onSearchBlur: function () {
    // 延迟隐藏，以便点击历史记录时有足够时间响应
    setTimeout(() => {
      this.setData({ showSearchHistory: false });
    }, 200);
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

    // 保存到历史记录
    this.saveSearchHistory(keyword);

    // 先设置搜索关键词，再跳转
    app.globalData.searchKeyword = keyword;

    // 跳转到服务页
    wx.switchTab({
      url: '/pages/service/service'
    });
  },

  /**
   * 加载历史搜索记录
   */
  loadSearchHistory: function () {
    try {
      const history = wx.getStorageSync(this.data.historyStorageKey);
      if (history && Array.isArray(history)) {
        this.setData({ searchHistory: history });
      }
    } catch (e) {
      console.error('加载历史搜索记录失败', e);
    }
  },

  /**
   * 保存搜索关键词到历史记录
   * @param {string} keyword - 搜索关键词
   */
  saveSearchHistory: function (keyword) {
    let history = this.data.searchHistory;

    // 移除已存在的相同关键词
    history = history.filter(item => item !== keyword);

    // 将新关键词添加到数组开头
    history.unshift(keyword);

    // 限制历史记录数量
    if (history.length > this.data.maxHistoryLength) {
      history = history.slice(0, this.data.maxHistoryLength);
    }

    // 更新数据
    this.setData({ searchHistory: history });

    // 保存到本地存储
    try {
      wx.setStorageSync(this.data.historyStorageKey, history);
    } catch (e) {
      console.error('保存历史搜索记录失败', e);
    }
  },

  /**
   * 点击历史搜索记录
   * @param {Object} e - 事件对象
   */
  onHistoryItemTap: function (e) {
    const keyword = e.currentTarget.dataset.keyword;
    if (keyword) {
      this.setData({ searchKeyword: keyword });
      // 保存到历史记录（移动到最前面）
      this.saveSearchHistory(keyword);
      // 隐藏历史记录面板
      this.setData({ showSearchHistory: false });
      // 执行搜索跳转
      app.globalData.searchKeyword = keyword;
      wx.switchTab({
        url: '/pages/service/service'
      });
    }
  },

  /**
   * 删除单条历史搜索记录
   * @param {Object} e - 事件对象
   */
  onDeleteHistoryItem: function (e) {
    // 阻止事件冒泡，避免触发搜索
    const keyword = e.currentTarget.dataset.keyword;
    if (!keyword) return;

    let history = this.data.searchHistory.filter(item => item !== keyword);

    this.setData({ searchHistory: history });

    // 如果历史记录为空，隐藏面板
    if (history.length === 0) {
      this.setData({ showSearchHistory: false });
    }

    // 保存到本地存储
    try {
      wx.setStorageSync(this.data.historyStorageKey, history);
    } catch (e) {
      console.error('保存历史搜索记录失败', e);
    }
  },

  /**
   * 清空所有历史搜索记录
   */
  onClearAllHistory: function () {
    wx.showModal({
      title: '提示',
      content: '确定要清空所有搜索历史吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            searchHistory: [],
            showSearchHistory: false
          });
          try {
            wx.removeStorageSync(this.data.historyStorageKey);
          } catch (e) {
            console.error('清除历史搜索记录失败', e);
          }
        }
      }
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
