/**
 * 登录页 - login.js
 * @description 微信一键登录功能
 */
const app = getApp();

Page({
  data: {
    pageLoaded: false,
    isLogging: false
  },

  onLoad: function () {
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 微信一键登录
   * @description 获取微信用户信息并登录
   */
  doWxLogin: function () {
    this.setData({ isLogging: true });
    
    // 调用微信登录
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        console.log('获取用户信息成功', res);
        
        // 模拟登录成功，设置用户信息
        const wxUserInfo = res.userInfo;
        const userInfo = {
          nickName: wxUserInfo.nickName || '微信用户',
          avatarUrl: wxUserInfo.avatarUrl || '/images/avatar.png',
          studentId: '2024001234',
          college: '计算机科学与技术学院',
          cardBalance: 128.50,
          todoList: [
            { id: 1, title: '周三下午2点图书馆还书', done: false },
            { id: 2, title: '提交课程设计报告', done: false },
            { id: 3, title: '缴纳宿舍电费', done: true }
          ]
        };
        
        // 保存登录状态
        wx.setStorageSync('isLoggedIn', true);
        wx.setStorageSync('userInfo', userInfo);
        
        app.globalData.isLoggedIn = true;
        app.globalData.userInfo = userInfo;
        
        this.setData({ isLogging: false });
        
        wx.showToast({
          title: '登录成功',
          icon: 'success',
          duration: 1500,
          success: () => {
            setTimeout(() => {
              // 登录成功后返回上一页或首页
              const pages = getCurrentPages();
              if (pages.length > 1) {
                wx.navigateBack();
              } else {
                wx.switchTab({ url: '/pages/index/index' });
              }
            }, 1500);
          }
        });
      },
      fail: (err) => {
        console.log('获取用户信息失败', err);
        this.setData({ isLogging: false });
        
        // 用户拒绝授权时，使用模拟登录
        if (err.errMsg.indexOf('cancel') > -1 || err.errMsg.indexOf('deny') > -1) {
          this.doMockLogin();
        } else {
          wx.showToast({
            title: '登录失败，请重试',
            icon: 'none'
          });
        }
      }
    });
  },

  /**
   * 模拟登录（用于开发测试或用户拒绝授权时）
   */
  doMockLogin: function () {
    wx.showModal({
      title: '提示',
      content: '您未授权微信登录，是否使用测试账号登录？',
      confirmText: '使用测试账号',
      confirmColor: '#4A90E2',
      success: (res) => {
        if (res.confirm) {
          this.setData({ isLogging: true });
          
          setTimeout(() => {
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
            
            wx.setStorageSync('isLoggedIn', true);
            wx.setStorageSync('userInfo', userInfo);
            
            app.globalData.isLoggedIn = true;
            app.globalData.userInfo = userInfo;
            
            this.setData({ isLogging: false });
            
            wx.showToast({
              title: '登录成功',
              icon: 'success',
              duration: 1500,
              success: () => {
                setTimeout(() => {
                  const pages = getCurrentPages();
                  if (pages.length > 1) {
                    wx.navigateBack();
                  } else {
                    wx.switchTab({ url: '/pages/index/index' });
                  }
                }, 1500);
              }
            });
          }, 800);
        }
      }
    });
  },

  /**
   * 显示用户协议
   */
  showUserAgreement: function () {
    wx.showModal({
      title: '用户协议',
      content: '欢迎使用校园服务小程序！\n\n1. 本小程序为校园师生提供便捷的校园生活服务。\n\n2. 用户需如实填写个人信息，不得发布虚假内容。\n\n3. 用户应妥善保管账号信息，对账号下的所有行为负责。\n\n4. 禁止利用本小程序从事任何违法违规活动。\n\n5. 本小程序保留对服务内容进行调整的权利。',
      showCancel: false,
      confirmText: '我知道了',
      confirmColor: '#4A90E2'
    });
  },

  /**
   * 显示隐私政策
   */
  showPrivacyPolicy: function () {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私保护！\n\n1. 信息收集：我们收集您的昵称、头像等基本信息，用于提供个性化服务。\n\n2. 信息使用：您的信息仅用于本小程序服务，不会泄露给第三方。\n\n3. 信息安全：我们采取技术措施保护您的个人信息安全。\n\n4. 信息删除：您可随时退出登录，清除本地存储的个人信息。\n\n5. 如有疑问，请联系校园服务中心。',
      showCancel: false,
      confirmText: '我知道了',
      confirmColor: '#4A90E2'
    });
  }
});
