/**
 * 图书借阅 - book.js
 * @description 图书搜索和借阅功能页面
 */
const app = getApp();

Page({
  data: {
    pageLoaded: false,
    searchKeyword: '',
    // 图书列表数据（使用对应主题的图书封面）
    bookList: [
      {
        id: 1,
        title: '数据结构与算法分析',
        author: 'Mark Allen Weiss',
        publisher: '机械工业出版社',
        coverColor: '#4A90E2',
        coverText: '数据结构',
        location: 'A区3楼-计算机类',
        status: 'available',
        stock: 5
      },
      {
        id: 2,
        title: '计算机网络（第7版）',
        author: '谢希仁',
        publisher: '电子工业出版社',
        coverColor: '#5CB85C',
        coverText: '计算机网络',
        location: 'A区3楼-计算机类',
        status: 'available',
        stock: 3
      },
      {
        id: 3,
        title: '深入理解计算机系统',
        author: 'Randal E.Bryant',
        publisher: '机械工业出版社',
        coverColor: '#F0AD4E',
        coverText: '计算机系统',
        location: 'A区3楼-计算机类',
        status: 'borrowed',
        stock: 0
      },
      {
        id: 4,
        title: '人工智能导论',
        author: 'Stuart Russell',
        publisher: '清华大学出版社',
        coverColor: '#D9534F',
        coverText: '人工智能',
        location: 'A区3楼-计算机类',
        status: 'available',
        stock: 2
      }
    ],
    // 筛选后的图书列表
    filteredBooks: []
  },

  onLoad: function () {
    this.setData({
      filteredBooks: this.data.bookList
    });

    setTimeout(() => {
      this.setData({ pageLoaded: true });
    }, 100);
  },

  /**
   * 搜索输入
   */
  onSearchInput: function (e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });
    this.filterBooks(keyword);
  },

  /**
   * 筛选图书
   * @param {String} keyword - 搜索关键词
   */
  filterBooks: function (keyword) {
    if (!keyword.trim()) {
      this.setData({ filteredBooks: this.data.bookList });
      return;
    }

    const filtered = this.data.bookList.filter(book => {
      return book.title.includes(keyword) ||
             book.author.includes(keyword);
    });

    this.setData({ filteredBooks: filtered });
  },

  /**
   * 借阅图书
   * @param {Object} e - 事件对象
   */
  borrowBook: function (e) {
    // 检查登录状态
    if (!app.checkLogin()) return;
    
    // 确保id类型一致（转为数字比较）
    const bookId = Number(e.currentTarget.dataset.id);
    const book = this.data.filteredBooks.find(b => b.id === bookId);

    if (!book) {
      wx.showToast({ title: '图书不存在', icon: 'none' });
      return;
    }

    // 自己借的书不能再操作
    if (book.status === 'myBorrowed') {
      wx.showToast({ title: '您已借阅此书', icon: 'none' });
      return;
    }

    // 已预约的书不能再操作
    if (book.status === 'reserved') {
      wx.showToast({ title: '您已预约此书', icon: 'none' });
      return;
    }

    if (book.status === 'borrowed') {
      // 他人借出的书显示预约确认
      wx.showModal({
        title: '确认预约',
        content: `《${book.title}》暂时已借出，确定要预约吗？`,
        confirmText: '预约',
        confirmColor: '#4A90E2',
        success: (res) => {
          if (res.confirm) {
            // 更新为已预约状态
            this.updateBookStatus(bookId, 'reserved');
            
            wx.showToast({
              title: '预约成功',
              icon: 'success'
            });
          }
        }
      });
      return;
    }

    wx.showModal({
      title: '确认借阅',
      content: `确定要借阅《${book.title}》吗？`,
      confirmText: '借阅',
      confirmColor: '#4A90E2',
      success: (res) => {
        if (res.confirm) {
          // 更新图书状态为自己借阅
          this.updateBookStatus(bookId, 'myBorrowed');
          
          wx.showToast({
            title: '借阅成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 更新图书状态
   * @param {Number} bookId - 图书ID
   * @param {String} newStatus - 新状态
   */
  updateBookStatus: function (bookId, newStatus) {
    // 更新bookList中的状态
    const bookList = this.data.bookList.map(book => {
      if (book.id === bookId) {
        return {
          ...book,
          status: newStatus,
          stock: newStatus === 'borrowed' ? 0 : book.stock
        };
      }
      return book;
    });

    // 更新filteredBooks中的状态
    const filteredBooks = this.data.filteredBooks.map(book => {
      if (book.id === bookId) {
        return {
          ...book,
          status: newStatus,
          stock: newStatus === 'borrowed' ? 0 : book.stock
        };
      }
      return book;
    });

    this.setData({
      bookList: bookList,
      filteredBooks: filteredBooks
    });
  }
});
