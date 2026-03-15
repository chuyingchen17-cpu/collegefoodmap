(function () {
  const { campuses, restaurants, presets } = window.APP_DATA;

  const OPERATIONS = {
    a1: { packagingFee: 2, deliveryFee: 3, discount: 4, pickup: "支持送宿舍，适合课间带走", trust: ["学生实拍多", "出餐快"], health: ["高碳水快乐餐"] },
    a2: { packagingFee: 3, deliveryFee: 4, discount: 5, pickup: "推荐堂食，雨天最受欢迎", trust: ["证照完整", "口味稳定"], health: ["热汤恢复系"] },
    a3: { packagingFee: 4, deliveryFee: 5, discount: 6, pickup: "更适合堂食，轻社交氛围强", trust: ["学生约会高频", "近30天有更新"], health: ["高热量快乐餐"] },
    a4: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "推荐自提，晚间更热闹", trust: ["夜宵稳定", "学生实拍多"], health: ["重辣"] },
    a5: { packagingFee: 3, deliveryFee: 4, discount: 5, pickup: "支持送图书馆侧门", trust: ["社恐友好", "堂食可见"], health: ["少油", "轻负担"] },
    a6: { packagingFee: 1, deliveryFee: 2, discount: 2, pickup: "夜市自提最快", trust: ["夜宵稳定", "价格透明"], health: ["高碳水快乐餐"] },
    p1: { packagingFee: 2, deliveryFee: 4, discount: 4, pickup: "支持送教学楼下", trust: ["学生实拍多", "口味稳定"], health: ["高蛋白"] },
    p2: { packagingFee: 3, deliveryFee: 4, discount: 6, pickup: "午间现做稍慢，适合轻食日", trust: ["证照完整", "女生收藏高"], health: ["轻食", "高蛋白"] },
    p3: { packagingFee: 4, deliveryFee: 5, discount: 7, pickup: "建议堂食，晚高峰需等位", trust: ["学生聚餐高频", "堂食氛围强"], health: ["高蛋白"] },
    p4: { packagingFee: 3, deliveryFee: 4, discount: 5, pickup: "送宿舍覆盖较好", trust: ["夜宵稳定", "价格透明"], health: ["高热量快乐餐"] },
    p5: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "适合赶课和月底节流", trust: ["出餐稳定", "学生月末首选"], health: ["高碳水快乐餐"] },
    p6: { packagingFee: 2, deliveryFee: 3, discount: 4, pickup: "深夜支持宿舍点单", trust: ["胃友好", "夜宵稳定"], health: ["清淡", "少油"] },
    r1: { packagingFee: 4, deliveryFee: 5, discount: 8, pickup: "聚餐建议堂食", trust: ["证照完整", "学生聚餐高频"], health: ["高蛋白", "重辣"] },
    r2: { packagingFee: 1, deliveryFee: 2, discount: 2, pickup: "早餐正门自提最快", trust: ["价格透明", "早餐稳定"], health: ["轻负担"] },
    r3: { packagingFee: 4, deliveryFee: 6, discount: 6, pickup: "建议堂食，适合庆祝小事", trust: ["约会友好", "近30天有更新"], health: ["轻负担"] },
    r4: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "宿舍门自提更方便", trust: ["夜宵稳定", "价格透明"], health: ["重辣"] },
    r5: { packagingFee: 3, deliveryFee: 4, discount: 5, pickup: "支持送图书馆侧门", trust: ["插座足", "学生学习高频"], health: ["轻食", "低油"] },
    r6: { packagingFee: 3, deliveryFee: 4, discount: 5, pickup: "夜里聚餐更有氛围", trust: ["夜宵稳定", "学生聚餐高频"], health: ["高蛋白"] },
    a7: { packagingFee: 1, deliveryFee: 2, discount: 2, pickup: "早高峰出餐最快", trust: ["价格透明", "早八稳定"], health: ["轻负担"] },
    a8: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "适合下午茶打卡", trust: ["拍照出片", "少女心"], health: ["轻食"] },
    p7: { packagingFee: 2, deliveryFee: 3, discount: 4, pickup: "深夜食堂支持外卖", trust: ["深夜营业", "加班友好"], health: ["治愈系"] },
    p8: { packagingFee: 1, deliveryFee: 1, discount: 0, pickup: "食堂自取最快", trust: ["最便宜", "选择多"], health: ["家常"] },
    p9: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "支持宿舍配送", trust: ["口味多", "追剧必备"], health: ["高热量快乐餐"] },
    r7: { packagingFee: 1, deliveryFee: 2, discount: 2, pickup: "早餐铺自提", trust: ["现包新鲜", "实惠"], health: ["轻负担"] },
    r8: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "支持送宿舍", trust: ["口味清爽", "配菜丰富"], health: ["轻食"] },
    r9: { packagingFee: 2, deliveryFee: 3, discount: 3, pickup: "支持宿舍配送", trust: ["菜新鲜", "可加辣"], health: ["重辣"] },
    r10: { packagingFee: 1, deliveryFee: 1, discount: 0, pickup: "24小时可取", trust: ["24小时", "应急首选"], health: ["轻负担"] },
  };

  const QUICK_TAGS = [
    { id: "quick", label: "下课快吃" },
    { id: "budget", label: "预算优先" },
    { id: "late", label: "夜宵" },
    { id: "group", label: "聚餐" },
  ];
  const ACTIVITY_STATUS_OPTIONS = [
    { id: "all", label: "全部" },
    { id: "live", label: "进行中" },
    { id: "ending", label: "今晚截止" },
    { id: "upcoming", label: "即将开始" },
  ];
  const RESULTS_PAGE_SIZE = 6;
  const LATEST_ACTIVITIES = buildLatestActivities();

  const state = {
    page: "recommend",
    selectedCampus: "all",
    budget: 35,
    walkingMinutes: 12,
    groupSize: 2,
    priceTier: "all",
    cuisine: "all",
    scenario: "all",
    sort: "recommended",
    searchQuery: "",
    filterDrawerOpen: false,
    filterDraft: null,
    openNow: true,
    reservations: false,
    waitlist: true,
    delivery: false,
    takeout: false,
    quickTag: "quick",
    selectedRestaurantId: restaurants[0].id,
    recommendDetailOpen: false,
    resultsPage: 1,
    rankingRestaurantId: restaurants[0].id,
    favorites: loadJson("campus-food-map:favorites", []),
    likes: loadJson("campus-food-map:likes", []),
    myReviews: loadJson("campus-food-map:reviews", []),
    shareText: "",
    autoRefreshEnabled: false,
    autoRefreshInterval: null,
    userLocation: null,
    // 用户资料
    userProfile: loadJson("campus-food-map:userProfile", {
      nickname: "校味探店员",
      avatarColor: "#ff7a18",
      joinedDate: "2024-09-01",
      exp: 150,
      level: 1,
      helpfulCount: 0,
    }),
    profileTab: "overview",
    rankingType: "comprehensive",
    aiRecommendations: [],
    aiPromptText: "",
    aiHasSearched: false,
    selectedAiRestaurantId: null,
    aiHistory: [],
    detailReviewFilter: "all",
    activityStatus: "live",
    activityType: "all",
    activityMode: "all",
    activitySort: "latest",
    selectedActivityId: null,
  };

  const refs = {
    pageTabs: Array.from(document.querySelectorAll(".page-tab")),
    pages: Array.from(document.querySelectorAll(".tab-page")),
    profileEntry: document.getElementById("profile-entry"),
    // 个人空间页面
    profileOverview: document.getElementById("profile-overview"),
    profileSettings: document.getElementById("profile-settings"),
    profileFavorites: document.getElementById("profile-favorites"),
    profileReviews: document.getElementById("profile-reviews"),
    profileNavItems: document.querySelectorAll(".profile-nav-item"),
    profileAvatarDisplay: document.getElementById("profile-avatar-display"),
    profileNickname: document.getElementById("profile-nickname"),
    profileLevel: document.getElementById("profile-level"),
    expText: document.getElementById("exp-text"),
    expFill: document.getElementById("exp-fill"),
    helpfulCount: document.getElementById("helpful-count"),
    favoritesCountDetail: document.getElementById("favorites-count-detail"),
    reviewsCountDetail: document.getElementById("reviews-count-detail"),
    profileBadges: document.getElementById("profile-badges"),
    saveNicknameBtn: document.getElementById("save-nickname-btn"),
    settingsNickname: document.getElementById("settings-nickname"),
    changePasswordBtn: document.getElementById("change-password-btn"),
    avatarPreview: document.getElementById("avatar-preview"),
    avatarColorBtns: document.querySelectorAll(".avatar-color-btn"),
    campusSwitcher: document.getElementById("campus-switcher"),
    rankingCampusSwitcher: document.getElementById("ranking-campus-switcher"),
    activityStatusRow: document.getElementById("activity-status-row"),
    activityTypeFilter: document.getElementById("activity-type-filter"),
    activityModeFilter: document.getElementById("activity-mode-filter"),
    activitySortFilter: document.getElementById("activity-sort-filter"),
    activityResetFilters: document.getElementById("activity-reset-filters"),
    activityList: document.getElementById("activity-list"),
    activityDetailEmpty: document.getElementById("activity-detail-empty"),
    activityDetailContent: document.getElementById("activity-detail-content"),
    allFiltersCount: document.getElementById("all-filters-count"),
    allFiltersToggle: document.getElementById("all-filters-toggle"),
    filterDrawerShell: document.getElementById("filter-drawer-shell"),
    filterDrawer: document.getElementById("filter-drawer"),
    filterDrawerBackdrop: document.getElementById("filter-drawer-backdrop"),
    filterDrawerClose: document.getElementById("filter-drawer-close"),
    applyFiltersBtn: document.getElementById("apply-filters-btn"),
    priceFilter: document.getElementById("price-filter"),
    openNowToggle: document.getElementById("open-now-toggle"),
    reservationsToggle: document.getElementById("reservations-toggle"),
    waitlistToggle: document.getElementById("waitlist-toggle"),
    deliveryToggle: document.getElementById("delivery-toggle"),
    takeoutToggle: document.getElementById("takeout-toggle"),
    sortFilter: document.getElementById("sort-filter"),
    cuisineFilter: document.getElementById("cuisine-filter"),
    scenarioFilter: document.getElementById("scenario-filter"),
    searchInput: document.getElementById("search-input"),
    searchSubmit: document.getElementById("search-submit"),
    budgetInput: document.getElementById("budget-input"),
    walkingInput: document.getElementById("walking-input"),
    groupInput: document.getElementById("group-input"),
    budgetOutput: document.getElementById("budget-output"),
    walkingOutput: document.getElementById("walking-output"),
    aiPromptSubmit: document.getElementById("ai-prompt-submit"),
    aiTabInput: document.getElementById("ai-tab-input"),
    aiTabSubmit: document.getElementById("ai-tab-submit"),
    aiTabResultSummary: document.getElementById("ai-tab-result-summary"),
    aiTabList: document.getElementById("ai-tab-list"),
    aiResultsLayout: document.getElementById("ai-results-layout"),
    aiLoading: document.getElementById("ai-loading"),
    aiCopyAll: document.getElementById("ai-copy-all"),
    aiDetailPanel: document.getElementById("ai-detail-panel"),
    aiDetailEmpty: document.getElementById("ai-detail-empty"),
    aiDetailContent: document.getElementById("ai-detail-content"),
    aiHistoryList: document.getElementById("ai-history-list"),
    heroDecisionTrigger: document.getElementById("hero-decision-trigger"),
    mapStage: document.getElementById("map-stage"),
    recommendHome: document.getElementById("recommend-home"),
    resultsCount: document.getElementById("results-count"),
    resultsView: document.getElementById("results-view"),
    restaurantList: document.getElementById("restaurant-list"),
    resultsPagination: document.getElementById("results-pagination"),
    rankingCount: document.getElementById("ranking-count"),
    rankingList: document.getElementById("ranking-list"),
    rankingDetailPanel: document.getElementById("ranking-detail-panel"),
    rankingDetailEmpty: document.getElementById("ranking-detail-empty"),
    rankingDetailContent: document.getElementById("ranking-detail-content"),
    autoRefresh: document.getElementById("auto-refresh"),
    rankingTypeBtns: document.querySelectorAll(".ranking-type-btn"),
    rankingTitle: document.getElementById("ranking-title"),
    refreshTimer: document.getElementById("refresh-timer"),
    countdown: document.getElementById("countdown"),
    lastRefresh: document.getElementById("last-refresh"),
    refreshIcon: document.querySelector(".refresh-icon"),
    onlineCount: document.getElementById("online-count"),
    refreshRanking: document.getElementById("refresh-ranking"),
    detailPanel: document.getElementById("detail-panel"),
    detailEmpty: document.getElementById("detail-empty"),
    detailContent: document.getElementById("detail-content"),
    detailBack: document.getElementById("detail-back"),
    detailCover: document.getElementById("detail-cover"),
    detailCampus: document.getElementById("detail-campus"),
    detailName: document.getElementById("detail-name"),
    detailRating: document.getElementById("detail-rating"),
    detailDescription: document.getElementById("detail-description"),
    detailQuickMeta: document.getElementById("detail-quick-meta"),
    detailTags: document.getElementById("detail-tags"),
    detailStats: document.getElementById("detail-stats"),
    detailReason: document.getElementById("detail-reason"),
    detailReviewSummary: document.getElementById("detail-review-summary"),
    detailReviewFilters: document.getElementById("detail-review-filters"),
    detailReviews: document.getElementById("detail-reviews"),
    detailLike: document.getElementById("detail-like"),
    detailFavorite: document.getElementById("detail-favorite"),
    detailShare: document.getElementById("detail-share"),
    reviewForm: document.getElementById("review-form"),
    reviewRating: document.getElementById("review-rating"),
    reviewText: document.getElementById("review-text"),
    favoritesCount: document.getElementById("favorites-count"),
    likesCount: document.getElementById("likes-count"),
    reviewsCount: document.getElementById("reviews-count"),
    favoritesList: document.getElementById("favorites-list"),
    personalReviewsList: document.getElementById("personal-reviews-list"),
    shareCard: document.getElementById("share-card"),
    copyShareCard: document.getElementById("copy-share-card"),
  };

  const allCuisines = unique(restaurants.map((item) => item.cuisine));
  const allScenarios = unique(restaurants.map((item) => item.scenario));
  let map;
  let layerGroup;
  let userMarker;
  let lastRenderedPage = state.page;

  init();

  function init() {
    hydrateSelect(refs.cuisineFilter, ["all", ...allCuisines], "全部菜系");
    hydrateSelect(refs.scenarioFilter, ["all", ...allScenarios], "全部场景");
    syncFilterDraftFromState();
    syncDrawerInputsFromDraft();

    refs.pageTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.page = tab.dataset.tab;
        if (state.page === "ai") {
          state.aiHasSearched = false;
          state.aiRecommendations = [];
          state.selectedAiRestaurantId = null;
        }
        state.filterDrawerOpen = false;
        render();
      });
    });
    if (refs.profileEntry) {
      refs.profileEntry.addEventListener("click", () => {
        state.page = "profile";
        state.filterDrawerOpen = false;
        render();
      });
    }
    if (refs.activityTypeFilter) {
      refs.activityTypeFilter.addEventListener("change", () => {
        state.activityType = refs.activityTypeFilter.value;
        render();
      });
    }
    if (refs.activityModeFilter) {
      refs.activityModeFilter.addEventListener("change", () => {
        state.activityMode = refs.activityModeFilter.value;
        render();
      });
    }
    if (refs.activitySortFilter) {
      refs.activitySortFilter.addEventListener("change", () => {
        state.activitySort = refs.activitySortFilter.value;
        render();
      });
    }
    if (refs.activityResetFilters) {
      refs.activityResetFilters.addEventListener("click", () => {
        state.activityStatus = "live";
        state.activityType = "all";
        state.activityMode = "all";
        state.activitySort = "latest";
        render();
      });
    }
    refs.allFiltersToggle.addEventListener("click", () => {
      const willOpen = !state.filterDrawerOpen;
      state.filterDrawerOpen = willOpen;
      if (willOpen) {
        syncFilterDraftFromState();
        syncDrawerInputsFromDraft();
      }
      render();
    });
    refs.filterDrawerBackdrop.addEventListener("click", closeFilterDrawer);
    refs.filterDrawerClose.addEventListener("click", closeFilterDrawer);
    if (refs.applyFiltersBtn) {
      refs.applyFiltersBtn.addEventListener("click", applyDrawerFilters);
    }
    refs.budgetInput.addEventListener("input", updateFiltersFromToolbar);
    refs.walkingInput.addEventListener("input", updateFiltersFromToolbar);
    refs.groupInput.addEventListener("input", updateFiltersFromToolbar);
    refs.priceFilter.addEventListener("change", () => {
      state.priceTier = refs.priceFilter.value;
      resetResultsPage();
      render();
    });
    refs.searchInput.addEventListener("input", () => {
      state.searchQuery = refs.searchInput.value.trim();
      resetResultsPage();
      render();
    });
    refs.searchSubmit.addEventListener("click", () => {
      state.searchQuery = refs.searchInput.value.trim();
      state.recommendDetailOpen = false;
      resetResultsPage();
      render();
    });
    refs.sortFilter.addEventListener("change", () => {
      state.sort = refs.sortFilter.value;
      resetResultsPage();
      render();
    });
    refs.cuisineFilter.addEventListener("change", updateFiltersFromToolbar);
    refs.scenarioFilter.addEventListener("change", updateFiltersFromToolbar);
    refs.openNowToggle.addEventListener("click", () => toggleBinaryFilter("openNow"));
    refs.reservationsToggle.addEventListener("click", () => toggleBinaryFilter("reservations"));
    refs.waitlistToggle.addEventListener("click", () => toggleBinaryFilter("waitlist"));
    refs.deliveryToggle.addEventListener("click", () => toggleBinaryFilter("delivery"));
    refs.takeoutToggle.addEventListener("click", () => toggleBinaryFilter("takeout"));
    if (refs.heroDecisionTrigger) {
      refs.heroDecisionTrigger.addEventListener("click", () => applyPreset(presets[0]));
    }
    if (refs.aiPromptSubmit) {
      refs.aiPromptSubmit.addEventListener("click", openAiTabFromToolbar);
    }
    if (refs.aiTabSubmit) {
      refs.aiTabSubmit.addEventListener("click", () => handleAiPrompt());
    }
    // 一键复制推荐
    if (refs.aiCopyAll) {
      refs.aiCopyAll.addEventListener("click", async () => {
        const recommendations = state.aiRecommendations || [];
        if (!recommendations.length) return;

        let text = `校味雷达 AI 推荐：\n\n`;
        recommendations.forEach((entry, index) => {
          text += `${index + 1}. ${entry.item.name} (${getCampus(entry.item.campusId).name})
  人均 ¥${entry.item.averagePrice} | ${getWalkingMinutes(entry.item)}分钟
  ${entry.item.cuisine} | 评分 ${entry.item.rating.toFixed(1)}分
  推荐理由：${entry.reasons?.[0] || "适合你的需求"}\n\n`;
        });
        text += `需求：${state.aiPromptText}`;

        await copyText(text);

        refs.aiCopyAll.textContent = "已复制!";
        setTimeout(() => {
          refs.aiCopyAll.textContent = "一键复制推荐";
        }, 2000);
      });
    }
    // 快捷标签点击事件
    document.addEventListener("click", handleQuickTagClick);
    if (refs.aiTabInput) {
      // 输入时清空结果
      refs.aiTabInput.addEventListener("input", () => {
        if (!refs.aiTabInput.value.trim()) {
          state.aiRecommendations = [];
          state.aiPromptText = "";
          render();
        }
      });
      // 回车时触发推荐
      refs.aiTabInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          handleAiPrompt();
        }
      });
    }
    if (refs.detailBack) {
      refs.detailBack.addEventListener("click", () => {
        state.recommendDetailOpen = false;
        render();
        // 返回后滚动到列表顶部
        const resultsView = document.getElementById("results-view");
        if (resultsView) resultsView.scrollTop = 0;
      });
    }
    if (refs.detailLike) {
      refs.detailLike.addEventListener("click", () => {
        toggleCurrent("likes", "campus-food-map:likes");
      });
    }
    if (refs.detailFavorite) {
      refs.detailFavorite.addEventListener("click", () => {
        toggleCurrent("favorites", "campus-food-map:favorites");
      });
    }
    if (refs.detailShare) {
      refs.detailShare.addEventListener("click", async () => {
        const current = getSelectedRestaurant();
        if (!current) return;
        state.shareText = buildShareText(current);
        renderProfile();
        // 显示复制成功的反馈
        refs.detailShare.textContent = "已复制到剪贴板!";
        refs.detailShare.classList.add("button-secondary");
        refs.detailShare.classList.remove("button-primary");
        setTimeout(() => {
          refs.detailShare.textContent = "生成分享卡片";
          refs.detailShare.classList.remove("button-secondary");
          refs.detailShare.classList.add("button-primary");
        }, 2000);
        await flashCopy(state.shareText);
      });
    }
    if (refs.copyShareCard) {
      refs.copyShareCard.addEventListener("click", async () => {
        if (!state.shareText && getSelectedRestaurant()) state.shareText = buildShareText(getSelectedRestaurant());
        await flashCopy(state.shareText);
      });
    }
    if (refs.reviewForm) {
      refs.reviewForm.addEventListener("submit", saveReview);
    }

    // 榜单实时更新功能
    if (refs.autoRefresh) {
      refs.autoRefresh.addEventListener("change", (e) => {
        state.autoRefreshEnabled = e.target.checked;
        if (state.autoRefreshEnabled) {
          startAutoRefresh();
        } else {
          stopAutoRefresh();
        }
      });
    }

    // 榜单类型切换
    if (refs.rankingTypeBtns) {
      refs.rankingTypeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const type = btn.dataset.rankingType;
          state.rankingType = type;
          refs.rankingTypeBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderRanking();
        });
      });
    }

    // 刷新榜单
    if (refs.refreshRanking) {
      refs.refreshRanking.addEventListener("click", () => {
        // 添加旋转动画
        if (refs.refreshIcon) {
          refs.refreshIcon.classList.add("spinning");
          setTimeout(() => refs.refreshIcon?.classList.remove("spinning"), 1000);
        }
        // 模拟数据更新
        restaurants.forEach((restaurant) => {
          if (Math.random() > 0.5) {
            restaurant.likeCount += Math.floor(Math.random() * 3);
          }
        });
        renderRanking();
        updateLastRefreshTime();
      });
    }

    // 实时更新开关
    if (refs.autoRefresh) {
      refs.autoRefresh.addEventListener("change", (e) => {
        state.autoRefreshEnabled = e.target.checked;
        if (state.autoRefreshEnabled) {
          startAutoRefresh();
          if (refs.refreshTimer) refs.refreshTimer.classList.remove("hidden");
        } else {
          stopAutoRefresh();
          if (refs.refreshTimer) refs.refreshTimer.classList.add("hidden");
        }
      });
    }

    // 个人空间导航切换
    if (refs.profileNavItems) {
      refs.profileNavItems.forEach((item) => {
        item.addEventListener("click", () => {
          const tab = item.dataset.profileTab;
          state.profileTab = tab;
          refs.profileNavItems.forEach((i) => i.classList.remove("is-active"));
          item.classList.add("is-active");

          // 切换显示内容
          refs.profileOverview?.classList.toggle("hidden", tab !== "overview");
          refs.profileSettings?.classList.toggle("hidden", tab !== "settings");
          refs.profileFavorites?.classList.toggle("hidden", tab !== "favorites");
          refs.profileReviews?.classList.toggle("hidden", tab !== "reviews");
        });
      });
    }

    // 保存昵称
    if (refs.saveNicknameBtn) {
      refs.saveNicknameBtn.addEventListener("click", () => {
        const newNickname = refs.settingsNickname.value.trim();
        if (newNickname) {
          state.userProfile.nickname = newNickname;
          addExp(10); // 修改昵称获得经验值
          alert("昵称已更新！");
        }
      });
    }

    // 修改头像颜色
    if (refs.avatarColorBtns) {
      refs.avatarColorBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          state.userProfile.avatarColor = btn.dataset.color;
          saveUserProfile();
          renderProfile();
        });
      });
    }

    // 修改密码
    if (refs.changePasswordBtn) {
      refs.changePasswordBtn.addEventListener("click", () => {
        const currentPwd = document.getElementById("settings-current-password")?.value;
        const newPwd = document.getElementById("settings-new-password")?.value;
        const confirmPwd = document.getElementById("settings-confirm-password")?.value;

        if (!currentPwd || !newPwd || !confirmPwd) {
          alert("请填写完整信息");
          return;
        }
        if (newPwd !== confirmPwd) {
          alert("两次输入的密码不一致");
          return;
        }
        if (newPwd.length < 6) {
          alert("密码长度至少 6 位");
          return;
        }
        // 模拟修改密码
        alert("密码修改成功！");
        document.getElementById("settings-current-password").value = "";
        document.getElementById("settings-new-password").value = "";
        document.getElementById("settings-confirm-password").value = "";
      });
    }

    initMap();
    locateUser({ silent: true });
    updateFiltersFromToolbar();
    render();
  }

  function initMap() {
    if (!window.L) return;
    map = L.map(refs.mapStage, { zoomControl: false, attributionControl: false }).setView([23.0638, 113.3998], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    layerGroup = L.layerGroup().addTo(map);
  }

  function updateFiltersFromToolbar() {
    if (!state.filterDraft) syncFilterDraftFromState();
    state.filterDraft.cuisine = refs.cuisineFilter.value;
    state.filterDraft.scenario = refs.scenarioFilter.value;
    state.filterDraft.budget = Number(refs.budgetInput.value);
    state.filterDraft.walkingMinutes = Number(refs.walkingInput.value);
    state.filterDraft.groupSize = clamp(Number(refs.groupInput.value) || 1, 1, 12);
    refs.budgetOutput.textContent = `${state.filterDraft.budget} RMB`;
    refs.walkingOutput.textContent = `${state.filterDraft.walkingMinutes} 分钟`;
  }

  function syncFilterDraftFromState() {
    state.filterDraft = {
      cuisine: state.cuisine,
      scenario: state.scenario,
      budget: state.budget,
      walkingMinutes: state.walkingMinutes,
      groupSize: state.groupSize,
    };
  }

  function syncDrawerInputsFromDraft() {
    if (!state.filterDraft) return;
    refs.cuisineFilter.value = state.filterDraft.cuisine;
    refs.scenarioFilter.value = state.filterDraft.scenario;
    refs.budgetInput.value = String(state.filterDraft.budget);
    refs.walkingInput.value = String(state.filterDraft.walkingMinutes);
    refs.groupInput.value = String(state.filterDraft.groupSize);
    refs.budgetOutput.textContent = `${state.filterDraft.budget} RMB`;
    refs.walkingOutput.textContent = `${state.filterDraft.walkingMinutes} 分钟`;
  }

  function applyDrawerFilters() {
    if (!state.filterDraft) return;
    state.cuisine = state.filterDraft.cuisine;
    state.scenario = state.filterDraft.scenario;
    state.budget = state.filterDraft.budget;
    state.walkingMinutes = state.filterDraft.walkingMinutes;
    state.groupSize = state.filterDraft.groupSize;
    state.filterDrawerOpen = false;
    state.recommendDetailOpen = false;
    resetResultsPage();
    render();
  }

  function render() {
    renderPages();
    renderChipRow(refs.campusSwitcher, buildCampusOptions(), state.selectedCampus, (value) => {
      state.selectedCampus = value;
      resetResultsPage();
      render();
    });
    if (refs.rankingCampusSwitcher) {
      renderChipRow(refs.rankingCampusSwitcher, buildCampusOptions(), state.selectedCampus, (value) => {
        state.selectedCampus = value;
        renderRanking();
      });
    }
    if (state.filterDrawerOpen) {
      if (!state.filterDraft) syncFilterDraftFromState();
      syncDrawerInputsFromDraft();
    } else {
      refs.cuisineFilter.value = state.cuisine;
      refs.scenarioFilter.value = state.scenario;
      refs.budgetInput.value = String(state.budget);
      refs.walkingInput.value = String(state.walkingMinutes);
      refs.groupInput.value = String(state.groupSize);
      refs.budgetOutput.textContent = `${state.budget} RMB`;
      refs.walkingOutput.textContent = `${state.walkingMinutes} 分钟`;
    }
    refs.priceFilter.value = state.priceTier;
    refs.sortFilter.value = state.sort;
    refs.searchInput.value = state.searchQuery;
    refs.filterDrawerShell.classList.toggle("hidden", !state.filterDrawerOpen);
    refs.allFiltersToggle.classList.toggle("is-active", state.filterDrawerOpen);
    refs.openNowToggle.classList.toggle("is-active", state.openNow);
    refs.reservationsToggle.classList.toggle("is-active", state.reservations);
    refs.waitlistToggle.classList.toggle("is-active", state.waitlist);
    refs.deliveryToggle.classList.toggle("is-active", state.delivery);
    refs.takeoutToggle.classList.toggle("is-active", state.takeout);
    refs.allFiltersCount.textContent = String(getActiveFilterCount());
    if (refs.activityTypeFilter) refs.activityTypeFilter.value = state.activityType;
    if (refs.activityModeFilter) refs.activityModeFilter.value = state.activityMode;
    if (refs.activitySortFilter) refs.activitySortFilter.value = state.activitySort;
    renderMap();
    renderResults();
    renderDetails();
    renderActivityTab();
    renderAiTab();
    renderRanking();
    renderProfile();
  }

  function renderPages() {
    const pageChanged = state.page !== lastRenderedPage;
    document.body.classList.toggle("recommend-locked", state.page === "recommend");
    refs.pageTabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.tab === state.page));
    refs.pages.forEach((page) => page.classList.toggle("is-active", page.dataset.page === state.page));
    if (pageChanged) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      lastRenderedPage = state.page;
    }
  }

  function renderMap() {
    if (!map || !layerGroup) return;
    const ranked = getRankedRestaurants();
    layerGroup.clearLayers();
    const visibleCampuses = state.selectedCampus === "all" ? campuses : campuses.filter((item) => item.id === state.selectedCampus);

    visibleCampuses.forEach((campus) => {
      L.circle(campus.center, {
        radius: 360,
        color: campus.theme,
        fillColor: campus.accent,
        fillOpacity: 0.12,
        weight: 2,
      }).addTo(layerGroup);
    });

    ranked.forEach((restaurant) => {
      const campus = getCampus(restaurant.campusId);
      L.circleMarker([restaurant.lat, restaurant.lng], {
        radius: restaurant.id === state.selectedRestaurantId ? 9 : 7,
        color: "#fff",
        weight: 2,
        fillColor: campus.theme,
        fillOpacity: 1,
      })
        .bindTooltip(restaurant.name, { direction: "top" })
        .on("click", () => {
          state.selectedRestaurantId = restaurant.id;
          state.detailReviewFilter = "all";
          state.recommendDetailOpen = true;
          render();
        })
        .addTo(layerGroup);
    });

    if (state.userLocation) {
      if (userMarker) userMarker.remove();
      userMarker = L.circleMarker(state.userLocation, {
        radius: 8,
        color: "#111",
        weight: 2,
        fillColor: "#2dd4bf",
        fillOpacity: 1,
      }).addTo(map);
      userMarker.bindTooltip("我的位置", { direction: "top" });
    }

    const fitPoints = ranked.map((item) => [item.lat, item.lng]);
    if (state.userLocation) fitPoints.push(state.userLocation);
    if (fitPoints.length) {
      const bounds = L.latLngBounds(fitPoints);
      map.fitBounds(bounds.pad(0.18), { animate: false });
    }
    setTimeout(() => map.invalidateSize(), 100);
  }

  function renderResults() {
    const ranked = getRankedRestaurants();
    const totalPages = Math.max(1, Math.ceil(ranked.length / RESULTS_PAGE_SIZE));
    if (state.resultsPage > totalPages) state.resultsPage = totalPages;
    const pageStart = (state.resultsPage - 1) * RESULTS_PAGE_SIZE;
    const pageItems = ranked.slice(pageStart, pageStart + RESULTS_PAGE_SIZE);

    refs.recommendHome.classList.toggle("hidden", state.recommendDetailOpen);
    refs.detailPanel.classList.toggle("hidden", !state.recommendDetailOpen);
    const activeScene = state.scenario === "all" ? "全部场景" : state.scenario;
    refs.resultsCount.textContent = `${ranked.length} 家商铺 · 场景 ${activeScene} · 第 ${state.resultsPage}/${totalPages} 页`;
    refs.restaurantList.innerHTML = pageItems.length
      ? pageItems.map((item, index) => `
        <article class="restaurant-card ${item.id === state.selectedRestaurantId ? "is-selected" : ""}" data-id="${item.id}">
          <img class="card-image" src="${item.imageUrl}" alt="${item.name}" loading="lazy" />
          <div class="card-body">
            <div class="restaurant-card-header">
              <div>
                <div class="name-line">
                  <strong>${pageStart + index + 1}. ${item.name}</strong>
                  <div class="name-mode-row">
                    ${getServiceModeTags(item).map((mode) => `<span class="name-mode-pill">${mode === "外卖" ? "支持外卖" : mode}</span>`).join("")}
                  </div>
                </div>
                <p>${getCampus(item.campusId).name} · ${item.cuisine} · ${item.averagePrice} RMB / 人</p>
              </div>
              <button class="button button-secondary nav-map-btn" data-id="${item.id}" type="button">去导航</button>
            </div>
            <div class="rating-row">
              <div class="rating-stars" aria-label="评分 ${item.rating.toFixed(1)}">
                ${renderRatingBlocks(item.rating)}
              </div>
              <strong>${item.rating.toFixed(1)}</strong>
              <span>(${item.studentReviews.length} reviews)</span>
            </div>
            <div class="restaurant-card-meta">
              <span class="meta-chip"><small>校区</small>${getCampus(item.campusId).shortName}</span>
              <span class="meta-chip meta-price"><small>均价</small>${item.averagePrice} RMB/人</span>
              <span class="meta-chip meta-open ${isOpenNow(item.openHours) ? "is-open" : "is-closed"}"><small>营业</small>${formatOpenStatus(item.openHours)}</span>
              <span class="meta-chip meta-distance"><small>路程</small>${getWalkingMinutes(item)} 分钟可达</span>
            </div>
            <div class="latest-review">
              <span class="latest-review-icon">✎</span>
              <p>"${getLatestReview(item).text}"</p>
            </div>
            <p class="card-description">${item.description}</p>
            <div class="tag-row">
              ${getRestaurantDisplayTags(item).map((tag) => renderTagPill(tag)).join("")}
            </div>
            <div class="card-actions">
              <span>${buildReasonText(item)}</span>
              <span>点击查看详情</span>
            </div>
          </div>
        </article>
      `).join("")
      : `<div class="results-empty"><h3>没有匹配的商铺</h3><p>试试切换快捷标签或清空筛选。</p></div>`;

    renderResultsPagination(totalPages, ranked.length);

    refs.restaurantList.querySelectorAll(".restaurant-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedRestaurantId = card.dataset.id;
        state.detailReviewFilter = "all";
        state.recommendDetailOpen = true;
        render();
      });
    });

    refs.restaurantList.querySelectorAll(".nav-map-btn").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const target = restaurants.find((item) => item.id === button.dataset.id);
        if (!target) return;
        jumpToRestaurantOnMap(target);
      });
    });
  }

  function renderDetails() {
    if (!refs.detailEmpty || !refs.detailContent) return;
    const current = getSelectedRestaurant();
    if (!current || !state.recommendDetailOpen) {
      refs.detailEmpty.classList.remove("hidden");
      refs.detailContent.classList.add("hidden");
      return;
    }
    refs.detailEmpty.classList.add("hidden");
    refs.detailContent.classList.remove("hidden");
    if (refs.detailCover) refs.detailCover.src = current.imageUrl;
    if (refs.detailCover) refs.detailCover.alt = current.name;
    if (refs.detailCampus) refs.detailCampus.textContent = `${getCampus(current.campusId).name} · ${current.address}`;
    if (refs.detailName) refs.detailName.textContent = current.name;
    if (refs.detailRating) refs.detailRating.textContent = `${current.rating.toFixed(1)} 分`;
    if (refs.detailDescription) refs.detailDescription.textContent = current.description;
    if (refs.detailQuickMeta) {
      refs.detailQuickMeta.innerHTML = [
        `<span class="detail-meta-chip">${current.cuisine}</span>`,
        `<span class="detail-meta-chip">人均 ${current.averagePrice} RMB</span>`,
        `<span class="detail-meta-chip">${getWalkingMinutes(current)} 分钟可达</span>`,
        `<span class="detail-meta-chip">${formatOpenStatus(current.openHours)}</span>`,
      ].join("");
    }
    if (refs.detailTags) refs.detailTags.innerHTML = getRestaurantDisplayTags(current).map((tag) => renderTagPill(tag)).join("");
    if (refs.detailStats) {
      refs.detailStats.innerHTML = [
        { label: "到手价预估", value: `${getFinalPrice(current)} RMB` },
        { label: "人均", value: `${current.averagePrice} RMB` },
        { label: "路程时间", value: `${getWalkingMinutes(current)} 分钟` },
        { label: "营业时间", value: current.openHours },
      ].map((item) => `<div><span>${item.label}</span><strong>${item.value}</strong></div>`).join("");
    }
    if (refs.detailReason) refs.detailReason.textContent = `${buildReasonText(current)}。${OPERATIONS[current.id].pickup}`;
    if (refs.detailLike) {
      const isLiked = state.likes.includes(current.id);
      refs.detailLike.textContent = isLiked ? "取消点赞" : `点赞 ${current.likeCount}`;
    }
    if (refs.detailFavorite) {
      const isFavorited = state.favorites.includes(current.id);
      refs.detailFavorite.textContent = isFavorited ? "取消收藏" : `加入收藏 ${current.favoriteCount}`;
    }
    renderDetailReviews(current);
  }

  function renderDetailReviews(restaurant) {
    if (!refs.detailReviews || !refs.detailReviewFilters || !refs.detailReviewSummary) return;
    const reviews = buildDetailReviews(restaurant);
    const counts = {
      all: reviews.length,
      positive: reviews.filter((item) => item.sentiment === "positive").length,
      neutral: reviews.filter((item) => item.sentiment === "neutral").length,
      negative: reviews.filter((item) => item.sentiment === "negative").length,
    };

    if (!counts[state.detailReviewFilter]) state.detailReviewFilter = "all";
    const filtered = state.detailReviewFilter === "all" ? reviews : reviews.filter((item) => item.sentiment === state.detailReviewFilter);

    refs.detailReviewSummary.textContent = `共 ${counts.all} 条 · 好评 ${counts.positive} · 中评 ${counts.neutral} · 差评 ${counts.negative}`;
    refs.detailReviewFilters.innerHTML = [
      { key: "all", label: "全部" },
      { key: "positive", label: "好评" },
      { key: "neutral", label: "中评" },
      { key: "negative", label: "差评" },
    ].map((item) => `
      <button class="review-filter-chip ${state.detailReviewFilter === item.key ? "is-active" : ""}" data-filter="${item.key}" type="button">
        ${item.label} ${counts[item.key]}
      </button>
    `).join("");

    refs.detailReviewFilters.querySelectorAll(".review-filter-chip").forEach((button) => {
      button.addEventListener("click", () => {
        state.detailReviewFilter = button.dataset.filter;
        renderDetailReviews(restaurant);
      });
    });

    refs.detailReviews.innerHTML = filtered.length
      ? filtered.map((review) => `
        <article class="review-real-card">
          <div class="review-real-head">
            <div class="review-real-user">
              <span class="review-avatar">${review.user.charAt(0)}</span>
              <div>
                <strong>${review.user}</strong>
                <small>${review.timeLabel} · ${review.dineType}</small>
              </div>
            </div>
            <div class="review-real-score">${review.score.toFixed(1)}</div>
          </div>
          <div class="review-real-meta">
            <span class="review-star-line">${renderReviewStars(review.score)}</span>
            <span class="review-tone ${review.sentiment}">${review.sentimentLabel}</span>
            <span class="review-helpful">有用 ${review.helpful}</span>
          </div>
          <p class="review-real-text">"${review.text}"</p>
        </article>
      `).join("")
      : `<div class="results-empty"><h3>暂无对应评价</h3><p>可以切换到"全部"查看完整评论。</p></div>`;
  }

  function buildDetailReviews(restaurant) {
    const studentReviews = restaurant.studentReviews.map((review, index) => normalizeDetailReview(review, index, false));
    const myReviews = state.myReviews
      .filter((item) => item.restaurantId === restaurant.id)
      .map((item, index) => normalizeDetailReview({ user: "我", score: item.score, text: item.text, likes: 0, date: item.date }, index, true));
    return studentReviews.concat(myReviews);
  }

  function normalizeDetailReview(review, index, mine) {
    const score = Number(review.score) || 4;
    const sentiment = classifyReviewSentiment(score, review.text);
    const sentimentLabel = sentiment === "positive" ? "好评" : sentiment === "neutral" ? "中评" : "差评";
    const dateLabel = review.date
      ? `${review.date.replace(/-/g, ".")}`
      : `${Math.max(1, index + 1)}${index % 2 === 0 ? "天前" : "周前"}`;
    const dineType = /送|外卖|宿舍|打包/.test(review.text) ? "外卖" : "堂食";
    const helpful = Math.max(0, Number(review.likes) || 0) + (mine ? 0 : Math.max(1, 8 - index));
    return {
      user: review.user || "匿名同学",
      score,
      text: review.text || "口味中规中矩。",
      helpful,
      sentiment,
      sentimentLabel,
      timeLabel: dateLabel,
      dineType,
    };
  }

  function classifyReviewSentiment(score, text) {
    if (score >= 4.5) return "positive";
    if (score <= 2.5) return "negative";
    const lowerText = String(text || "");
    if (/踩雷|不值|失望|慢|太咸|一般般|太贵/.test(lowerText)) return "negative";
    if (/稳定|推荐|值|友好|满意|好吃|回购/.test(lowerText)) return "positive";
    if (score >= 4) return "positive";
    if (score <= 3) return "neutral";
    return "neutral";
  }

  function renderReviewStars(score) {
    const full = Math.floor(score);
    const half = score - full >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return `${"★".repeat(full)}${half ? "☆" : ""}${"·".repeat(Math.max(0, empty))}`;
  }

  function renderRanking() {
    // 根据榜单类型排序
    let ranked;
    const rankingTitles = {
      comprehensive: "综合热度榜",
      likes: "好评榜",
      favorites: "收藏榜",
      rating: "评分榜",
      reviews: "评价榜",
    };

    ranked = [...restaurants].filter((item) => {
      if (state.selectedCampus !== "all" && item.campusId !== state.selectedCampus) return false;
      return true;
    });

    switch (state.rankingType) {
      case "likes":
        ranked.sort((a, b) => (b.likeCount + (state.likes.includes(b.id) ? 1 : 0)) - (a.likeCount + (state.likes.includes(a.id) ? 1 : 0)));
        break;
      case "favorites":
        ranked.sort((a, b) => (b.favoriteCount + (state.favorites.includes(b.id) ? 1 : 0)) - (a.favoriteCount + (state.favorites.includes(a.id) ? 1 : 0)));
        break;
      case "rating":
        ranked.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        ranked.sort((a, b) => b.studentReviews.length - a.studentReviews.length);
        break;
      default:
        ranked.sort((a, b) => getPopularityScore(b) - getPopularityScore(a));
    }

    if (refs.rankingTitle) {
      refs.rankingTitle.textContent = rankingTitles[state.rankingType] || "综合热度榜";
    }
    if (refs.rankingCount) {
      refs.rankingCount.textContent = `按${rankingTitles[state.rankingType]}排序，共 ${ranked.length} 家`;
    }
    if (!refs.rankingList) return;
    refs.rankingList.innerHTML = ranked.map((item, index) => {
      const likes = item.likeCount + (state.likes.includes(item.id) ? 1 : 0);
      const favorites = item.favoriteCount + (state.favorites.includes(item.id) ? 1 : 0);
      const score = getPopularityScore(item);
      const displayScore = state.rankingType === "likes"
        ? likes
        : state.rankingType === "favorites"
          ? favorites
          : state.rankingType === "rating"
            ? item.rating.toFixed(1)
            : state.rankingType === "reviews"
              ? item.studentReviews.length
              : score;
      const scoreLabel = state.rankingType === "likes"
        ? "点赞"
        : state.rankingType === "favorites"
          ? "收藏"
          : state.rankingType === "rating"
            ? "分"
            : state.rankingType === "reviews"
              ? "评价"
              : "热度";
      const rankClass = index === 0 ? "is-top-1" : index === 1 ? "is-top-2" : index === 2 ? "is-top-3" : "";

      return `
      <article class="ranking-card ${item.id === state.rankingRestaurantId ? "is-selected" : ""}" data-id="${item.id}">
        <div class="ranking-number ${rankClass}">${index + 1}</div>
        <img class="ranking-card-image" src="${item.imageUrl}" alt="${item.name}" loading="lazy" />
        <div class="ranking-card-body">
          <div class="ranking-card-name">${item.name}</div>
          <div class="ranking-card-meta">
            <span>${getCampus(item.campusId).name}</span>
            <span>·</span>
            <span>${item.cuisine}</span>
          </div>
          <div class="ranking-card-tags">
            ${item.tags.slice(0, 3).map((tag) => `<span class="pill">${tag}</span>`).join("")}
          </div>
        </div>
        <div class="ranking-card-stats">
          <div class="ranking-card-price">¥${getFinalPrice(item)}</div>
          <div class="ranking-card-distance">${getWalkingMinutes(item)} 分钟</div>
          <div class="ranking-card-rating">★ ${displayScore} ${scoreLabel}</div>
        </div>
      </article>
      `;
    }).join("");
    refs.rankingList.querySelectorAll(".ranking-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.rankingRestaurantId = card.dataset.id;
        renderRanking();
        renderRankingDetail();
      });
    });
    renderRankingDetail();
  }

  function renderRankingDetail() {
    if (!refs.rankingDetailEmpty || !refs.rankingDetailContent) return;
    const item = restaurants.find((entry) => entry.id === state.rankingRestaurantId) || restaurants[0];
    refs.rankingDetailEmpty.classList.add("hidden");
    refs.rankingDetailContent.innerHTML = `
      <div class="detail-content">
        <img class="detail-cover" src="${item.imageUrl}" alt="${item.name}" />
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <p class="detail-campus">${getCampus(item.campusId).name} · 榜单详情</p>
              <h2>${item.name}</h2>
            </div>
            <div class="detail-score"><span>★ ${item.rating.toFixed(1)}</span></div>
          </div>
          <p class="detail-description">${item.description}</p>
          <div class="tag-row">${getRestaurantDisplayTags(item).map((tag) => renderTagPill(tag)).join("")}</div>
          <div class="detail-stats">
            <div><span>点赞数</span><strong>${item.likeCount + (state.likes.includes(item.id) ? 1 : 0)}</strong></div>
            <div><span>收藏数</span><strong>${item.favoriteCount + (state.favorites.includes(item.id) ? 1 : 0)}</strong></div>
            <div><span>评价热度</span><strong>${item.studentReviews.length} 条</strong></div>
            <div><span>人均</span><strong>¥${getFinalPrice(item)}</strong></div>
          </div>
          <div class="reason-box"><span>上榜原因</span><p>${item.studentReviews[0]?.text || buildReasonText(item)}</p></div>
        </div>
      </div>
    `;
  }

  function renderActivityTab() {
    if (!refs.activityList) return;
    const baseActivities = getActivityBaseActivities();
    renderActivityStatusRow(baseActivities);
    const activities = applyActivityStatusAndSort(baseActivities);
    const now = Date.now();

    if (!activities.some((item) => item.id === state.selectedActivityId)) {
      state.selectedActivityId = activities[0]?.id || null;
    }

    refs.activityList.innerHTML = activities.length
      ? activities.map((activity) => {
        const restaurant = restaurants.find((item) => item.id === activity.restaurantId);
        if (!restaurant) return "";
        const campus = getCampus(activity.campusId);
        const statusMeta = getActivityStatusMeta(activity, now);
        return `
          <article class="activity-card ${activity.id === state.selectedActivityId ? "is-selected" : ""}" data-activity-id="${activity.id}">
            <div class="activity-card-head">
              <span class="activity-status ${statusMeta.className}">${statusMeta.label}</span>
              <span class="activity-countdown">${statusMeta.timeText}</span>
            </div>
            <div class="activity-card-title-row">
              <h3 class="activity-shop-name">${restaurant.name}</h3>
              <strong class="activity-save-pill">最高省 ${activity.saveAmount} RMB</strong>
            </div>
            <p class="activity-shop-line">${campus.shortName} · ${restaurant.cuisine} · ${activity.title}</p>
            <p class="activity-highlight">${buildActivityHighlight(activity)}</p>
            <p class="activity-desc">${activity.subtitle}</p>
            <div class="tag-row activity-tag-row">
              <span class="pill pill-tag tone-discount">${activity.type}</span>
              ${activity.modes.map((mode) => `<span class="pill pill-tag tone-mode">${mode}</span>`).join("")}
              ${activity.studentOnly ? '<span class="pill pill-tag tone-discount">学生优惠</span>' : ""}
            </div>
            <div class="activity-meta-row">
              <span>门槛 ${activity.minSpend} RMB</span>
              <span>券后约 ${activity.discountedPrice} RMB</span>
              <span>${formatActivityWindow(activity)}</span>
            </div>
            <div class="activity-actions-row">
              <button class="button button-secondary activity-action-btn" data-action="shop" data-activity-id="${activity.id}" type="button">去店铺详情</button>
              <button class="button button-secondary activity-action-btn" data-action="map" data-activity-id="${activity.id}" type="button">去导航</button>
            </div>
          </article>
        `;
      }).join("")
      : `<div class="results-empty"><h3>暂无可用活动</h3><p>可以切到“全部状态”查看即将开始的活动。</p></div>`;

    refs.activityList.querySelectorAll(".activity-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedActivityId = card.dataset.activityId;
        renderActivityTab();
      });
    });

    refs.activityList.querySelectorAll(".activity-action-btn").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const activity = LATEST_ACTIVITIES.find((item) => item.id === button.dataset.activityId);
        if (!activity) return;
        if (button.dataset.action === "shop") {
          openRestaurantFromActivity(activity.restaurantId, true);
        } else {
          navigateRestaurantFromActivity(activity.restaurantId);
        }
      });
    });

    renderActivityDetail(activities);
  }

  function renderActivityDetail(activities) {
    if (!refs.activityDetailEmpty || !refs.activityDetailContent) return;
    const activity = activities.find((item) => item.id === state.selectedActivityId);
    if (!activity) {
      refs.activityDetailEmpty.classList.remove("hidden");
      refs.activityDetailContent.innerHTML = "";
      return;
    }

    const restaurant = restaurants.find((item) => item.id === activity.restaurantId);
    if (!restaurant) {
      refs.activityDetailEmpty.classList.remove("hidden");
      refs.activityDetailContent.innerHTML = "";
      return;
    }

    refs.activityDetailEmpty.classList.add("hidden");
    const campus = getCampus(activity.campusId);
    const statusMeta = getActivityStatusMeta(activity, Date.now());
    refs.activityDetailContent.innerHTML = `
      <div class="activity-detail-content">
        <img class="detail-cover" src="${restaurant.imageUrl}" alt="${restaurant.name}" />
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <p class="detail-campus">${campus.name} · 最新活动</p>
              <h2>${restaurant.name}</h2>
            </div>
            <div class="detail-score"><span>${statusMeta.label}</span></div>
          </div>
          <p class="activity-detail-highlight">${buildActivityHighlight(activity)}</p>
          <p class="detail-description">${activity.subtitle}</p>
          <div class="tag-row">
            <span class="pill pill-tag tone-discount">${activity.type}</span>
            ${activity.modes.map((mode) => `<span class="pill pill-tag tone-mode">${mode}</span>`).join("")}
            ${activity.studentOnly ? '<span class="pill pill-tag tone-discount">学生优惠</span>' : ""}
            <span class="pill pill-tag tone-trust">${statusMeta.timeText}</span>
          </div>
          <div class="detail-stats">
            <div><span>活动门槛</span><strong>${activity.minSpend} RMB</strong></div>
            <div><span>预计可省</span><strong>${activity.saveAmount} RMB</strong></div>
            <div><span>券后约</span><strong>${activity.discountedPrice} RMB</strong></div>
            <div><span>适用时段</span><strong>${formatActivityWindow(activity)}</strong></div>
          </div>
          <div class="reason-box">
            <span>为什么推荐你看这个活动</span>
            <p>${buildActivityStudentReason(activity, restaurant)}</p>
          </div>
          <div class="detail-list-block">
            <span class="subheading">使用规则</span>
            <ul class="activity-rule-list">
              ${activity.rules.map((rule) => `<li>${rule}</li>`).join("")}
            </ul>
          </div>
          <div class="detail-actions">
            <button class="button button-secondary" id="activity-open-shop" type="button">去店铺详情</button>
            <button class="button button-primary" id="activity-open-map" type="button">去导航</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("activity-open-shop")?.addEventListener("click", () => {
      openRestaurantFromActivity(activity.restaurantId, true);
    });
    document.getElementById("activity-open-map")?.addEventListener("click", () => {
      navigateRestaurantFromActivity(activity.restaurantId);
    });
  }

  function renderProfile() {
    // 更新统计数据
    if (refs.favoritesCount) refs.favoritesCount.textContent = String(state.favorites.length);
    if (refs.likesCount) refs.likesCount.textContent = String(state.likes.length);
    if (refs.reviewsCount) refs.reviewsCount.textContent = String(state.myReviews.length);

    // 计算获赞数（模拟数据）
    const totalHelpful = state.myReviews.reduce((sum, r) => sum + (r.likes || 0), 0);
    state.userProfile.helpfulCount = totalHelpful;
    if (refs.helpfulCount) refs.helpfulCount.textContent = String(totalHelpful);

    // 更新头像和昵称
    if (refs.profileAvatarDisplay) {
      const initial = state.userProfile.nickname.charAt(0) || "Y";
      refs.profileAvatarDisplay.textContent = initial;
      refs.profileAvatarDisplay.style.background = state.userProfile.avatarColor;
    }
    if (refs.profileNickname) {
      refs.profileNickname.textContent = state.userProfile.nickname;
    }
    if (refs.settingsNickname) {
      refs.settingsNickname.value = state.userProfile.nickname;
    }
    if (refs.avatarPreview) {
      const initial = state.userProfile.nickname.charAt(0) || "Y";
      refs.avatarPreview.textContent = initial;
      refs.avatarPreview.style.background = state.userProfile.avatarColor;
    }

    // 计算等级和经验值
    const exp = state.userProfile.exp;
    const levelInfo = calculateLevel(exp);
    if (refs.profileLevel) {
      refs.profileLevel.textContent = levelInfo.title;
    }
    if (refs.expText) {
      refs.expText.textContent = `${exp} / ${levelInfo.nextExp}`;
    }
    if (refs.expFill) {
      const percentage = Math.min(100, (exp / levelInfo.nextExp) * 100);
      refs.expFill.style.width = `${percentage}%`;
    }

    // 计算活跃天数
    const joinedDate = new Date(state.userProfile.joinedDate);
    const today = new Date();
    const activeDays = Math.floor((today - joinedDate) / (1000 * 60 * 60 * 24));
    if (refs.activeDays) {
      refs.activeDays.textContent = String(activeDays);
    }

    // 更新收藏详情
    if (refs.favoritesCountDetail) {
      refs.favoritesCountDetail.textContent = `${state.favorites.length} 家店铺`;
    }
    if (refs.reviewsCountDetail) {
      refs.reviewsCountDetail.textContent = `${state.myReviews.length} 条评价`;
    }

    // 更新徽章
    renderProfileBadges();

    // 渲染收藏列表
    const favorites = state.favorites.map((id) => restaurants.find((item) => item.id === id)).filter(Boolean);
    if (refs.favoritesList) {
      refs.favoritesList.innerHTML = favorites.length
        ? favorites.map((item) => `<button class="mini-item favorite-jump" data-id="${item.id}" type="button"><div><strong>${item.name}</strong><small>${getCampus(item.campusId).shortName} · ${getFinalPrice(item)} RMB</small></div><span class="review-stars">已存</span></button>`).join("")
        : `<div class="mini-item"><div><strong>还没有收藏</strong><small>把想回头吃的商铺先放进这里。</small></div></div>`;
    }

    // 渲染评价列表
    if (refs.personalReviewsList) {
      refs.personalReviewsList.innerHTML = state.myReviews.length
        ? state.myReviews.map((item) => `<div class="mini-item"><div><strong>${item.restaurantName}</strong><small>${item.date}</small><small>${item.text}</small></div><span class="review-stars">${item.score}.0</span></div>`).join("")
        : `<div class="mini-item"><div><strong>还没有个人评价</strong><small>你写的评价会保存在这里。</small></div></div>`;
    }

    // 分享卡片
    if (refs.shareCard) {
      refs.shareCard.innerHTML = state.shareText
        ? `<small>分享给室友 / 饭搭子</small><h3>${getSelectedRestaurant()?.name || '校味雷达'}</h3><p>${state.shareText}</p>`
        : `<small>分享给室友 / 饭搭子</small><h3>生成你的安利卡片</h3><p>在推荐页详情里点击"生成分享卡片"即可复制推荐文案。</p>`;
    }

    // 收藏跳转
    if (refs.favoritesList) {
      refs.favoritesList.querySelectorAll(".favorite-jump").forEach((button) => {
        button.addEventListener("click", () => {
          state.selectedRestaurantId = button.dataset.id;
          state.detailReviewFilter = "all";
          state.recommendDetailOpen = true;
          state.page = "recommend";
          render();
        });
      });
    }

    // 渲染设置页面头像颜色选中状态
    if (refs.avatarColorBtns) {
      refs.avatarColorBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.color === state.userProfile.avatarColor);
      });
    }
  }

  function calculateLevel(exp) {
    const levels = [
      { min: 0, title: "Lv.1 新手探索者", nextExp: 500 },
      { min: 500, title: "Lv.2 美食猎人", nextExp: 1200 },
      { min: 1200, title: "Lv.3 资深吃货", nextExp: 2500 },
      { min: 2500, title: "Lv.4 美食品鉴家", nextExp: 5000 },
      { min: 5000, title: "Lv.5 校园美食达人", nextExp: 10000 },
      { min: 10000, title: "Lv.6 传奇美食家", nextExp: 99999 },
    ];
    for (const level of levels) {
      if (exp < level.nextExp) return level;
    }
    return levels[levels.length - 1];
  }

  function renderProfileBadges() {
    if (!refs.profileBadges) return;

    const badges = [
      { id: "first_favorite", name: "首次收藏", icon: "🌟", unlocked: state.favorites.length >= 1 },
      { id: "first_review", name: "首篇评价", icon: "✍️", unlocked: state.myReviews.length >= 1 },
      { id: "streak", name: "连续打卡", icon: "🔥", unlocked: state.userProfile.exp >= 500 },
      { id: "gourmet", name: "美食品鉴家", icon: "🍜", unlocked: state.myReviews.length >= 5 },
      { id: "expert", name: "美食专家", icon: "🏆", unlocked: state.userProfile.exp >= 2500 },
      { id: "legend", name: "传奇食神", icon: "👑", unlocked: state.userProfile.exp >= 10000 },
    ];

    refs.profileBadges.innerHTML = badges.map((badge) => `
      <div class="achievement-badge ${badge.unlocked ? "" : "locked"}">
        <span class="badge-icon">${badge.icon}</span>
        <span class="badge-name">${badge.name}</span>
      </div>
    `).join("");
  }

  function saveUserProfile() {
    saveJson("campus-food-map:userProfile", state.userProfile);
  }

  function addExp(amount) {
    state.userProfile.exp += amount;
    saveUserProfile();
    renderProfile();
  }

  function getRankedRestaurants() {
    return restaurants
      .filter((item) => {
        if (state.selectedCampus !== "all" && item.campusId !== state.selectedCampus) return false;
        if (state.priceTier !== "all" && !matchesPriceTier(item, state.priceTier)) return false;
        if (state.cuisine !== "all" && item.cuisine !== state.cuisine) return false;
        if (state.scenario !== "all" && item.scenario !== state.scenario) return false;
        if (state.openNow && !isOpenNow(item.openHours)) return false;
        if (state.reservations && !supportsReservation(item)) return false;
        if (state.waitlist && !supportsWaitlist(item)) return false;
        if (state.delivery && !supportsDelivery(item)) return false;
        if (state.takeout && !supportsTakeout(item)) return false;
        if (state.searchQuery) {
          const haystack = [item.name, item.address, item.description, ...item.tags, ...item.moodTags, ...item.bestFor].join(" ").toLowerCase();
          if (!haystack.includes(state.searchQuery.toLowerCase())) return false;
        }
        return getFinalPrice(item) <= state.budget && getWalkingMinutes(item) <= state.walkingMinutes;
      })
      .sort((a, b) => {
        if (state.sort === "rating") return b.rating - a.rating;
        if (state.sort === "distance") return getWalkingMinutes(a) - getWalkingMinutes(b);
        if (state.sort === "price") return getFinalPrice(a) - getFinalPrice(b);
        return scoreRestaurant(b) - scoreRestaurant(a);
      });
  }

  function scoreRestaurant(item) {
    let score = item.rating * 10;
    score += Math.max(0, 40 - getFinalPrice(item));
    score += Math.max(0, 18 - getWalkingMinutes(item));
    if (state.quickTag === "quick" && /快|早八|课间/.test(item.bestFor.join(" ") + item.tags.join(" "))) score += 20;
    if (state.quickTag === "budget" && getFinalPrice(item) <= 25) score += 20;
    if (state.quickTag === "late" && /夜|晚/.test(item.scenario + item.bestFor.join(" ") + item.tags.join(" "))) score += 20;
    if (state.quickTag === "group" && /聚|朋友|约会/.test(item.bestFor.join(" "))) score += 20;
    return score;
  }

  function getPopularityScore(item) {
    return item.likeCount + item.favoriteCount + item.studentReviews.length * 12 + (state.likes.includes(item.id) ? 1 : 0) + (state.favorites.includes(item.id) ? 1 : 0);
  }

  function applyPreset(preset) {
    if (!preset) return;
    state.budget = preset.budget;
    state.walkingMinutes = preset.walk;
    state.groupSize = preset.groupSize;
    state.scenario = preset.scenario;
    refs.budgetInput.value = String(state.budget);
    refs.walkingInput.value = String(state.walkingMinutes);
    refs.groupInput.value = String(state.groupSize);
    resetResultsPage();
    render();
  }

  function getFilteredActivities() {
    return applyActivityStatusAndSort(getActivityBaseActivities());
  }

  function getActivityBaseActivities() {
    const now = Date.now();
    return LATEST_ACTIVITIES.filter((activity) => {
      const status = getActivityStatus(activity, now);
      if (status === "expired") return false;
      if (state.activityType !== "all" && activity.type !== state.activityType) return false;
      if (state.activityMode !== "all" && !activity.modes.includes(state.activityMode)) return false;
      return true;
    });
  }

  function applyActivityStatusAndSort(baseActivities) {
    const now = Date.now();
    return baseActivities
      .filter((activity) => {
        const status = getActivityStatus(activity, now);
        if (state.activityStatus === "live" && status !== "live") return false;
        if (state.activityStatus === "ending" && !isActivityEndingSoon(activity, now)) return false;
        if (state.activityStatus === "upcoming" && status !== "upcoming") return false;
        return true;
      })
      .sort((a, b) => {
        const statusA = getActivityStatus(a, now);
        const statusB = getActivityStatus(b, now);
        if (state.activitySort === "saving") {
          return b.saveAmount - a.saveAmount || new Date(b.publishedAt) - new Date(a.publishedAt);
        }
        if (state.activitySort === "ending") {
          if (statusA === "live" && statusB !== "live") return -1;
          if (statusA !== "live" && statusB === "live") return 1;
          return new Date(a.endAt) - new Date(b.endAt);
        }
        if (statusA === "live" && statusB !== "live") return -1;
        if (statusA !== "live" && statusB === "live") return 1;
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      });
  }

  function renderActivityStatusRow(baseActivities) {
    if (!refs.activityStatusRow) return;
    const now = Date.now();
    const counts = {
      all: baseActivities.length,
      live: baseActivities.filter((item) => getActivityStatus(item, now) === "live").length,
      ending: baseActivities.filter((item) => isActivityEndingSoon(item, now)).length,
      upcoming: baseActivities.filter((item) => getActivityStatus(item, now) === "upcoming").length,
    };

    refs.activityStatusRow.innerHTML = ACTIVITY_STATUS_OPTIONS.map((item) => `
      <button
        class="activity-status-chip ${state.activityStatus === item.id ? "is-active" : ""}"
        data-id="${item.id}"
        type="button"
      >
        <span class="activity-status-chip-label">${item.label}</span>
        <span class="activity-status-chip-count">${counts[item.id] || 0}</span>
      </button>
    `).join("");

    refs.activityStatusRow.querySelectorAll(".activity-status-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.activityStatus = chip.dataset.id;
        render();
      });
    });
  }

  function getActivityStatus(activity, now = Date.now()) {
    const start = new Date(activity.startAt).getTime();
    const end = new Date(activity.endAt).getTime();
    if (now >= start && now <= end) return "live";
    if (now < start) return "upcoming";
    return "expired";
  }

  function isActivityEndingSoon(activity, now = Date.now()) {
    if (getActivityStatus(activity, now) !== "live") return false;
    const endTs = new Date(activity.endAt).getTime();
    const remainingHours = (endTs - now) / (1000 * 60 * 60);
    return remainingHours <= 8 || isSameDay(endTs, now);
  }

  function getActivityStatusMeta(activity, now = Date.now()) {
    const status = getActivityStatus(activity, now);
    if (status === "live") {
      if (isActivityEndingSoon(activity, now)) {
        return { label: "今晚截止", className: "status-ending", timeText: `剩余 ${formatTimeDelta(new Date(activity.endAt).getTime() - now)}` };
      }
      return { label: "进行中", className: "status-live", timeText: `剩余 ${formatTimeDelta(new Date(activity.endAt).getTime() - now)}` };
    }
    return { label: "即将开始", className: "status-upcoming", timeText: `距开始 ${formatTimeDelta(new Date(activity.startAt).getTime() - now)}` };
  }

  function formatActivityWindow(activity) {
    const start = new Date(activity.startAt);
    const end = new Date(activity.endAt);
    const startLabel = `${String(start.getMonth() + 1).padStart(2, "0")}/${String(start.getDate()).padStart(2, "0")} ${String(start.getHours()).padStart(2, "0")}:${String(start.getMinutes()).padStart(2, "0")}`;
    const endLabel = `${String(end.getMonth() + 1).padStart(2, "0")}/${String(end.getDate()).padStart(2, "0")} ${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}`;
    return `${startLabel} - ${endLabel}`;
  }

  function formatTimeDelta(deltaMs) {
    const safe = Math.max(0, deltaMs);
    const hours = Math.floor(safe / (1000 * 60 * 60));
    const minutes = Math.floor((safe % (1000 * 60 * 60)) / (1000 * 60));
    if (hours <= 0) return `${Math.max(1, minutes)} 分钟`;
    return `${hours} 小时 ${String(minutes).padStart(2, "0")} 分`;
  }

  function isSameDay(tsA, tsB) {
    const dateA = new Date(tsA);
    const dateB = new Date(tsB);
    return dateA.getFullYear() === dateB.getFullYear()
      && dateA.getMonth() === dateB.getMonth()
      && dateA.getDate() === dateB.getDate();
  }

  function openRestaurantFromActivity(restaurantId, openDetail) {
    state.selectedRestaurantId = restaurantId;
    state.detailReviewFilter = "all";
    state.page = "recommend";
    state.recommendDetailOpen = Boolean(openDetail);
    render();
  }

  function navigateRestaurantFromActivity(restaurantId) {
    const target = restaurants.find((item) => item.id === restaurantId);
    if (!target) return;
    state.selectedRestaurantId = restaurantId;
    state.page = "recommend";
    state.recommendDetailOpen = false;
    render();
    setTimeout(() => jumpToRestaurantOnMap(target), 60);
  }

  function buildActivityStudentReason(activity, restaurant) {
    const reasons = [
      `${restaurant.name} 当前 ${activity.type} 活动可省 ${activity.saveAmount} RMB`,
      `券后约 ${activity.discountedPrice} RMB，均价压力更低`,
      `${getWalkingMinutes(restaurant)} 分钟可达，适合临时起意`,
    ];
    if (activity.modes.includes("支持外卖")) reasons.push("支持外卖，下课后不用排队");
    if (activity.studentOnly) reasons.push("含学生优惠，性价比更稳");
    return reasons.join("，") + "。";
  }

  function buildActivityHighlight(activity) {
    if (activity.type === "套餐") return `套餐最低只要 ${activity.discountedPrice} RMB`;
    if (activity.type === "折扣") return `折后最低约 ${activity.discountedPrice} RMB`;
    if (activity.type === "满减") return `满 ${activity.minSpend} 立减 ${activity.saveAmount} RMB`;
    return `下单立省 ${activity.saveAmount} RMB，最低约 ${activity.discountedPrice} RMB`;
  }

  function applyQuickTag(tag) {
    state.quickTag = tag;
    if (tag === "quick") {
      state.scenario = "快餐补能";
      state.budget = 28;
      state.walkingMinutes = 8;
    } else if (tag === "budget") {
      state.scenario = "all";
      state.budget = 22;
      state.walkingMinutes = 12;
    } else if (tag === "late") {
      state.scenario = "夜宵续命";
      state.budget = 32;
      state.walkingMinutes = 15;
    } else if (tag === "group") {
      state.scenario = "朋友聚餐";
      state.budget = 50;
      state.walkingMinutes = 18;
    }
    refs.budgetInput.value = String(state.budget);
    refs.walkingInput.value = String(state.walkingMinutes);
    refs.scenarioFilter.value = state.scenario;
    resetResultsPage();
    render();
  }

  function handleAiPrompt(promptText) {
    const sourceInput = refs.aiTabInput || refs.searchInput;
    const rawText = promptText || sourceInput.value.trim();
    if (!rawText) return;

    state.aiPromptText = rawText;
    state.page = "ai";
    state.aiHasSearched = true;

    // 显示加载状态
    if (refs.aiLoading) {
      refs.aiLoading.classList.remove("hidden");
    }
    if (refs.aiResultsLayout) {
      refs.aiResultsLayout.classList.add("hidden");
    }

    // 模拟AI分析延迟
    setTimeout(() => {
      // 使用原始文本以支持中文匹配
      state.aiRecommendations = getAiRecommendations(rawText, 5);
      if (!state.aiRecommendations.length) {
        state.aiRecommendations = restaurants.slice(0, 5).map((item) => ({
          item,
          score: item.rating * 10,
          reasons: [`人均 ${item.averagePrice} RMB`, `${getWalkingMinutes(item)} 分钟可达`, formatOpenStatus(item.openHours)],
        }));
      }
      state.selectedAiRestaurantId = state.aiRecommendations[0]?.item?.id || null;

      // 隐藏加载状态，显示结果
      if (refs.aiLoading) {
        refs.aiLoading.classList.add("hidden");
      }
      if (refs.aiResultsLayout) {
        refs.aiResultsLayout.classList.remove("hidden");
      }

      // 添加到历史记录
      if (state.aiRecommendations.length > 0) {
        state.aiHistory.unshift({
          prompt: state.aiPromptText,
          timestamp: new Date().toISOString(),
          result: state.aiRecommendations[0].item.name
        });
        if (state.aiHistory.length > 10) {
          state.aiHistory.pop();
        }
      }

      render();
    }, 800); // 800ms 模拟加载时间
  }

  function handleQuickTagClick(e) {
    const btn = e.target.closest(".ai-tag-btn");
    if (!btn) return;
    const prompt = btn.dataset.prompt;
    if (refs.aiTabInput) {
      refs.aiTabInput.value = prompt;
    }
    state.aiHasSearched = false;
    state.aiRecommendations = [];
    state.selectedAiRestaurantId = null;
    state.aiPromptText = "";
    if (state.page === "ai") {
      renderAiTab();
    }
  }

  function openAiTabFromToolbar() {
    if (refs.aiTabInput) refs.aiTabInput.value = refs.searchInput?.value.trim() || "";
    state.page = "ai";
    state.aiHasSearched = false;
    state.aiRecommendations = [];
    state.selectedAiRestaurantId = null;
    render();
  }

  function toggleBinaryFilter(key) {
    state[key] = !state[key];
    resetResultsPage();
    render();
  }

  function closeFilterDrawer() {
    state.filterDrawerOpen = false;
    render();
  }

  function locateUser(options = {}) {
    const { silent = false } = options;
    if (!navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        state.userLocation = [position.coords.latitude, position.coords.longitude];
        renderMap();
        if (map) map.setView(state.userLocation, 15);
      },
      () => {
        if (!silent) console.warn("定位失败，请检查浏览器权限。");
      }
    );
  }

  let countdownValue = 30;
  let countdownInterval = null;

  function startAutoRefresh() {
    stopAutoRefresh(); // 先清除之前的定时器
    countdownValue = 30;

    // 更新倒计时显示
    if (refs.countdown) {
      refs.countdown.textContent = String(countdownValue);
    }

    // 倒计时
    countdownInterval = setInterval(() => {
      countdownValue--;
      if (refs.countdown) {
        refs.countdown.textContent = String(countdownValue);
      }
      if (countdownValue <= 0) {
        countdownValue = 30;
      }
    }, 1000);

    // 数据刷新
    state.autoRefreshInterval = setInterval(() => {
      // 模拟数据变化 - 随机增加一些点赞数
      restaurants.forEach((restaurant) => {
        if (Math.random() > 0.7) {
          restaurant.likeCount += Math.floor(Math.random() * 3);
        }
      });
      renderRanking();
      updateLastRefreshTime();
      countdownValue = 30;
      if (refs.countdown) {
        refs.countdown.textContent = "30";
      }
    }, 30000); // 每 30 秒刷新一次

    // 更新在线人数
    updateOnlineCount();
  }

  function stopAutoRefresh() {
    if (state.autoRefreshInterval) {
      clearInterval(state.autoRefreshInterval);
      state.autoRefreshInterval = null;
    }
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function updateLastRefreshTime() {
    if (refs.lastRefresh) {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
      refs.lastRefresh.textContent = `最后更新: ${timeStr}`;
    }
  }

  function updateOnlineCount() {
    if (refs.onlineCount) {
      // 模拟在线人数
      const count = 800 + Math.floor(Math.random() * 600);
      refs.onlineCount.textContent = count.toLocaleString();
    }
  }

  function resetFilters() {
    state.selectedCampus = "all";
    state.budget = 35;
    state.walkingMinutes = 12;
    state.groupSize = 2;
    state.priceTier = "all";
    state.cuisine = "all";
    state.scenario = "all";
    state.openNow = true;
    state.reservations = false;
    state.waitlist = true;
    state.delivery = false;
    state.takeout = false;
    state.searchQuery = "";
    state.quickTag = "quick";
    state.recommendDetailOpen = false;
    resetResultsPage();
    state.filterDrawerOpen = false;
    refs.budgetInput.value = String(state.budget);
    refs.walkingInput.value = String(state.walkingMinutes);
    refs.groupInput.value = String(state.groupSize);
    refs.searchInput.value = "";
    if (refs.aiTabInput) refs.aiTabInput.value = "";
    state.aiRecommendations = [];
    state.aiPromptText = "";
    state.aiHasSearched = false;
    state.selectedAiRestaurantId = null;
    syncFilterDraftFromState();
    render();
  }

  function getAiRecommendations(prompt, limit = 5) {
    const intent = parseAiIntent(prompt);

    // 直接对所有店铺评分并排序，返回结果
    const candidates = restaurants
      .map((item) => ({
        item,
        score: scoreRestaurantForIntent(item, intent),
        reasons: buildAiReasons(item, intent),
      }))
      .sort((a, b) => b.score - a.score);

    return candidates.slice(0, limit);
  }

  function parseAiIntent(prompt) {
    const intent = {
      budget: 35,
      maxWalk: 12,
      quickTag: "quick",
      cuisine: "all",
      openNow: true,
      sceneKeyword: "",
    };
    if (/夜|晚自习|宵/.test(prompt)) {
      intent.quickTag = "late";
      intent.sceneKeyword = "夜";
      intent.maxWalk = 15;
    } else if (/聚|朋友|社团|一起|约会/.test(prompt)) {
      intent.quickTag = "group";
      intent.sceneKeyword = "聚";
      intent.maxWalk = 18;
    } else if (/便宜|预算|省|性价比/.test(prompt)) {
      intent.quickTag = "budget";
      intent.maxWalk = 12;
    }

    if (/轻食|沙拉|低脂|健康/.test(prompt)) intent.cuisine = "轻食";
    if (/火锅/.test(prompt)) intent.cuisine = "火锅";
    if (/不辣|清淡/.test(prompt)) intent.sceneKeyword = "清淡";

    const budgetMatch = prompt.match(/(\d{2})\s*块|(\d{2})\s*rmb|(\d{2})\s*元/);
    if (budgetMatch) {
      const value = Number(budgetMatch[1] || budgetMatch[2] || budgetMatch[3]);
      if (!Number.isNaN(value)) intent.budget = clamp(value, 15, 80);
    } else if (/20/.test(prompt)) {
      intent.budget = 20;
    } else if (/30/.test(prompt)) {
      intent.budget = 30;
    }

    const walkMatch = prompt.match(/(\d{1,2})\s*分钟/);
    if (walkMatch) intent.maxWalk = clamp(Number(walkMatch[1]), 5, 30);
    return intent;
  }

  function scoreRestaurantForIntent(item, intent) {
    let score = item.rating * 10;
    const finalPrice = getFinalPrice(item);
    const walk = getWalkingMinutes(item);
    score += Math.max(0, 40 - finalPrice);
    score += Math.max(0, 20 - walk);
    if (finalPrice <= intent.budget) score += 20;
    if (walk <= intent.maxWalk) score += 12;
    if (intent.quickTag === "late" && /夜|晚/.test(item.scenario + item.tags.join(" ") + item.bestFor.join(" "))) score += 20;
    if (intent.quickTag === "group" && /聚|朋友|约会/.test(item.scenario + item.bestFor.join(" "))) score += 18;
    if (intent.quickTag === "budget" && finalPrice <= 25) score += 18;
    if (intent.sceneKeyword && (item.scenario + item.description + item.tags.join(" ")).includes(intent.sceneKeyword)) score += 10;
    if (hasStudentDiscount(item)) score += 8;
    return score;
  }

  function buildAiReasons(item, intent) {
    const reasons = [];
    const finalPrice = getFinalPrice(item);
    const walk = getWalkingMinutes(item);
    reasons.push(`到手价预估 ${finalPrice} RMB（预算上限 ${intent.budget} RMB）`);
    reasons.push(`${walk} 分钟可达`);
    reasons.push(formatOpenStatus(item.openHours));
    reasons.push(`匹配场景：${item.scenario}`);
    if (hasStudentDiscount(item)) reasons.push("支持学生优惠");
    return reasons.slice(0, 4);
  }

  function jumpToRestaurantOnMap(item) {
    if (!map) return;
    state.selectedRestaurantId = item.id;
    renderMap();
    map.setView([item.lat, item.lng], 16, { animate: true });
    if (refs.mapStage) {
      refs.mapStage.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }
  }

  function getServiceModeTags(item) {
    const modeTags = [];
    if (supportsDelivery(item)) modeTags.push("外卖");
    if (supportsReservation(item) || /聚|双人|多人|套餐/.test(item.scenario + item.tags.join(" ") + item.bestFor.join(" "))) {
      modeTags.push("团购");
    }
    if (!modeTags.length) {
      // 每家店都展示模式标签：无明显特征时给一个默认模式
      if (item.averagePrice >= 30 || /聚|约会/.test(item.scenario + item.bestFor.join(" "))) {
        modeTags.push("团购");
      } else {
        modeTags.push("外卖");
      }
    }
    return unique(modeTags).slice(0, 2);
  }

  function getRestaurantDisplayTags(item) {
    const nonModeTags = item.tags.filter((tag) => !/外卖|团购|堂食|自提/.test(tag));
    const tags = [...nonModeTags.slice(0, 2), OPERATIONS[item.id].trust[0], item.cuisine];
    if (hasStudentDiscount(item)) tags.unshift("学生优惠");
    return unique(tags).slice(0, 6);
  }

  function getRestaurantDetailTags(item) {
    const tags = [...item.tags, ...OPERATIONS[item.id].trust, ...OPERATIONS[item.id].health];
    if (hasStudentDiscount(item)) tags.unshift("学生优惠");
    return unique(tags).slice(0, 7);
  }

  function hasStudentDiscount(item) {
    return (OPERATIONS[item.id]?.discount || 0) >= 3;
  }

  function renderTagPill(tag) {
    return `<span class="pill pill-tag ${getTagToneClass(tag)}">${tag}</span>`;
  }

  function getTagToneClass(tag) {
    if (/学生优惠|折扣|最便宜|月末/.test(tag)) return "tone-discount";
    if (/夜|深夜/.test(tag)) return "tone-night";
    if (/轻食|少油|清淡|高蛋白/.test(tag)) return "tone-health";
    if (/外卖|团购|堂食|自提/.test(tag)) return "tone-mode";
    if (/聚|约会|朋友/.test(tag)) return "tone-social";
    if (/出餐|稳定|实拍|证照|透明/.test(tag)) return "tone-trust";
    return "tone-default";
  }

  function resetResultsPage() {
    state.resultsPage = 1;
  }

  function renderResultsPagination(totalPages, totalCount) {
    if (!refs.resultsPagination) return;
    if (totalCount <= RESULTS_PAGE_SIZE) {
      refs.resultsPagination.innerHTML = "";
      refs.resultsPagination.classList.add("hidden");
      return;
    }

    refs.resultsPagination.classList.remove("hidden");
    refs.resultsPagination.innerHTML = `
      <button class="page-jump ${state.resultsPage === 1 ? "is-disabled" : ""}" type="button" data-page="${Math.max(1, state.resultsPage - 1)}">上一页</button>
      ${Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        return `<button class="page-jump ${page === state.resultsPage ? "is-active" : ""}" type="button" data-page="${page}">${page}</button>`;
      }).join("")}
      <button class="page-jump ${state.resultsPage === totalPages ? "is-disabled" : ""}" type="button" data-page="${Math.min(totalPages, state.resultsPage + 1)}">下一页</button>
    `;

    refs.resultsPagination.querySelectorAll(".page-jump").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("is-disabled")) return;
        const nextPage = Number(button.dataset.page);
        if (nextPage === state.resultsPage) return;
        state.resultsPage = nextPage;
        renderResults();
        refs.restaurantList?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function saveReview(event) {
    event.preventDefault();
    const current = getSelectedRestaurant();
    const text = refs.reviewText.value.trim();
    if (!current || !text) return;
    state.myReviews = [
      {
        id: String(Date.now()),
        restaurantId: current.id,
        restaurantName: current.name,
        score: Number(refs.reviewRating.value),
        text,
        date: new Date().toISOString().slice(0, 10),
        likes: 0,
      },
      ...state.myReviews,
    ];
    localStorage.setItem("campus-food-map:reviews", JSON.stringify(state.myReviews));
    // 提交评价获得经验值
    addExp(20);
    refs.reviewText.value = "";
    refs.reviewRating.value = "5";
    render();
  }

  function toggleCurrent(key, storageKey) {
    const current = getSelectedRestaurant();
    if (!current) return;
    const wasAdded = !state[key].includes(current.id);
    state[key] = wasAdded ? [...state[key], current.id] : state[key].filter((item) => item !== current.id);
    localStorage.setItem(storageKey, JSON.stringify(state[key]));
    // 收藏或点赞获得经验值
    if (wasAdded) {
      const exp = key === "favorites" ? 15 : 5;
      addExp(exp);
    }
    render();
  }

  function getSelectedRestaurant() {
    return restaurants.find((item) => item.id === state.selectedRestaurantId) || restaurants[0];
  }

  function getCampus(id) {
    return campuses.find((item) => item.id === id);
  }

  function getWalkingMinutes(item) {
    const campus = getCampus(item.campusId);
    const gate = campus.gates[0];
    const meters = haversineMeters(gate.lat, gate.lng, item.lat, item.lng);
    return Math.max(3, Math.round(meters / 82));
  }

  function supportsReservation(item) {
    return ["朋友聚餐", "约会聊天"].includes(item.scenario) || item.averagePrice >= 32;
  }

  function supportsWaitlist(item) {
    return item.favoriteCount >= 150 || item.studentReviews.length >= 3;
  }

  function supportsDelivery(item) {
    return /送/.test(OPERATIONS[item.id].pickup);
  }

  function supportsTakeout(item) {
    return /提/.test(OPERATIONS[item.id].pickup) || supportsDelivery(item);
  }

  function matchesPriceTier(item, tier) {
    const price = getFinalPrice(item);
    if (tier === "low") return price <= 20;
    if (tier === "mid") return price > 20 && price <= 35;
    if (tier === "high") return price > 35;
    return true;
  }

  function priceTierLabel(tier) {
    if (tier === "low") return "20 元内";
    if (tier === "mid") return "20-35 元";
    if (tier === "high") return "35 元以上";
    return "不限";
  }

  function getLatestReview(item) {
    return item.studentReviews[0] || { text: "暂时还没有最新评论。" };
  }

  function priceSymbol(item) {
    const price = getFinalPrice(item);
    if (price <= 20) return "¥";
    if (price <= 35) return "¥¥";
    return "¥¥¥";
  }

  function renderRatingBlocks(rating) {
    const full = Math.floor(rating);
    const hasHalf = rating - full >= 0.5;
    return Array.from({ length: 5 }, (_, index) => {
      const stateClass = index < full ? "is-full" : index === full && hasHalf ? "is-half" : "is-empty";
      return `<span class="rating-block ${stateClass}"></span>`;
    }).join("");
  }

  function isOpenNow(openHours) {
    const match = openHours.match(/(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})/);
    if (!match) return true;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const openMinutes = Number(match[1]) * 60 + Number(match[2]);
    const closeMinutes = Number(match[3]) * 60 + Number(match[4]);
    if (closeMinutes < openMinutes) {
      return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
    }
    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  }

  function formatOpenStatus(openHours) {
    return isOpenNow(openHours) ? `Open now · ${openHours}` : `Closed · ${openHours}`;
  }

  function getActiveFilterCount() {
    let count = 0;
    if (state.openNow) count += 1;
    if (state.priceTier !== "all") count += 1;
    if (state.cuisine !== "all") count += 1;
    if (state.scenario !== "all") count += 1;
    if (state.budget !== 35) count += 1;
    if (state.walkingMinutes !== 12) count += 1;
    if (state.groupSize !== 2) count += 1;
    if (state.reservations) count += 1;
    if (state.waitlist) count += 1;
    if (state.delivery) count += 1;
    if (state.takeout) count += 1;
    return count;
  }

  function getFinalPrice(item) {
    const op = OPERATIONS[item.id];
    const rawPrice = item.averagePrice + op.packagingFee + op.deliveryFee - op.discount;
    return Math.max(8, Math.round(rawPrice));
  }

  function buildLatestActivities() {
    const now = Date.now();
    const typeCycle = ["满减", "折扣", "套餐", "赠品"];

    return restaurants.flatMap((item, index) => {
      const seed = Math.abs(hashString(item.id)) + index * 11;
      const type = typeCycle[seed % typeCycle.length];
      const basePrice = getFinalPrice(item);
      const saveAmount = Math.max(3, (OPERATIONS[item.id]?.discount || 2) + (seed % 4));
      const minSpend = Math.max(20, item.averagePrice + 8 + (seed % 3) * 4);
      const discountedPrice = Math.max(8, basePrice - saveAmount);
      const modeTags = getServiceModeTags(item).map((mode) => (mode === "外卖" ? "支持外卖" : mode));
      const copy = buildActivityCopy(type, saveAmount, minSpend, item);
      const liveStart = new Date(now - ((seed % 6) + 1) * 60 * 60 * 1000);
      const liveEnd = new Date(now + ((seed % 22) + 4) * 60 * 60 * 1000);
      const nextStart = new Date(now + ((seed % 30) + 10) * 60 * 60 * 1000);
      const nextEnd = new Date(nextStart.getTime() + ((seed % 8) + 4) * 60 * 60 * 1000);

      const shared = {
        restaurantId: item.id,
        campusId: item.campusId,
        restaurantName: item.name,
        type,
        modes: unique(modeTags).slice(0, 2),
        minSpend,
        saveAmount,
        discountedPrice,
        studentOnly: hasStudentDiscount(item),
      };

      return [
        {
          ...shared,
          id: `${item.id}-live`,
          title: copy.liveTitle,
          subtitle: copy.liveSubtitle,
          startAt: liveStart.toISOString(),
          endAt: liveEnd.toISOString(),
          publishedAt: new Date(now - ((seed % 36) + 1) * 60 * 60 * 1000).toISOString(),
          rules: [
            `单笔满 ${minSpend} RMB 可用，最高可省 ${saveAmount} RMB`,
            shared.modes.includes("支持外卖") ? "支持外卖下单核销，晚高峰建议提前下单" : "到店核销更稳，晚餐高峰建议错峰",
            "不与店内其它满减叠加，可与会员积分同享",
          ],
        },
        {
          ...shared,
          id: `${item.id}-next`,
          title: `${copy.nextTitle}（预告）`,
          subtitle: copy.nextSubtitle,
          startAt: nextStart.toISOString(),
          endAt: nextEnd.toISOString(),
          publishedAt: new Date(now - ((seed % 12) + 1) * 60 * 60 * 1000).toISOString(),
          rules: [
            `活动开启后单笔满 ${Math.max(18, minSpend - 4)} RMB 可用`,
            "预热活动可提前收藏，开场前 30 分钟提醒更有效",
            "优惠名额按先到先得，建议尽量提早下单",
          ],
        },
      ];
    });
  }

  function buildActivityCopy(type, saveAmount, minSpend, item) {
    if (type === "满减") {
      return {
        liveTitle: `满 ${minSpend} 减 ${saveAmount}，下课就能用`,
        liveSubtitle: `适合 ${item.scenario}，实付压力更低，适配学生预算。`,
        nextTitle: `下个时段满 ${Math.max(18, minSpend - 4)} 减 ${Math.max(2, saveAmount - 1)}`,
        nextSubtitle: "晚高峰前开放，适合先收藏后下单。",
      };
    }
    if (type === "折扣") {
      const discount = Math.max(6, 10 - Math.min(4, saveAmount - 2));
      return {
        liveTitle: `招牌餐限时 ${discount} 折`,
        liveSubtitle: `热门菜品折扣中，适合快速决策，不用翻很久评价。`,
        nextTitle: `下一档招牌餐 ${Math.min(9, discount + 1)} 折`,
        nextSubtitle: "预告场次时段更长，适合多人一起下单。",
      };
    }
    if (type === "套餐") {
      return {
        liveTitle: `双人套餐立减 ${saveAmount + 2}`,
        liveSubtitle: "聚餐场景更划算，宿舍拼单成本更可控。",
        nextTitle: `晚间套餐再减 ${Math.max(3, saveAmount - 1)}`,
        nextSubtitle: "适合社团活动后补能，活动时段到深夜。",
      };
    }
    return {
      liveTitle: `下单送饮品 + 立减 ${Math.max(2, saveAmount - 1)}`,
      liveSubtitle: "赠品活动可叠加学生优惠，体验更完整。",
      nextTitle: "夜宵档加赠小食",
      nextSubtitle: "适合夜间学习后补给，活动结束较晚。",
    };
  }

  function buildReasonText(item) {
    const reasons = [];
    reasons.push(`均价 ${item.averagePrice} RMB/人`);
    if (getFinalPrice(item) <= state.budget) reasons.push(`到手价预估 ${getFinalPrice(item)} RMB`);
    if (getWalkingMinutes(item) <= state.walkingMinutes) reasons.push(`${getWalkingMinutes(item)} 分钟可达`);
    reasons.push(OPERATIONS[item.id].trust[0]);
    return reasons.join("，");
  }

  function buildShareText(item) {
    return `我在校味雷达里刷到 ${item.name}（${getCampus(item.campusId).name}），均价 ${item.averagePrice} RMB/人，${buildReasonText(item)}。`;
  }

  function getQuickTagLabel() {
    return QUICK_TAGS.find((item) => item.id === state.quickTag)?.label || "下课快吃";
  }

  function buildCampusOptions() {
    return [{ id: "all", label: "联盟总览" }].concat(campuses.map((item) => ({ id: item.id, label: item.name })));
  }

  function renderChipRow(container, options, selected, onSelect) {
    container.innerHTML = options.map((item) => `<button class="chip ${selected === item.id ? "is-active" : ""}" data-id="${item.id}" type="button">${item.label}</button>`).join("");
    container.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => onSelect(chip.dataset.id)));
  }

  function hydrateSelect(select, options, allLabel) {
    select.innerHTML = options.map((item) => `<option value="${item}">${item === "all" ? allLabel : item}</option>`).join("");
  }

  function flashCopy(text) {
    return copyText(text).then(() => {
      if (refs.copyShareCard) {
        refs.copyShareCard.textContent = "已复制分享文案";
        setTimeout(() => {
          refs.copyShareCard.textContent = "复制分享文案";
        }, 1200);
      }
    });
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const toRad = (value) => (value * Math.PI) / 180;
    const earth = 6371000;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return earth * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function hashString(value) {
    return Array.from(String(value)).reduce((acc, char) => ((acc << 5) - acc + char.charCodeAt(0)) | 0, 0);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function unique(list) {
    return Array.from(new Set(list));
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
  }
  function renderAiTab() {
    if (!refs.aiTabList || !refs.aiTabResultSummary) return;

    const recommendations = state.aiRecommendations || [];
    const shouldShowResults = state.aiHasSearched;

    if (refs.aiResultsLayout) {
      refs.aiResultsLayout.classList.toggle("hidden", !shouldShowResults);
    }

    if (!state.aiHasSearched) {
      refs.aiTabResultSummary.textContent = "输入需求后开始推荐";
      if (refs.aiDetailEmpty) refs.aiDetailEmpty.classList.remove("hidden");
      if (refs.aiDetailContent) refs.aiDetailContent.innerHTML = "";
      return;
    }

    refs.aiTabResultSummary.textContent = recommendations.length
      ? `根据 "${state.aiPromptText}" 为你精选了 ${recommendations.length} 家店`
      : "没有找到合适的店铺";

    if (!recommendations.length) {
      refs.aiTabList.innerHTML = `<div class="results-empty"><h3>暂无匹配结果</h3><p>可以换个描述，或者放宽预算和距离条件。</p></div>`;
      if (refs.aiDetailEmpty) refs.aiDetailEmpty.classList.remove("hidden");
      if (refs.aiDetailContent) refs.aiDetailContent.innerHTML = "";
      return;
    }

    refs.aiTabList.innerHTML = recommendations.map((entry, index) => `
      <article class="ai-result-card ${state.selectedAiRestaurantId === entry.item.id ? "is-selected" : ""}" data-id="${entry.item.id}">
        <img class="ai-result-image" src="${entry.item.imageUrl}" alt="${entry.item.name}" loading="lazy" />
        <div class="ai-result-body">
          <div class="ai-result-name">${entry.item.name}</div>
          <div class="ai-result-meta">
            <span>${getCampus(entry.item.campusId).name}</span>
            <span>·</span>
            <span>${entry.item.cuisine}</span>
          </div>
          <div class="ai-result-stats">
            <span class="ai-result-price">¥${getFinalPrice(entry.item)}</span>
            <span class="ai-result-rating">★ ${entry.item.rating.toFixed(1)}</span>
            <span>${getWalkingMinutes(entry.item)}分钟</span>
          </div>
          <div class="ai-result-reason">
            <span>💡</span> ${entry.reasons[0] || "适合你的需求"}
          </div>
        </div>
      </article>
    `).join("");

    // 渲染历史记录
    if (refs.aiHistoryList) {
      if (state.aiHistory.length > 0) {
        refs.aiHistoryList.innerHTML = state.aiHistory.map((h) => `
          <div class="ai-history-item" data-prompt="${h.prompt}">
            <span class="ai-history-prompt">${h.prompt}</span>
            <span class="ai-history-time">${formatTimeAgo(h.timestamp)}</span>
          </div>
        `).join("");
        refs.aiHistoryList.querySelectorAll(".ai-history-item").forEach(item => {
          item.addEventListener("click", () => {
            handleAiPrompt(item.dataset.prompt);
          });
        });
      } else {
        refs.aiHistoryList.innerHTML = '<p class="ai-history-empty">暂无推荐历史</p>';
      }
    }

    // 点击卡片选择店铺
    if (refs.aiTabList) {
      refs.aiTabList.querySelectorAll(".ai-result-card").forEach((card) => {
        card.addEventListener("click", () => {
          state.selectedAiRestaurantId = card.dataset.id;
          renderAiDetail();
          renderAiTab(); // 重新渲染以更新选中状态
        });
      });
    }

    // 渲染右侧详情
    renderAiDetail();
  }

  function renderAiDetail() {
    if (!refs.aiDetailPanel || !refs.aiDetailContent || !refs.aiDetailEmpty) return;

    const item = restaurants.find(r => r.id === state.selectedAiRestaurantId);
    if (!item) {
      refs.aiDetailEmpty.classList.remove("hidden");
      refs.aiDetailContent.innerHTML = "";
      return;
    }

    refs.aiDetailEmpty.classList.add("hidden");
    refs.aiDetailContent.innerHTML = `
      <div class="detail-content">
        <img class="detail-cover" src="${item.imageUrl}" alt="${item.name}" />
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <p class="detail-campus">${getCampus(item.campusId).name}</p>
              <h2>${item.name}</h2>
            </div>
            <div class="detail-score"><span>★ ${item.rating.toFixed(1)}</span></div>
          </div>
          <p class="detail-description">${item.description}</p>
          <div class="tag-row">${item.tags.slice(0, 4).map(tag => `<span class="pill">${tag}</span>`).join("")}</div>
          <div class="detail-stats">
            <div><span>人均</span><strong>¥${getFinalPrice(item)}</strong></div>
            <div><span>距离</span><strong>${getWalkingMinutes(item)}分钟</strong></div>
            <div><span>点赞</span><strong>${item.likeCount}</strong></div>
            <div><span>收藏</span><strong>${item.favoriteCount}</strong></div>
          </div>
          <div class="reason-box">
            <span>推荐理由</span>
            <p>${state.aiRecommendations.find(r => r.item.id === item.id)?.reasons?.join("，") || "适合你的需求"}</p>
          </div>
        </div>
      </div>
    `;
  }

  function formatTimeAgo(timestamp) {
    const now = new Date();
    const then = new Date(timestamp);
    const diff = Math.floor((now - then) / 1000);
    if (diff < 60) return "刚刚";
    if (diff < 3600) return Math.floor(diff / 60) + "分钟前";
    if (diff < 86400) return Math.floor(diff / 3600) + "小时前";
    return Math.floor(diff / 86400) + "天前";
  }
})();
