/**
 * 个人中心 - mine.js
 * @description 展示用户信息、校园卡余额、待办事项及常用链接
 */
const app = getApp();

Page({
  /**
   * 页面初始数据
   */
  data: {
    // 页面加载状态
    pageLoaded: false,
    
    // 登录状态
    isLoggedIn: false,
    
    // 数据加载状态
    isLoading: true,
    
    // 用户信息
    userInfo: null,
    
    // 设置菜单（题目要求：关于我们、帮助中心）
    settingList: [
      {
        id: 1,
        title: '关于我们',
        emoji: 'ℹ️',
        url: '/pages/about/about'
      },
      {
        id: 2,
        title: '帮助中心',
        emoji: '❓',
        url: '/pages/help/help'
      }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function () {
    // 延迟触发入场动画
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    // 设置tabBar选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
    }
    
    // 每次显示页面时检查登录状态
    this.loadUserData();
  },

  /**
   * 加载用户数据
   * @description 从全局数据获取用户信息
   */
  loadUserData: function () {
    const isLoggedIn = app.globalData.isLoggedIn;
    const userInfo = app.globalData.userInfo;
    
    this.setData({
      isLoggedIn: isLoggedIn,
      userInfo: userInfo,
      isLoading: false
    });
  },

  /**
   * 刷新用户数据
   */
  refreshData: function () {
    if (!app.globalData.isLoggedIn) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    this.setData({ isLoading: true });
    setTimeout(() => {
      this.loadUserData();
    }, 500);
  },

  /**
   * 跳转登录页
   */
  goLogin: function () {
    wx.navigateTo({
      url: '/pages/login/login'
    });
  },

  /**
   * 退出登录
   */
  doLogout: function () {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      confirmText: '退出',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.logout();
          this.loadUserData();
          wx.showToast({ title: '已退出登录', icon: 'success' });
        }
      }
    });
  },

  /**
   * 切换待办事项状态
   * @param {Object} e - 事件对象，包含待办事项ID
   */
  toggleTodoStatus: function (e) {
    const todoId = e.currentTarget.dataset.id;
    const userInfo = this.data.userInfo;
    
    // 更新待办事项状态
    const todoList = userInfo.todoList.map(item => {
      if (item.id === todoId) {
        return { ...item, done: !item.done };
      }
      return item;
    });
    
    this.setData({
      'userInfo.todoList': todoList
    });
    
    // 同步更新全局数据
    app.globalData.userInfo.todoList = todoList;
  },

  /**
   * 菜单项点击
   * @param {Object} e - 事件对象，包含跳转URL
   */
  onMenuTap: function (e) {
    // 检查登录状态
    if (!app.checkLogin()) return;
    
    const url = e.currentTarget.dataset.url;
    const title = e.currentTarget.dataset.title;
    
    if (url) {
      wx.navigateTo({ url });
    } else {
      wx.showToast({
        title: `${title}功能开发中`,
        icon: 'none'
      });
    }
  },

  /**
   * 链接跳转
   * @param {Object} e - 事件对象
   * @description 点击跳转至对应说明页面
   */
  onLinkTap: function (e) {
    const url = e.currentTarget.dataset.url;
    const title = e.currentTarget.dataset.title;
    
    if (url) {
      wx.navigateTo({ url });
    } else {
      wx.showToast({
        title: `${title}功能开发中`,
        icon: 'none'
      });
    }
  },

  /**
   * 充值功能
   */
  onRecharge: function () {
    wx.showToast({
      title: '充值功能开发中',
      icon: 'none'
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function () {
    this.loadUserData();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});
