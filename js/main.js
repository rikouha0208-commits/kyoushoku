// 全局变量
let isSelecting = false;
let selectionInterval;
let allFoods = [];
let previousSelections = [];
let selectedCategory = 'all';
let starCount = 50; // 背景星星数量

// 预设食物数据
const foodData = {
    chinese: [
        { name: '宮保鶏丁', icon: '🍗', spicy: 1, calories: 3 },
        { name: '麻婆豆腐', icon: '🍮', spicy: 2, calorie: 2 },
        { name: '北京ダック', icon: '🦆', spicy: 0, calorie: 4 },
        { name: '水煮魚', icon: '🐟', spicy: 2, calorie: 3 },
        { name: '炒飯', icon: '🍚', spicy: 0, calorie: 3 },
        { name: '餃子', icon: '🥟', spicy: 0, calorie: 3 },
        { name: '火鍋', icon: '🍲', spicy: 1, calorie: 4 },
        { name: '小籠包', icon: '🥟', spicy: 0, calorie: 3 },
        { name: '麺', icon: '🍜', spicy: 1, calorie: 2 },
    ],
    western: [
        { name: 'ステーキ', icon: '🥩', spicy: 0, calorie: 4 },
        { name: 'ピザ', icon: '🍕', spicy: 0, calorie: 5 },
        { name: 'スパゲッティ', icon: '🍝', spicy: 1, calorie: 3 },
        { name: 'ハンバーガー', icon: '🍔', spicy: 0, calorie: 5 },
        { name: 'サラダ', icon: '🥗', spicy: 0, calorie: 1 },
        { name: 'フライドチキン', icon: '🍗', spicy: 0, calorie: 5 },
        { name: 'フライドポテト', icon: '🍟', spicy: 0, calorie: 4 },
        { name: 'サンドイッチ', icon: '🥪', spicy: 0, calorie: 3 }
    ],
    japanese: [
        { name: '寿司', icon: '🍣', spicy: 0, calorie: 2 },
        { name: 'ラーメン', icon: '🍜', spicy: 1, calorie: 3 },
        { name: '刺身', icon: '🍣', spicy: 0, calorie: 2 },
        { name: '天ぷら', icon: '🍤', spicy: 0, calorie: 4 },
        { name: '焼肉', icon: '🍢', spicy: 0, calorie: 3 },
        { name: '大阪焼き', icon: '🥞', spicy: 0, calorie: 3 },
        { name: 'うどん', icon: '🍜', spicy: 0, calorie: 2 },
        { name: 'サーモン刺身', icon: '🍣', spicy: 0, calorie: 2 },
        { name: 'うな丼', icon: '🍚', spicy: 0, calorie: 4 },
        { name: '豚骨ラーメン', icon: '🍜', spicy: 1, calorie: 4 },
        { name: '味噌汁', icon: '🍲', spicy: 0, calorie: 1 },
        { name: '玉子焼き', icon: '🍳', spicy: 0, calorie: 2 },
        { name: 'たこ焼き', icon: '🍡', spicy: 0, calorie: 3 },
        { name: '日本風カレーライス', icon: '🍛', spicy: 1, calorie: 4 },
        { name: '日本風フライドチキン', icon: '🍗', spicy: 0, calorie: 5 }
    ],
    korean: [
        { name: '韓国焼肉', icon: '🥩', spicy: 0, calorie: 4 },
        { name: '石焼きビビンバ', icon: '🍚', spicy: 1, calorie: 3 },
        { name: '部队鍋', icon: '🍲', spicy: 1, calorie: 4 },
        { name: '冷麺', icon: '🍜', spicy: 0, calorie: 2 },
        { name: '韓国風フライドチキン', icon: '🍗', spicy: 0, calorie: 5 },
        { name: 'キムチ', icon: '🥬', spicy: 2, calorie: 1 }
    ],
    fastfood: [
        { name: 'ハンバーガー', icon: '🍔', spicy: 0, calorie: 5 },
        { name: 'フライドチキン', icon: '🍗', spicy: 0, calorie: 5 },
        { name: 'フライドポテト', icon: '🍟', spicy: 0, calorie: 4 },
        { name: 'ピザ', icon: '🍕', spicy: 0, calorie: 5 },
        { name: 'サンドイッチ', icon: '🥪', spicy: 0, calorie: 3 },
        { name: 'ホットドッグ', icon: '🌭', spicy: 0, calorie: 4 },
        { name: 'チキンナゲット', icon: '🍗', spicy: 0, calorie: 5 }
    ],
    dessert: [
        { name: 'アイスクリーム', icon: '🍦', spicy: 0, calorie: 3 },
        { name: 'ケーキ', icon: '🍰', spicy: 0, calorie: 5 },
        { name: 'チョコレート', icon: '🍫', spicy: 0, calorie: 5 },
        { name: 'フルーツサラダ', icon: '🥗', spicy: 0, calorie: 1 },
        { name: 'クッキー', icon: '🍪', spicy: 0, calorie: 4 },
        { name: 'プリン', icon: '🍮', spicy: 0, calorie: 3 },
        { name: 'ドーナツ', icon: '🍩', spicy: 0, calorie: 5 }
    ]
};

// 推荐餐厅数据
const restaurantData = {
    chinese: [
        { name: '福満庭', rating: 4.8, address: '東京都中央区銀座8-10-12', phone: '03-1234-5678', tags: ['中華料理', '四川料理', '高級'] },
        { name: '老北京ダック店', rating: 4.6, address: '東京都新宿区新宿3-14-15', phone: '03-8765-4321', tags: ['中華料理', '北京料理', '老舗'] },
        { name: '江南小館', rating: 4.5, address: '東京都渋谷区渋谷1-2-3', phone: '03-1357-9246', tags: ['中華料理', '江蘇浙江料理', '精緻'] },
        { name: '川湘人家', rating: 4.7, address: '東京都港区六本木5-6-7', phone: '03-2468-1357', tags: ['中華料理', '四川料理', '本格'] },
        { name: '餃子王', rating: 4.6, address: '東京都千代田区丸の内1-8-9', phone: '03-3456-7890', tags: ['中華料理', '餃子', '北方料理'] },
        { name: '小籠包専門店', rating: 4.7, address: '東京都台東区浅草2-10-11', phone: '03-4567-8901', tags: ['中華料理', '小籠包', '点心'] },
        { name: '火鍋楽園', rating: 4.8, address: '東京都品川区品川4-12-13', phone: '03-5678-9012', tags: ['中華料理', '火鍋', '四川'] },
        { name: '炒飯大師', rating: 4.5, address: '東京都目黒区目黒3-15-16', phone: '03-6789-0123', tags: ['中華料理', '炒飯', '広東'] },
        { name: '麺の家', rating: 4.4, address: '東京都世田谷区世田谷5-17-18', phone: '03-7890-1234', tags: ['中華料理', '麺', '西北'] },
        { name: '水煮魚専門店', rating: 4.6, address: '東京都豊島区池袋1-19-20', phone: '03-8901-2345', tags: ['中華料理', '水煮魚', '四川料理'] }
    ],
    western: [
        { name: 'ブルーノート西レストラン', rating: 4.9, address: '東京都中央区銀座7-8-9', phone: '03-9876-5432', tags: ['洋食', 'ステーキ', 'ロマンチック'] },
        { name: 'イタリアン風情', rating: 4.6, address: '東京都港区青山3-4-5', phone: '03-6543-2198', tags: ['洋食', 'イタリア料理', 'ロマンチック'] },
        { name: 'アメリカンハンバーガーキング', rating: 4.3, address: '東京都新宿区新宿4-5-6', phone: '03-3216-5498', tags: ['洋食', 'ファストフード', 'アメリカン'] },
        { name: 'フレンチ風情', rating: 4.7, address: '東京都港区麻布十番2-3-4', phone: '03-8765-4321', tags: ['洋食', 'フランス料理', '高級'] },
        { name: 'ピザヘブン', rating: 4.5, address: '東京都渋谷区道玄坂1-2-3', phone: '03-1234-5678', tags: ['洋食', 'ピザ', 'イタリアン'] },
        { name: 'サラダ工房', rating: 4.4, address: '東京都千代田区霞が関3-4-5', phone: '03-2345-6789', tags: ['洋食', 'サラダ', '健康'] },
        { name: 'フライドチキン専門店', rating: 4.3, address: '東京都品川区大崎1-2-3', phone: '03-3456-7890', tags: ['洋食', 'フライドチキン', 'アメリカン'] },
        { name: 'フライドポテト楽園', rating: 4.2, address: '東京都目黒区中目黒2-3-4', phone: '03-4567-8901', tags: ['洋食', 'フライドポテト', 'ファストフード'] },
        { name: 'サンドイッチ工房', rating: 4.4, address: '東京都中央区日本橋1-2-3', phone: '03-5678-9012', tags: ['洋食', 'サンドイッチ', '健康'] }
    ],
    japanese: [
        { name: '桜寿司', rating: 4.9, address: '東京都中央区銀座5-6-7', phone: '03-1234-5678', tags: ['日本料理', '寿司', '高級'] },
        { name: '居酒屋', rating: 4.7, address: '東京都新宿区歌舞伎町1-2-3', phone: '03-8765-4321', tags: ['日本料理', '居酒屋', 'レジャー'] },
        { name: '鉄板焼き大師', rating: 4.6, address: '東京都港区六本木4-5-6', phone: '03-1357-9246', tags: ['日本料理', '鉄板焼き', 'ショー'] },
        { name: 'ラーメン達人', rating: 4.5, address: '東京都渋谷区宇田川町1-2-3', phone: '03-2468-1357', tags: ['日本料理', 'ラーメン', '日本風'] },
        { name: '鰻専門店', rating: 4.8, address: '東京都千代田区丸の内2-3-4', phone: '03-3579-2468', tags: ['日本料理', 'うな丼', '本格'] },
        { name: '刺身料理', rating: 4.7, address: '東京都中央区築地4-5-6', phone: '03-6813-5792', tags: ['日本料理', '刺身', '高級'] },
        { name: '日本風カレー屋', rating: 4.4, address: '東京都台東区上野1-2-3', phone: '03-4681-3579', tags: ['日本料理', 'カレー', 'リーズナブル'] },
        { name: '天ぷら専門店', rating: 4.6, address: '東京都銀座区銀座6-7-8', phone: '03-7890-1234', tags: ['日本料理', '天ぷら', '揚げ物'] },
        { name: '焼肉', rating: 4.5, address: '東京都新宿区新宿5-6-7', phone: '03-8901-2345', tags: ['日本料理', '焼肉', '日本風'] },
        { name: '大阪焼き', rating: 4.4, address: '東京都台東区浅草3-4-5', phone: '03-9012-3456', tags: ['日本料理', '大阪焼き', '関西'] },
        { name: 'うどん', rating: 4.3, address: '東京都渋谷区恵比寿1-2-3', phone: '03-0123-4567', tags: ['日本料理', 'うどん', '日本風'] },
        { name: 'サーモン刺身', rating: 4.7, address: '東京都中央区築地5-6-7', phone: '03-1234-5678', tags: ['日本料理', 'サーモン', '刺身'] },
        { name: '豚骨ラーメン', rating: 4.6, address: '東京都新宿区西新宿1-2-3', phone: '03-2345-6789', tags: ['日本料理', '豚骨ラーメン', '九州'] },
        { name: '味噌汁', rating: 4.2, address: '東京都千代田区神田1-2-3', phone: '03-3456-7890', tags: ['日本料理', '味噌汁', '日本風'] },
        { name: '玉子焼き', rating: 4.3, address: '東京都中央区銀座7-8-9', phone: '03-4567-8901', tags: ['日本料理', '玉子焼き', '朝食'] },
        { name: 'たこ焼き', rating: 4.4, address: '東京都台東区浅草1-2-3', phone: '03-5678-9012', tags: ['日本料理', 'たこ焼き', 'スナック'] },
        { name: '日本風カレーライス', rating: 4.5, address: '東京都渋谷区渋谷2-3-4', phone: '03-6789-0123', tags: ['日本料理', 'カレーライス', '日本風'] },
        { name: '日本風フライドチキン', rating: 4.4, address: '東京都新宿区新宿6-7-8', phone: '03-7890-1234', tags: ['日本料理', 'フライドチキン', '居酒屋'] }
    ],
    korean: [
        { name: '焼肉大師', rating: 4.8, address: '東京都新宿区新宿7-8-9', phone: '03-1234-5678', tags: ['韓国料理', '焼肉', '韓国風'] },
        { name: '石焼きビビンバの家', rating: 4.5, address: '東京都渋谷区渋谷3-4-5', phone: '03-8765-4321', tags: ['韓国料理', 'ビビンバ', 'リーズナブル'] },
        { name: '部隊鍋専門店', rating: 4.6, address: '東京都中央区銀座9-10-11', phone: '03-1357-9246', tags: ['韓国料理', '鍋', '韓国風'] },
        { name: 'フライドチキンビールハウス', rating: 4.4, address: '東京都港区六本木6-7-8', phone: '03-2468-1357', tags: ['韓国料理', 'フライドチキン', 'レジャー'] },
        { name: '冷麺専門店', rating: 4.5, address: '東京都千代田区丸の内3-4-5', phone: '03-3456-7890', tags: ['韓国料理', '冷麺', '韓国風'] },
        { name: 'キムチ', rating: 4.3, address: '東京都台東区上野2-3-4', phone: '03-4567-8901', tags: ['韓国料理', 'キムチ', '韓国風'] }
    ],
    fastfood: [
        { name: 'ゴールデンアーチ', rating: 4.2, address: '東京都新宿区新宿1-2-3', phone: '0120-123-4567', tags: ['ファストフード', 'ハンバーガー', 'チェーン'] },
        { name: 'フライドチキンヘブン', rating: 4.3, address: '東京都渋谷区渋谷1-2-3', phone: '0120-765-4321', tags: ['ファストフード', 'フライドチキン', 'チェーン'] },
        { name: 'ピザデリバリー', rating: 4.4, address: '東京都中央区銀座1-2-3', phone: '0120-135-7924', tags: ['ファストフード', 'ピザ', 'デリバリー'] },
        { name: 'サブサンドイッチ', rating: 4.1, address: '東京都港区六本木1-2-3', phone: '0120-246-8135', tags: ['ファストフード', 'サンドイッチ', '健康'] },
        { name: 'フライドポテト工房', rating: 4.2, address: '東京都千代田区丸の内1-2-3', phone: '0120-357-9246', tags: ['ファストフード', 'フライドポテト', 'アメリカン'] },
        { name: 'ホットドッグ専門店', rating: 4.0, address: '東京都台東区浅草1-2-3', phone: '0120-468-1357', tags: ['ファストフード', 'ホットドッグ', 'アメリカン'] },
        { name: 'チキンナゲット', rating: 4.3, address: '東京都品川区品川1-2-3', phone: '0120-579-2468', tags: ['ファストフード', 'チキンナゲット', '日本風'] }
    ],
    dessert: [
        { name: 'スイートタイム', rating: 4.9, address: '東京都中央区銀座3-4-5', phone: '03-1234-5678', tags: ['デザート', 'ケーキ', 'アフタヌーンティー'] },
        { name: 'アイスクリーム楽園', rating: 4.7, address: '東京都新宿区新宿2-3-4', phone: '03-8765-4321', tags: ['デザート', 'アイスクリーム', 'レジャー'] },
        { name: 'チョコレート工房', rating: 4.8, address: '東京都港区六本木3-4-5', phone: '03-1357-9246', tags: ['デザート', 'チョコレート', '高級'] },
        { name: 'フルーツサラダ', rating: 4.6, address: '東京都渋谷区渋谷4-5-6', phone: '03-2468-1357', tags: ['デザート', 'フルーツ', '健康'] },
        { name: 'クッキー工場', rating: 4.5, address: '東京都千代田区丸の内4-5-6', phone: '03-3456-7890', tags: ['デザート', 'クッキー', '洋風'] },
        { name: 'プリン専門店', rating: 4.4, address: '東京都台東区上野3-4-5', phone: '03-4567-8901', tags: ['デザート', 'プリン', '日本風'] },
        { name: 'ドーナツ', rating: 4.3, address: '東京都品川区大崎2-3-4', phone: '03-5678-9012', tags: ['デザート', 'ドーナツ', 'アメリカン'] }
    ],
    all: [
        { name: '福満庭', rating: 4.8, address: '東京都中央区銀座8-10-12', phone: '03-1234-5678', tags: ['中華料理', '四川料理', '高級'] },
        { name: 'ブルーノート西レストラン', rating: 4.9, address: '東京都中央区銀座7-8-9', phone: '03-9876-5432', tags: ['洋食', 'ステーキ', 'ロマンチック'] },
        { name: '桜寿司', rating: 4.9, address: '東京都中央区銀座5-6-7', phone: '03-1234-5678', tags: ['日本料理', '寿司', '高級'] },
        { name: 'フライドチキンビールハウス', rating: 4.4, address: '東京都港区六本木6-7-8', phone: '03-2468-1357', tags: ['韓国料理', 'フライドチキン', 'レジャー'] },
        { name: 'フライドチキンヘブン', rating: 4.3, address: '東京都渋谷区渋谷1-2-3', phone: '0120-765-4321', tags: ['ファストフード', 'フライドチキン', 'チェーン'] },
        { name: '小籠包専門店', rating: 4.7, address: '東京都台東区浅草2-10-11', phone: '03-4567-8901', tags: ['中華料理', '小籠包', '点心'] },
        { name: 'クッキー工場', rating: 4.5, address: '東京都千代田区丸の内4-5-6', phone: '03-3456-7890', tags: ['デザート', 'クッキー', '洋風'] },
        { name: '焼肉大師', rating: 4.8, address: '東京都新宿区新宿7-8-9', phone: '03-1234-5678', tags: ['韓国料理', '焼肉', '韓国風'] },
        { name: 'ゴールデンアーチ', rating: 4.2, address: '東京都新宿区新宿1-2-3', phone: '0120-123-4567', tags: ['ファストフード', 'ハンバーガー', 'チェーン'] },
        { name: '居酒屋', rating: 4.7, address: '東京都新宿区歌舞伎町1-2-3', phone: '03-8765-4321', tags: ['日本料理', '居酒屋', 'レジャー'] },
    ],
};

// DOM 元素
const customFoodBtn = document.getElementById('custom-food-btn');
const recommendedBtn = document.getElementById('recommended-btn');
const modeIndicator = document.getElementById('mode-indicator');
const customFoodSettings = document.getElementById('custom-food-settings');
const recommendedSettings = document.getElementById('recommended-settings');
const foodListTextarea = document.getElementById('food-list');
const foodCountEl = document.getElementById('food-count');
const selectionAnimation = document.getElementById('selection-animation');
const resultsContainer = document.getElementById('results-container');
const selectionHistory = document.getElementById('selection-history');
const celebrationModal = document.getElementById('celebration-modal');
const celebrationResults = document.getElementById('celebration-results');
const closeCelebration = document.getElementById('close-celebration');
const saveResults = document.getElementById('save-results');
const toast = document.getElementById('toast');
const backgroundElements = document.getElementById('background-elements');
const recommendedFoodList = document.getElementById('recommended-food-list');
const categoryBtns = document.querySelectorAll('.category-btn');

// 初始化背景装饰
function initBackgroundElements() {
    // 创建食物图标装饰
    const foodIcons = ['🍔', '🍕', '🍣', '🍜', '🍦', '🍗', '🥟', '🍲', '🍰', '🍫'];
    
    for (let i = 0; i < starCount; i++) {
        const element = document.createElement('div');
        
        // 随机大小和位置
        const size = Math.random() * 20 + 10;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.5 + 0.1;
        
        element.style.fontSize = `${size}px`;
        element.style.left = `${x}%`;
        element.style.top = `${y}%`;
        element.style.opacity = opacity;
        element.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
        
        // 随机选择食物图标
        element.textContent = foodIcons[Math.floor(Math.random() * foodIcons.length)];
        
        backgroundElements.appendChild(element);
    }
}

// 切换模式
function switchMode(mode) {
    if (mode === 'custom') {
        modeIndicator.style.transform = 'translateX(0)';
        customFoodSettings.classList.remove('hidden');
        recommendedSettings.classList.add('hidden');
        customFoodBtn.classList.add('text-primary', 'font-semibold');
        recommendedBtn.classList.remove('text-primary', 'font-semibold');
    } else {
        modeIndicator.style.transform = 'translateX(100%)';
        customFoodSettings.classList.add('hidden');
        recommendedSettings.classList.remove('hidden');
        customFoodBtn.classList.remove('text-primary', 'font-semibold');
        recommendedBtn.classList.add('text-primary', 'font-semibold');
        
        // 初始化推荐食物列表
        updateRecommendedFoodList();
    }
}

// 更新食物数量显示
function updateFoodCount() {
    const foods = foodListTextarea.value
        .split('\n')
        .map(food => food.trim())
        .filter(food => food.length > 0);
    foodCountEl.textContent = `入力済み: ${foods.length} 種類の食べ物`;
}

// 更新新推荐食物列表
function updateRecommendedFoodList() {
    recommendedFoodList.innerHTML = '';
    
    // 获取选中分类的食物
    let foods = [];
    if (selectedCategory === 'all') {
        // 获取所有分类的食物
        Object.keys(foodData).forEach(category => {
            foods = foods.concat(foodData[category]);
        });
    } else {
        foods = foodData[selectedCategory] || [];
    }
    
    // 创建食物选择列表
    foods.forEach(food => {
        const foodItem = document.createElement('div');
        foodItem.className = 'flex items-center py-2 border-b border-gray-700 hover:bg-white/5 px-2 rounded cursor-pointer';
        foodItem.innerHTML = `
            <input type="checkbox" id="food-${food.name}" class="mr-3 food-checkbox" value="${food.name}" data-icon="${food.icon}">
            <label for="food-${food.name}" class="flex items-center cursor-pointer">
                <span class="mr-2">${food.icon}</span>
                <span>${food.name}</span>
            </label>
        `;
        recommendedFoodList.appendChild(foodItem);
    });
}

// 获取选中的推荐食物
function getSelectedRecommendedFoods() {
    const checkboxes = document.querySelectorAll('.food-checkbox:checked');
    const selectedFoods = [];
    
    for (let i = 0; i < checkboxes.length; i++) {
        const checkbox = checkboxes[i];
        selectedFoods.push({
            name: checkbox.value,
            icon: checkbox.dataset.icon
        });
    }
    
    return selectedFoods;
}

// 生成食物列表
function generateFoodList() {
    const mode = customFoodBtn.classList.contains('text-primary') ? 'custom' : 'recommended';
    
    if (mode === 'custom') {
        // 自定义模式
        return foodListTextarea.value
            .split('\n')
            .map(food => {
                const trimmed = food.trim();
                return trimmed ? { name: trimmed, icon: '🍽️' } : null;
            })
            .filter(item => item !== null);
    } else {
        // 推荐模式
        return getSelectedRecommendedFoods();
    }
}

// 检查是否可以开始选择
function canStartSelection() {
    const foods = generateFoodList();
    
    if (foods.length === 0) {
        showToast('食べ物を追加または選択してください', 'error');
        return false;
    }
    
    return true;
}

// 一键随机选择
function randomSelect() {
    if (!canStartSelection()) return;
    
    // 获取食物列表
    let eligibleFoods = generateFoodList();
    
    // 开始动画
    selectionAnimation.textContent = 'ランダム選択中...';
    selectionAnimation.classList.add('animate-pulse');
    
    // 禁用按钮
    const randomSelectBtn = document.getElementById('random-select');
    randomSelectBtn.disabled = true;
    randomSelectBtn.classList.add('opacity-50', 'cursor-not-allowed');
    randomSelectBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>选择中...';
    
    let lastIndex = -1;
    const selectionInterval = setInterval(() => {
        // 随机选择食物
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * eligibleFoods.length);
        } while (eligibleFoods.length > 1 && randomIndex === lastIndex);
        
        lastIndex = randomIndex;
        const food = eligibleFoods[randomIndex];
        selectionAnimation.textContent = `${food.icon} ${food.name}`;
    }, 100);
    
    // 随机选择持续时间（1-3秒）
    const duration = Math.floor(Math.random() * 2000) + 1000;
    
    // 延迟时间后停止选择
    setTimeout(() => {
        clearInterval(selectionInterval);
        
        // 应用过滤条件
        eligibleFoods = filterFoodsByConditions(eligibleFoods);
        
        // 如果过滤后没有食物，使用原始列表
        if (eligibleFoods.length === 0) {
            eligibleFoods = generateFoodList();
        }
        
        // 随机选择一种食物
        const randomIndex = Math.floor(Math.random() * eligibleFoods.length);
        const selectedFood = eligibleFoods[randomIndex];
        const selectedFoods = [selectedFood];
        previousSelections.push(selectedFood);
        
        // 选择区显示最终结果
        selectionAnimation.textContent = `${selectedFood.icon} ${selectedFood.name}`;
        // 添加弹跳动画强调结果
        selectionAnimation.classList.add('animate-bounce-in');
        setTimeout(() => {
            selectionAnimation.classList.remove('animate-bounce-in');
        }, 600);
        
        // 显示选择结果
        displayResults(selectedFoods);
        
        // 延迟显示庆祝动画
        setTimeout(() => {
            showCelebration(selectedFoods);
        }, 500);
        
        // 添加到历史记录
        addToHistory(selectedFoods);
        
        // 显示推荐餐厅
        if (selectedFoods.length > 0) {
            // 获取第一个选择的食物
            const selectedFood = selectedFoods[0];
            
            // 显示推荐餐厅
            displayRecommendedRestaurant(selectedFood);
        }
        
        showToast(`成功选择了 ${selectedFoods.length} 种食物！`, 'success');
        
        // 恢复按钮状态
        setTimeout(() => {
            randomSelectBtn.disabled = false;
            randomSelectBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            randomSelectBtn.innerHTML = '<i class="fa fa-random mr-2"></i>一键随机选择';
        }, 1000);
    }, duration);
}

// 根据食物条件过滤
function filterFoodsByConditions(foods) {
    // 获取用户选择的口味偏好
    const spicyLevel = parseInt(document.getElementById('spicy-level').value);
    
    // 获取用户选择的热量偏好
    const calorieLevel = parseInt(document.getElementById('calorie-level').value);
    
    return foods.filter(food => {
        let score = 0;
        
        // 口味偏好因素（辛辣程度）
        if (food.spicy !== undefined) {
            // 计算口味偏好与食物辣度的匹配度（0-2范围）
            const spicyMatch = 2 - Math.abs(spicyLevel - food.spicy);
            score += spicyMatch;
        }
        
        // 热量偏好因素
        if (food.calorie !== undefined) {
            // 计算热量偏好与食物热量的匹配度
            const calorieMatch = 5 - Math.abs(calorieLevel - food.calorie);
            score += calorieMatch;
        }
        
        // 根据80%的概率保留高分食物
        return Math.random() < 0.8 || score >= 3;
    });
}

// 显示选择结果
function displayResults(foods) {
    resultsContainer.innerHTML = '';
    
    if (foods.length === 0) {
        resultsContainer.innerHTML = `
            <div class="col-span-full text-gray-400 text-center py-12">
                选择结果将在这里展示
            </div>
        `;
        return;
    }
    
    foods.forEach((food, index) => {
        const foodClass = index === 0 ? 'food-glow-primary' : index === 1 ? 'food-glow-secondary' : 'food-glow-tertiary';
        const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅';
        
        const foodEl = document.createElement('div');
        foodEl.className = `glass rounded-xl p-4 text-center neo ${foodClass} transition-all duration-500 transform hover:scale-105 food-card`;
        foodEl.innerHTML = `
            <div class="text-2xl mb-2">${medal} ${food.icon}</div>
            <div class="font-bold text-lg">${food.name}</div>
        `;
        
        // 添加延迟入场效果
        foodEl.style.animation = `float-in 0.5s ease-out ${index * 0.1}s forwards`;
        foodEl.style.opacity = '0';
        
        resultsContainer.appendChild(foodEl);
    });
}

// 显示庆祝弹窗
function showCelebration(foods) {
    celebrationResults.innerHTML = '';
    
    foods.forEach((food, index) => {
        let badge, rankClass;
        
        // 根据排名设置不同样式
        if (index === 0) {
            badge = '👑';
            rankClass = 'text-primary';
        } else if (index === 1) {
            badge = '🥈';
            rankClass = 'text-secondary';
        } else if (index === 2) {
            badge = '🥉';
            rankClass = 'text-tertiary';
        } else {
            badge = '🏅';
            rankClass = 'text-tertiary';
        }
        
        const foodCard = document.createElement('div');
        foodCard.className = `glass rounded-xl p-6 neo card-3d food-glow-primary flex flex-col items-center justify-center h-full`;
        foodCard.innerHTML = `
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 badge-3d">
                <span class="text-2xl">${badge} ${food.icon}</span>
            </div>
            <h3 class="text-xl font-bold mb-1 gradient-text bg-gradient-to-r from-white to-primary">${food.name}</h3>
            <p class="text-sm text-gray-400 mb-3">第 ${index + 1} 選択</p>
        `;
        
        // 添加错落入场动画
        foodCard.style.animation = `float-in 0.6s ease-out ${index * 0.2}s forwards`;
        foodCard.style.opacity = '0';
        
        celebrationResults.appendChild(foodCard);
    });
    
    // 显示弹窗并触发庆祝效果
    celebrationModal.style.display = 'flex';
    createConfetti();
    createParticles();
    
    // 移动端震动
    if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
    }
}

// 添加到历史记录
function addToHistory(foods) {
    const date = new Date();
    const timeStr = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    
    const historyItem = document.createElement('div');
    historyItem.className = 'glass rounded-lg p-3 neo-inset';
    
    let foodText = '';
    foods.forEach((food, index) => {
        foodText += `${food.icon} ${food.name}`;
        if (index < foods.length - 1) {
            foodText += '、';
        }
    });
    
    historyItem.innerHTML = `
        <div class="flex justify-between items-center mb-2">
            <span class="font-medium text-sm">今日选择</span>
            <span class="text-xs text-gray-400">${timeStr}</span>
        </div>
        <div class="text-sm">
            ${foodText}
        </div>
    `;
    
    // 如果是第一条记录，清除提示文本
    if (selectionHistory.querySelector('.text-gray-400.text-center')) {
        selectionHistory.innerHTML = '';
    }
    
    selectionHistory.prepend(historyItem);
}

// 创建彩带效果
function createConfetti() {
    const colors = ['#FF7A00', '#0066CC', '#FFD166', '#06D6A0', '#FF9F1C', '#EF476F'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // 随机属性
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 4;
        const x = Math.random() * 100;
        const rotation = Math.random() * 360;
        const duration = Math.random() * 5 + 3;
        const delay = Math.random() * 2;
        
        confetti.style.backgroundColor = color;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.left = `${x}%`;
        confetti.style.top = '-10px';
        confetti.style.transform = `rotate(${rotation}deg)`;
        confetti.style.animation = `confetti-fall ${duration}s linear ${delay}s forwards`;
        
        celebrationModal.appendChild(confetti);
        
        // 动画结束后移除
        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000);
    }
}

// 创建粒子效果
function createParticles() {
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 随机属性
        const hue = Math.random() * 360;
        const size = Math.random() * 6 + 2;
        const x = 50; // 从中心开始
        const y = 50;
        const radius = Math.random() * 150 + 50;
        const angle = Math.random() * Math.PI * 2;
        const finalX = x + radius * Math.cos(angle);
        const finalY = y + radius * Math.sin(angle);
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 1;
        
        particle.style.backgroundColor = `hsl(${hue}, 80%, 60%)`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.transform = 'translate(-50%, -50%)';
        particle.style.opacity = '0';
        
        // 添加到DOM
        celebrationModal.appendChild(particle);
        
        // 触发动画
        setTimeout(() => {
            particle.style.transition = `all ${duration}s ease-out`;
            particle.style.opacity = '1';
            particle.style.left = `${finalX}%`;
            particle.style.top = `${finalY}%`;
            
            // 动画结束后移除
            setTimeout(() => {
                particle.remove();
            }, duration * 1000);
        }, delay * 1000);
    }
}

// 显示提示信息
function showToast(message, type = 'info') {
    // 设置样式
    toast.textContent = message;
    toast.className = 'fixed bottom-6 right-6 px-6 py-3 rounded-lg glass neo transform translate-y-0 opacity-100 transition-all duration-300 z-50 flex items-center gap-2';
    
    // 根据类型设置图标和颜色
    let icon, colorClass;
    switch (type) {
        case 'success':
            icon = 'fa-check-circle';
            colorClass = 'text-success-green';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            colorClass = 'text-error-red';
            break;
        case 'warning':
            icon = 'fa-exclamation-triangle';
            colorClass = 'text-warning-orange';
            break;
        default:
            icon = 'fa-info-circle';
            colorClass = 'text-primary';
    }
    
    toast.innerHTML = `<i class="fa ${icon} ${colorClass}"></i> ${message}`;
    
    // 自动隐藏
    setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// 清空选择结果
function clearResults() {
    // 清空结果容器
    resultsContainer.innerHTML = `
        <div class="col-span-full text-gray-400 text-center py-12">
            選択結果はここに表示されます
        </div>
    `;
    
    // 清空历史记录
    selectionHistory.innerHTML = `
        <div class="text-gray-400 text-center py-8">
            履歴はありません
        </div>
    `;
    
    // 隐藏推荐推荐餐厅区域
    document.getElementById('restaurant-recommendation').classList.add('hidden');
    
    // 重置历史记录数组
    previousSelections = [];
    
    // 显示提示
    showToast('結果をクリアしました', 'info');
}

// 获取推荐餐厅
function getRecommendedRestaurant(food) {
    // 首先检查食物类型，确定对应的餐厅类型
    let restaurantType = '';
    
    // 根据食物名称确定其类型
       if (food.name.includes('しゃぶしゃぶ') || food.name.includes('北京ダック') || food.name.includes('餃子') || food.name.includes('麺') || 
        food.name.includes('宮保鸡丁') || food.name.includes('麻婆豆腐') || food.name.includes('水煮魚') || food.name.includes('炒飯') || 
        food.name.includes('小籠包')) {
        restaurantType = 'chinese'; // 中餐
    } else if (food.name.includes('ステーキ') || food.name.includes('ピザ') || food.name.includes('ハンバーガー') || food.name.includes('サラダ') || 
               food.name.includes('スパゲッティ') || food.name.includes('洋食') || food.name.includes('サンドイッチ')) {
        restaurantType = 'western'; // 西餐
    } else if (food.name.includes('寿司') || food.name.includes('ラーメン') || food.name.includes('刺身') || food.name.includes('天ぷら') || 
               food.name.includes('焼肉') || food.name.includes('大阪焼き') || food.name.includes('うどん') || food.name.includes('うな丼') || 
               food.name.includes('豚骨ラーメン') || food.name.includes('味噌汁') || food.name.includes('玉子焼き') || food.name.includes('たこ焼き') || 
               food.name.includes('日本風カレーライス') || food.name.includes('日本風フライドチキン')) {
        restaurantType = 'japanese'; // 日料
    } else if (food.name.includes('韓国焼肉') || food.name.includes('ビビンバ') || food.name.includes('韓国風フライドチキン') || food.name.includes('冷麺') || 
               food.name.includes('部隊鍋') || food.name.includes('キムチ')) {
        restaurantType = 'korean'; // 韩餐
    } else if (food.name.includes('ハンバーガー') || food.name.includes('フライドチキン') || food.name.includes('サンドイッチ') || food.name.includes('フライドポテト') || 
               food.name.includes('ピザ') || food.name.includes('ホットドッグ') || food.name.includes('チキンナゲット')) {
        restaurantType = 'fastfood'; // 快餐
    } else if (food.name.includes('ケーキ') || food.name.includes('アイスクリーム') || food.name.includes('デザート') || food.name.includes('チョコレート') || 
               food.name.includes('フルーツ') || food.name.includes('クッキー') || food.name.includes('プリン') || food.name.includes('ドーナツ')) {
        restaurantType = 'dessert'; // 甜点
    } else {
        // 如果无法确定类型，默认使用全部餐厅
        restaurantType = 'all';
    }
    
    // 根据餐厅类型获取对应的餐厅列表
    let restaurants = restaurantData.all; // 默认使用全部餐厅
    if (restaurantType !== 'all' && restaurantData[restaurantType]) {
        restaurants = restaurantData[restaurantType];
    }
    
    // 随机选择一家餐厅
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    return restaurants[randomIndex];
}

// 显示推荐餐厅
function displayRecommendedRestaurant(food) {
    const restaurant = getRecommendedRestaurant(food);
    
    // 显示结果区域的餐厅推荐
    document.getElementById('restaurant-recommendation').classList.remove('hidden');
    document.getElementById('restaurant-name').textContent = restaurant.name;
    document.getElementById('restaurant-rating').textContent = restaurant.rating.toFixed(1);
    document.getElementById('restaurant-address').innerHTML = `<i class="fa fa-map-marker mr-2 text-warning-orange"></i><span>${restaurant.address}</span>`;
    document.getElementById('restaurant-phone').innerHTML = `<i class="fa fa-phone mr-2 text-warning-orange"></i><span>${restaurant.phone}</span>`;
    
    // 设置标签
    const tagElements = [
        document.getElementById('restaurant-tag-1'),
        document.getElementById('restaurant-tag-2'),
        document.getElementById('restaurant-tag-3')
    ];
    
    for (let i = 0; i < tagElements.length; i++) {
        if (i < restaurant.tags.length) {
            tagElements[i].textContent = restaurant.tags[i];
            tagElements[i].classList.remove('hidden');
        } else {
            tagElements[i].classList.add('hidden');
        }
    }
    
    // 显示庆祝弹窗中的餐厅推荐
    document.getElementById('celebration-restaurant-name').textContent = restaurant.name;
    document.getElementById('celebration-restaurant-rating').textContent = restaurant.rating.toFixed(1);
    document.getElementById('celebration-restaurant-address').innerHTML = `<i class="fa fa-map-marker mr-2 text-warning-orange"></i><span>${restaurant.address}</span>`;
    
    // 设置庆祝弹窗中的标签
    document.getElementById('celebration-restaurant-tag-1').textContent = restaurant.tags[0] || '';
    document.getElementById('celebration-restaurant-tag-2').textContent = restaurant.tags[1] || '';
    
    // 如果只有一个标签，隐藏第二个标签
    if (restaurant.tags.length < 2) {
        document.getElementById('celebration-restaurant-tag-2').classList.add('hidden');
    } else {
        document.getElementById('celebration-restaurant-tag-2').classList.remove('hidden');
    }
}

// 事件监听
document.addEventListener('DOMContentLoaded', () => {
    // 初始化
    switchMode('custom');
    updateFoodCount();
    
    // 模式切换事件
    customFoodBtn.addEventListener('click', () => switchMode('custom'));
    recommendedBtn.addEventListener('click', () => switchMode('recommended'));
    
    // 食物列表输入事件
    foodListTextarea.addEventListener('input', updateFoodCount);
    
    // 随机选择按钮事件
    document.getElementById('random-select').addEventListener('click', randomSelect);
    
    // 庆祝弹窗关闭事件
    closeCelebration.addEventListener('click', () => {
        celebrationModal.style.display = 'none';
        // 清除所有粒子和彩带
        document.querySelectorAll('.confetti, .particle').forEach(el => el.remove());
    });
    
    // 保存结果按钮事件
    saveResults.addEventListener('click', () => {
        celebrationModal.style.display = 'none';
        document.querySelectorAll('.confetti, .particle').forEach(el => el.remove());
        showToast('选择已保存', 'success');
    });
    
    // 分类按钮点击事件
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除所有按钮的active类
            categoryBtns.forEach(b => b.classList.remove('active'));
            // 添加当前按钮的active类
            btn.classList.add('active');
            // 更新选中的分类
            selectedCategory = btn.dataset.category;
            // 更新推荐食物列表
            updateRecommendedFoodList();
        });
    });
    
    // 清空结果按钮事件
    document.getElementById('clear-results').addEventListener('click', clearResults);
    
    // 口味滑块事件
    const spicyLevel = document.getElementById('spicy-level');
    const spicyLevelValue = document.getElementById('spicy-level-value');
    const spicyLabels = ['辛くない', '中辛', '辛い'];
    
    spicyLevel.addEventListener('input', function() {
        const value = parseInt(this.value);
        spicyLevelValue.textContent = spicyLabels[value];
    });
    
    // 热量滑块事件
    const calorieLevel = document.getElementById('calorie-level');
    const calorieLevelValue = document.getElementById('calorie-level-value');
    const calorieLabels = ['非常に低い', '低い', '中', '高い', '非常に高い'];
    
    calorieLevel.addEventListener('input', function() {
        const value = parseInt(this.value);
        calorieLevelValue.textContent = calorieLabels[value];
    });
});
