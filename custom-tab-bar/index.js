/**
 * 自定义tabBar组件
 * 解决页面跳转时tabBar延迟隐藏的问题
 */
Component({
  data: {
    selected: 0,
    color: "#999999",
    selectedColor: "#4A90E2",
    list: [
      {
        pagePath: "/pages/index/index",
        text: "首页",
        iconPath: "/images/icon-home.png",
        selectedIconPath: "/images/icon-home-active.png"
      },
      {
        pagePath: "/pages/service/service",
        text: "服务",
        iconPath: "/images/icon-service.png",
        selectedIconPath: "/images/icon-service-active.png"
      },
      {
        pagePath: "/pages/mine/mine",
        text: "我的",
        iconPath: "/images/icon-mine.png",
        selectedIconPath: "/images/icon-mine-active.png"
      }
    ]
  },

  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset;
      const url = data.path;
      wx.switchTab({ url });
    }
  }
});
