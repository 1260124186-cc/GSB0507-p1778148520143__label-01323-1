/**
 * 校园服务小程序 - 全局入口文件
 * @description 小程序启动时执行的初始化逻辑
 */
App({
  /**
   * 小程序启动时触发
   * 用于初始化全局数据和检查登录状态
   */
  onLaunch: function () {
    console.log('校园服务小程序启动');
    
    // 检查本地存储的登录状态
    this.checkLoginStatus();
  },

  /**
   * 检查登录状态
   * @description 从本地存储读取登录状态
   */
  checkLoginStatus: function () {
    const isLoggedIn = wx.getStorageSync('isLoggedIn');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (isLoggedIn && userInfo) {
      this.globalData.isLoggedIn = true;
      this.globalData.userInfo = userInfo;
    } else {
      this.globalData.isLoggedIn = false;
      this.globalData.userInfo = null;
    }
  },

  /**
   * 用户登录
   * @param {String} studentId - 学号
   * @param {String} password - 密码
   * @param {Function} callback - 登录回调
   */
  login: function (studentId, password, callback) {
    // 模拟登录验证（测试账号：学号 2024001234，密码 123456）
    if (studentId === '2024001234' && password === '123456') {
      const userInfo = {
        nickName: '张同学',
        avatarUrl: '/images/avatar.png',
        studentId: '2024001234',
        college: '计算机科学与技术学院',
        cardBalance: 128.50,
        todoList: [
          { id: 1, title: '周三下午2点图书馆还书', done: false },
          { id: 2, title: '提交课程设计报告', done: false },
          { id: 3, title: '缴纳宿舍电费', done: true }
        ]
      };
      
      // 保存登录状态到本地
      wx.setStorageSync('isLoggedIn', true);
      wx.setStorageSync('userInfo', userInfo);
      
      this.globalData.isLoggedIn = true;
      this.globalData.userInfo = userInfo;
      
      callback && callback(true, '登录成功');
    } else {
      callback && callback(false, '学号或密码错误');
    }
  },

  /**
   * 用户登出
   */
  logout: function () {
    wx.removeStorageSync('isLoggedIn');
    wx.removeStorageSync('userInfo');
    this.globalData.isLoggedIn = false;
    this.globalData.userInfo = null;
  },

  /**
   * 检查是否已登录，未登录则提示
   * @param {Boolean} showModal - 是否显示登录提示弹窗
   * @returns {Boolean} 是否已登录
   */
  checkLogin: function (showModal = true) {
    if (this.globalData.isLoggedIn) {
      return true;
    }
    
    if (showModal) {
      wx.showModal({
        title: '请先登录',
        content: '该功能需要登录后才能使用，是否前往登录？',
        confirmText: '去登录',
        confirmColor: '#4A90E2',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/login/login'
            });
          }
        }
      });
    }
    
    return false;
  },

  /**
   * 全局数据
   * @property {Boolean} isLoggedIn - 登录状态
   * @property {Object} userInfo - 用户信息
   * @property {String} themeColor - 主题色
   */
  globalData: {
    isLoggedIn: false,
    userInfo: null,
    searchKeyword: '',
    themeColor: '#4A90E2',  // 蓝色主题色
    secondaryColor: '#F5F6FA',  // 浅灰色辅助色
    // 新发布的信息（用于页面间数据同步）
    newLostItems: [],    // 寻物启事
    newFoundItems: []    // 失物招领
  }
});
