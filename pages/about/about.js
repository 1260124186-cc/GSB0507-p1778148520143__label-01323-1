/**
 * 关于我们 - about.js
 * @description 展示小程序和开发团队信息
 */
Page({
  data: {
    pageLoaded: false,
    // 版本信息
    version: '1.0.0',
    // 团队信息
    teamInfo: {
      name: '校园服务开发团队',
      description: '致力于为广大师生提供便捷的校园数字化服务',
      email: 'campus-service@university.edu.cn'
    },
    // 功能特色
    features: [
      { icon: '📚', title: '图书借阅', desc: '在线预约、续借图书' },
      { icon: '🔧', title: '报修申请', desc: '一键报修，进度可查' },
      { icon: '📦', title: '失物招领', desc: '帮助失物找到主人' },
      { icon: '💳', title: '校园卡服务', desc: '余额查询、充值服务' }
    ]
  },

  onLoad: function () {
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 复制邮箱
   */
  copyEmail: function () {
    wx.setClipboardData({
      data: this.data.teamInfo.email,
      success: () => {
        wx.showToast({
          title: '邮箱已复制',
          icon: 'success'
        });
      }
    });
  }
});
