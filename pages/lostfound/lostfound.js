/**
 * 失物招领 - lostfound.js
 * @description 失物招领列表和详情页面
 */
const app = getApp();

Page({
  data: {
    currentTab: 0,  // 0: 寻物启事, 1: 失物招领
    
    // 寻物启事列表
    lostList: [
      {
        id: 1,
        itemName: '黑色钱包',
        location: '图书馆一楼',
        date: '2024-12-19',
        description: '黑色皮质钱包，内有身份证和校园卡',
        contact: '138****5678',
        avatar: '/images/avatar.png'
      },
      {
        id: 2,
        itemName: 'AirPods Pro耳机',
        location: '食堂二楼',
        date: '2024-12-18',
        description: '白色耳机盒，有划痕标记',
        contact: '139****1234',
        avatar: '/images/avatar.png'
      }
    ],
    
    // 失物招领列表
    foundList: [
      {
        id: 1,
        itemName: '校园卡一张',
        location: '教学楼A座',
        date: '2024-12-20',
        description: '拾获校园卡一张，卡号2024开头',
        contact: '校园服务中心',
        avatar: '/images/avatar.png'
      },
      {
        id: 2,
        itemName: '雨伞',
        location: '操场看台',
        date: '2024-12-19',
        description: '蓝色折叠伞，请失主联系领取',
        contact: '体育馆值班室',
        avatar: '/images/avatar.png'
      },
      {
        id: 3,
        itemName: 'U盘',
        location: '计算机机房',
        date: '2024-12-18',
        description: '金士顿32GB U盘，内有课件资料',
        contact: '机房管理员',
        avatar: '/images/avatar.png'
      }
    ]
  },

  onLoad: function () {
    // 页面初始化
  },

  /**
   * 页面显示时同步新发布的信息
   */
  onShow: function () {
    let hasNewData = false;
    let newTab = this.data.currentTab;
    
    // 检查是否有新发布的寻物启事
    if (app.globalData.newLostItems && app.globalData.newLostItems.length > 0) {
      const newItems = app.globalData.newLostItems;
      const updatedLostList = [...newItems, ...this.data.lostList];
      this.setData({ lostList: updatedLostList });
      app.globalData.newLostItems = [];
      hasNewData = true;
      newTab = 0;
    }
    
    // 检查是否有新发布的失物招领
    if (app.globalData.newFoundItems && app.globalData.newFoundItems.length > 0) {
      const newItems = app.globalData.newFoundItems;
      const updatedFoundList = [...newItems, ...this.data.foundList];
      this.setData({ foundList: updatedFoundList });
      app.globalData.newFoundItems = [];
      hasNewData = true;
      newTab = 1;
    }
    
    if (hasNewData) {
      this.setData({ currentTab: newTab });
      wx.showToast({
        title: '已同步新发布信息',
        icon: 'success'
      });
    }
  },

  /**
   * 切换Tab
   */
  switchTab: function (e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
  },

  /**
   * 查看详情
   * @param {Object} e - 事件对象，包含物品ID和类型
   */
  viewDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    const type = e.currentTarget.dataset.type;
    
    // 根据类型从对应列表中查找物品
    const list = type === 'lost' ? this.data.lostList : this.data.foundList;
    const item = list.find(i => i.id === id);
    
    if (!item) {
      wx.showToast({ title: '信息不存在', icon: 'none' });
      return;
    }
    
    // 显示详情弹窗
    wx.showModal({
      title: item.itemName,
      content: `${type === 'lost' ? '丢失' : '拾取'}地点：${item.location}\n\n描述：${item.description}\n\n联系方式：${item.contact}\n\n发布日期：${item.date}`,
      showCancel: true,
      cancelText: '关闭',
      confirmText: '复制联系方式',
      confirmColor: '#4A90E2',
      success: (res) => {
        if (res.confirm) {
          wx.setClipboardData({
            data: item.contact,
            success: () => {
              wx.showToast({
                title: '已复制联系方式',
                icon: 'success'
              });
            }
          });
        }
      }
    });
  },

  /**
   * 发布寻物/招领
   */
  goPublish: function () {
    // 检查登录状态
    if (!app.checkLogin()) return;
    
    // 根据当前tab跳转到对应的发布类型
    wx.navigateTo({
      url: `/pages/lostpublish/lostpublish?type=${this.data.currentTab}`
    });
  }
});
