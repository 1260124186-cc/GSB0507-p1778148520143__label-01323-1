/**
 * 帮助中心 - help.js
 * @description 常见问题和使用帮助
 */
Page({
  data: {
    pageLoaded: false,
    // FAQ列表
    faqList: [
      {
        id: 1,
        question: '如何借阅图书？',
        answer: '进入首页或服务页，点击"图书借阅"，搜索您想借阅的图书，确认后即可完成预约。取书时请携带校园卡到图书馆前台办理。',
        expanded: false
      },
      {
        id: 2,
        question: '报修申请后多久能处理？',
        answer: '一般报修申请提交后，工作人员会在24小时内响应。紧急问题（如水电故障）会优先处理。您可以在"我的报修"中查看处理进度。',
        expanded: false
      },
      {
        id: 3,
        question: '如何发布失物招领信息？',
        answer: '进入服务页，在"失物招领发布"区域填写物品信息、丢失地点和联系方式，点击提交即可。信息审核通过后会在平台展示。',
        expanded: false
      },
      {
        id: 4,
        question: '校园卡余额如何充值？',
        answer: '目前支持线下充值，请前往校园一卡通服务中心或自助充值机进行充值。线上充值功能即将上线，敬请期待。',
        expanded: false
      },
      {
        id: 5,
        question: '如何修改个人信息？',
        answer: '个人信息与学校教务系统同步，如需修改请联系所在学院教务办公室或学生处。',
        expanded: false
      },
      {
        id: 6,
        question: '遇到问题如何反馈？',
        answer: '您可以在"个人中心-意见反馈"中提交问题描述，我们会尽快处理。也可发送邮件至campus-service@university.edu.cn。',
        expanded: false
      }
    ]
  },

  onLoad: function () {
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 切换FAQ展开/收起
   * @param {Object} e - 事件对象
   */
  toggleFaq: function (e) {
    const id = e.currentTarget.dataset.id;
    const faqList = this.data.faqList.map(item => {
      if (item.id === id) {
        return { ...item, expanded: !item.expanded };
      }
      return item;
    });
    this.setData({ faqList });
  },

  /**
   * 联系客服
   */
  contactService: function () {
    wx.showModal({
      title: '联系客服',
      content: '客服邮箱：campus-service@university.edu.cn\n服务时间：工作日 9:00-17:00',
      showCancel: false,
      confirmText: '知道了'
    });
  }
});
