/**
 * 服务页 - service.js
 * @description 校园服务中心，包含各类服务功能入口和失物招领表单
 */
const app = getApp();

Page({
  /**
   * 页面初始数据
   */
  data: {
    // 页面加载状态
    pageLoaded: false,

    // 搜索相关
    searchKeyword: '',
    isSearching: false,
    searchResults: [],

    // 服务分类数据（题目要求：图书借阅、报修申请、失物招领）
    serviceCategories: [
      {
        id: 1,
        name: '校园服务',
        services: [
          { id: 11, name: '图书借阅', emoji: '📚', url: '/pages/book/book', desc: '在线预约借书' },
          { id: 21, name: '报修申请', emoji: '🔧', url: '/pages/repair/repair', desc: '宿舍报修' },
          { id: 22, name: '失物招领', emoji: '🔍', url: '/pages/lostfound/lostfound', desc: '查看失物信息' }
        ]
      }
    ],

    // 失物招领表单数据
    lostFormData: {
      itemName: '',
      lostLocation: '',
      contactPhone: '',
      description: ''
    },

    // 丢失地点选项
    locationOptions: ['教学楼', '图书馆', '食堂', '宿舍区', '操场', '其他'],
    locationIndex: null,

    // 表单提交状态
    isSubmitting: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function () {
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
      this.getTabBar().setData({ selected: 1 });
    }

    // 延迟检查搜索关键词，确保页面切换完成
    setTimeout(() => {
      if (app.globalData.searchKeyword) {
        const keyword = app.globalData.searchKeyword;
        // 清除全局搜索关键词
        app.globalData.searchKeyword = '';
        // 设置关键词并执行搜索
        this.setData({ searchKeyword: keyword });
        this.doSearch(keyword);
      }
    }, 100);
  },

  /**
   * 搜索输入事件
   * @param {Object} e - 输入事件对象
   */
  onSearchInput: function (e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });

    if (!keyword.trim()) {
      this.setData({ isSearching: false, searchResults: [] });
    }
  },

  /**
   * 执行搜索
   * @param {String|Object} keyword - 搜索关键词或事件对象（可选，默认使用data中的）
   * @description 根据关键词过滤匹配的服务项
   */
  doSearch: function (keyword) {
    let targetKeyword = keyword;

    // 如果传入的是事件对象，使用 data 中的 searchKeyword
    if (typeof targetKeyword !== 'string') {
      targetKeyword = this.data.searchKeyword;
    }

    // 确保是字符串
    targetKeyword = String(targetKeyword || '');
    const searchWord = targetKeyword.trim().toLowerCase();

    if (!searchWord) {
      this.setData({ isSearching: false, searchResults: [] });
      return;
    }

    // 从所有服务分类中筛选匹配的服务
    const allServices = [];
    this.data.serviceCategories.forEach(category => {
      category.services.forEach(service => {
        // 匹配服务名称或描述
        if (service.name.toLowerCase().includes(searchWord) ||
            service.desc.toLowerCase().includes(searchWord)) {
          allServices.push({
            ...service,
            categoryName: category.name
          });
        }
      });
    });

    this.setData({
      isSearching: true,
      searchResults: allServices
    });

    if (allServices.length === 0) {
      wx.showToast({
        title: '未找到相关服务',
        icon: 'none'
      });
    }
  },

  /**
   * 清除搜索
   */
  clearSearch: function () {
    this.setData({
      searchKeyword: '',
      isSearching: false,
      searchResults: []
    });
  },

  /**
   * 服务项点击事件
   * @param {Object} e - 事件对象，包含服务URL
   * @description 点击按钮跳转至对应功能详情页，带缩放反馈
   */
  onServiceTap: function (e) {
    // 检查登录状态
    if (!app.checkLogin()) return;

    const url = e.currentTarget.dataset.url;
    const name = e.currentTarget.dataset.name;

    if (url) {
      wx.navigateTo({ url });
    } else {
      wx.showToast({
        title: `${name}功能开发中`,
        icon: 'none'
      });
    }
  },

  /**
   * 物品名称输入
   * @param {Object} e - 输入事件对象
   */
  onItemNameInput: function (e) {
    this.setData({
      'lostFormData.itemName': e.detail.value
    });
  },

  /**
   * 选择丢失地点
   * @param {Object} e - 选择器事件对象
   */
  onLocationChange: function (e) {
    const index = e.detail.value;
    this.setData({
      locationIndex: index,
      'lostFormData.lostLocation': this.data.locationOptions[index]
    });
  },

  /**
   * 联系电话输入
   * @param {Object} e - 输入事件对象
   */
  onPhoneInput: function (e) {
    this.setData({
      'lostFormData.contactPhone': e.detail.value
    });
  },

  /**
   * 详细描述输入
   * @param {Object} e - 输入事件对象
   */
  onDescInput: function (e) {
    this.setData({
      'lostFormData.description': e.detail.value
    });
  },

  /**
   * 提交失物招领表单
   * @description 验证表单数据并提交，提交成功弹出提示
   */
  submitLostForm: function () {
    // 检查登录状态
    if (!app.checkLogin()) return;

    const { itemName, lostLocation, contactPhone, description } = this.data.lostFormData;

    // 表单验证
    if (!itemName.trim()) {
      wx.showToast({ title: '请输入物品名称', icon: 'none' });
      return;
    }

    if (!lostLocation) {
      wx.showToast({ title: '请选择丢失地点', icon: 'none' });
      return;
    }

    if (!contactPhone.trim()) {
      wx.showToast({ title: '请输入联系电话', icon: 'none' });
      return;
    }

    // 验证手机号格式
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(contactPhone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    // 开始提交
    this.setData({ isSubmitting: true });

    // 模拟提交请求
    setTimeout(() => {
      this.setData({ isSubmitting: false });

      // 生成新的失物信息记录
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const maskedPhone = contactPhone.substring(0, 3) + '****' + contactPhone.substring(7);

      const newItem = {
        id: Date.now(),
        itemName: itemName,
        location: lostLocation,
        date: dateStr,
        description: description || '暂无详细描述',
        contact: maskedPhone
      };

      // 添加到全局数据中，用于同步到失物招领列表页面
      app.globalData.newLostItems = app.globalData.newLostItems || [];
      app.globalData.newLostItems.push(newItem);

      // 提交成功提示
      wx.showModal({
        title: '提交成功',
        content: '您的失物招领信息已发布，请保持电话畅通！',
        showCancel: true,
        cancelText: '继续发布',
        confirmText: '查看列表',
        confirmColor: '#4A90E2',
        success: (res) => {
          // 清空表单
          this.setData({
            lostFormData: {
              itemName: '',
              lostLocation: '',
              contactPhone: '',
              description: ''
            },
            locationIndex: null
          });

          // 用户点击查看列表则跳转
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/lostfound/lostfound'
            });
          }
        }
      });
    }, 1500);
  },

  /**
   * 重置表单
   */
  resetForm: function () {
    this.setData({
      lostFormData: {
        itemName: '',
        lostLocation: '',
        contactPhone: '',
        description: ''
      },
      locationIndex: null
    });
  }
});
