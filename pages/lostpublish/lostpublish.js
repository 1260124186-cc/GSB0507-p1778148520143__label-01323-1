/**
 * 失物信息发布 - lostpublish.js
 * @description 发布寻物启事或失物招领
 */
const app = getApp();

Page({
  data: {
    pageLoaded: false,
    currentType: 0,  // 0: 寻物启事, 1: 失物招领
    typeOptions: ['寻物启事', '失物招领'],
    
    // 表单数据
    formData: {
      itemName: '',
      location: '',
      description: '',
      phone: ''
    },
    
    // 地点选项
    locationOptions: ['教学楼', '图书馆', '食堂', '宿舍区', '操场', '体育馆', '实验楼', '其他'],
    locationIndex: null,
    
    isSubmitting: false
  },

  onLoad: function (options) {
    // 如果传入了type参数，设置初始类型
    if (options.type) {
      this.setData({
        currentType: Number(options.type)
      });
    }
    
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 切换发布类型
   */
  switchType: function (e) {
    const type = Number(e.currentTarget.dataset.type);
    this.setData({ currentType: type });
  },

  /**
   * 物品名称输入
   */
  onItemNameInput: function (e) {
    this.setData({
      'formData.itemName': e.detail.value
    });
  },

  /**
   * 选择地点
   */
  onLocationChange: function (e) {
    const index = e.detail.value;
    this.setData({
      locationIndex: index,
      'formData.location': this.data.locationOptions[index]
    });
  },

  /**
   * 描述输入
   */
  onDescInput: function (e) {
    this.setData({
      'formData.description': e.detail.value
    });
  },

  /**
   * 联系电话输入
   */
  onPhoneInput: function (e) {
    this.setData({
      'formData.phone': e.detail.value
    });
  },

  /**
   * 提交表单
   */
  submitForm: function () {
    // 检查登录状态
    if (!app.checkLogin()) return;
    
    const { itemName, location, description, phone } = this.data.formData;

    // 表单验证
    if (!itemName.trim()) {
      wx.showToast({ title: '请输入物品名称', icon: 'none' });
      return;
    }

    if (!location) {
      wx.showToast({ title: '请选择地点', icon: 'none' });
      return;
    }

    if (!phone.trim()) {
      wx.showToast({ title: '请输入联系电话', icon: 'none' });
      return;
    }

    // 验证手机号格式
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    this.setData({ isSubmitting: true });

    // 模拟提交
    setTimeout(() => {
      this.setData({ isSubmitting: false });

      // 生成记录
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const maskedPhone = phone.substring(0, 3) + '****' + phone.substring(7);
      
      const newItem = {
        id: Date.now(),
        itemName: itemName,
        location: location,
        date: dateStr,
        description: description || '暂无详细描述',
        contact: maskedPhone
      };
      
      // 根据类型添加到对应的全局数据
      if (this.data.currentType === 0) {
        // 寻物启事
        app.globalData.newLostItems = app.globalData.newLostItems || [];
        app.globalData.newLostItems.push(newItem);
      } else {
        // 失物招领
        app.globalData.newFoundItems = app.globalData.newFoundItems || [];
        app.globalData.newFoundItems.push(newItem);
      }

      const typeText = this.data.currentType === 0 ? '寻物启事' : '失物招领';
      
      wx.showModal({
        title: '发布成功',
        content: `您的${typeText}已发布成功！`,
        showCancel: true,
        cancelText: '继续发布',
        confirmText: '返回服务',
        confirmColor: '#4A90E2',
        success: (res) => {
          if (res.confirm) {
            // 返回校园服务页面
            wx.switchTab({
              url: '/pages/service/service'
            });
          } else {
            // 重置表单
            this.setData({
              formData: {
                itemName: '',
                location: '',
                description: '',
                phone: ''
              },
              locationIndex: null
            });
          }
        }
      });
    }, 1500);
  },

  /**
   * 页面返回时跳转到服务页
   */
  onUnload: function () {
    // 页面卸载时不做特殊处理，使用默认返回逻辑
  }
});
