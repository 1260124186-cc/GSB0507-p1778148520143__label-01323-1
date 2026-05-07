/**
 * 资讯详情页 - news.js
 * @description 展示校园资讯详情内容
 */
Page({
  data: {
    pageLoaded: false,
    newsDetail: null
  },

  /**
   * 生命周期函数--监听页面加载
   * @param {Object} options - 页面参数，包含资讯ID
   */
  onLoad: function (options) {
    const newsId = options.id || '1';
    this.loadNewsDetail(newsId);
    
    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 加载资讯详情
   * @param {String} newsId - 资讯ID
   */
  loadNewsDetail: function (newsId) {
    // 模拟资讯数据
    const newsData = {
      '1': {
        id: 1,
        title: '关于期末考试安排的通知',
        type: '教务通知',
        date: '2024-12-20',
        author: '教务处',
        views: 1256,
        content: `各学院、各位同学：

根据学校教学安排，现将2024-2025学年第一学期期末考试相关事项通知如下：

一、考试时间
期末考试定于2025年1月6日至1月17日进行。

二、考试安排
1. 公共课考试由教务处统一安排，专业课考试由各学院自行组织。
2. 考试具体时间、地点请登录教务系统查询。
3. 请同学们提前15分钟到达考场，携带学生证和身份证。

三、注意事项
1. 诚信考试，严禁作弊。
2. 手机等电子设备须关机放置指定位置。
3. 如有特殊情况需缓考，请提前办理相关手续。

祝同学们考试顺利！

教务处
2024年12月20日`
      },
      '2': {
        id: 2,
        title: '图书馆延长开放时间公告',
        type: '图书馆',
        date: '2024-12-19',
        author: '图书馆',
        views: 892,
        content: `各位读者：

为满足期末复习需求，图书馆将延长开放时间，具体安排如下：

一、延长时间
2024年12月23日至2025年1月17日

二、开放时间调整
1. 主馆阅览室：7:00 - 23:00
2. 自习室：6:30 - 23:30
3. 电子阅览室：8:00 - 22:00

三、温馨提示
1. 请保持安静，营造良好学习氛围。
2. 座位有限，请勿占座。
3. 注意个人物品安全。

图书馆
2024年12月19日`
      },
      '3': {
        id: 3,
        title: '寒假宿舍留校申请开始',
        type: '学生处',
        date: '2024-12-18',
        author: '学生处',
        views: 654,
        content: `各位同学：

2025年寒假留校住宿申请现已开始，请有需要的同学按以下流程办理：

一、申请时间
2024年12月18日至12月30日

二、申请条件
1. 因学业、科研需要留校的学生
2. 因实习、就业面试需要留校的学生
3. 其他特殊原因需留校的学生

三、申请流程
1. 登录学生服务系统提交申请
2. 辅导员审核
3. 学院审批
4. 学生处备案

四、注意事项
留校期间请遵守学校管理规定，注意人身和财产安全。

学生处
2024年12月18日`
      }
    };
    
    const detail = newsData[newsId] || newsData['1'];
    this.setData({ newsDetail: detail });
    
    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: detail.title.length > 10 ? detail.title.substring(0, 10) + '...' : detail.title
    });
  }
});
