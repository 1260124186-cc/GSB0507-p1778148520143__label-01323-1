/**
 * 报修申请 - repair.js
 * @description 宿舍报修申请功能页面
 */
const app = getApp();

Page({
  data: {
    pageLoaded: false,
    
    // 报修类型选项
    repairTypes: ['水电维修', '门窗维修', '家具维修', '网络故障', '空调维修', '其他'],
    typeIndex: null,
    
    // 表单数据
    formData: {
      type: '',
      location: '',
      description: '',
      phone: ''
    },
    
    // 我的报修记录
    repairRecords: [
      {
        id: 1,
        type: '水电维修',
        location: '5号楼302室',
        status: 'processing',
        statusText: '处理中',
        date: '2024-12-18',
        description: '洗手间水龙头漏水'
      },
      {
        id: 2,
        type: '网络故障',
        location: '5号楼302室',
        status: 'completed',
        statusText: '已完成',
        date: '2024-12-15',
        description: '宿舍WiFi无法连接'
      }
    ],
    
    isSubmitting: false,
    currentTab: 0  // 0: 提交报修, 1: 我的报修
  },

  onLoad: function () {
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 切换Tab
   */
  switchTab: function (e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
  },

  /**
   * 选择报修类型
   */
  onTypeChange: function (e) {
    const index = e.detail.value;
    this.setData({
      typeIndex: index,
      'formData.type': this.data.repairTypes[index]
    });
  },

  /**
   * 位置输入
   */
  onLocationInput: function (e) {
    this.setData({
      'formData.location': e.detail.value
    });
  },

  /**
   * 问题描述输入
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
   * 提交报修申请
   * @description 验证表单并提交报修请求
   */
  submitRepairForm: function () {
    // 检查登录状态
    if (!app.checkLogin()) return;
    
    const { type, location, description, phone } = this.data.formData;
    
    // 表单验证
    if (!type) {
      wx.showToast({ title: '请选择报修类型', icon: 'none' });
      return;
    }
    
    if (!location.trim()) {
      wx.showToast({ title: '请输入报修位置', icon: 'none' });
      return;
    }
    
    if (!description.trim()) {
      wx.showToast({ title: '请描述问题', icon: 'none' });
      return;
    }
    
    if (!phone.trim()) {
      wx.showToast({ title: '请输入联系电话', icon: 'none' });
      return;
    }
    
    // 验证手机号
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    
    this.setData({ isSubmitting: true });
    
    // 模拟提交
    setTimeout(() => {
      this.setData({ isSubmitting: false });
      
      // 生成新的报修记录
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const newRecord = {
        id: Date.now(),
        type: type,
        location: location,
        status: 'pending',
        statusText: '待处理',
        date: dateStr,
        description: description
      };
      
      // 将新记录添加到报修记录列表最前面
      const updatedRecords = [newRecord, ...this.data.repairRecords];
      
      wx.showModal({
        title: '提交成功',
        content: '您的报修申请已提交，工作人员将在24小时内响应。',
        showCancel: false,
        confirmText: '查看记录',
        confirmColor: '#4A90E2',
        success: () => {
          // 更新报修记录并切换到"我的报修"tab
          this.setData({
            repairRecords: updatedRecords,
            formData: { type: '', location: '', description: '', phone: '' },
            typeIndex: null,
            currentTab: 1  // 切换到"我的报修"tab
          });
        }
      });
    }, 1500);
  }
});
