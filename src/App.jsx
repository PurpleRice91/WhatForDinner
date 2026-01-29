import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, ChevronRight, Calendar, TrendingUp, CheckCircle, XCircle } from 'lucide-react';

const DinnerRoulette = () => {
  const [stage, setStage] = useState('intro'); // intro, quiz, result, wheel
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [wheelItems, setWheelItems] = useState([]);
  const [spinning, setSpinning] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [history, setHistory] = useState([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  // 從 localStorage 載入歷史紀錄
  useEffect(() => {
    const savedHistory = localStorage.getItem('dinnerHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // 10道情境選擇題
  const questions = [
    {
      question: "週五晚上加班到9點,你最想吃什麼?",
      options: [
        { text: "熱騰騰的拉麵", category: "comfort", intensity: "heavy" },
        { text: "清爽的沙拉", category: "healthy", intensity: "light" },
        { text: "香噴噴的炸雞", category: "indulgent", intensity: "heavy" },
        { text: "簡單的三明治", category: "convenient", intensity: "light" }
      ]
    },
    {
      question: "心情低落時,你會選擇?",
      options: [
        { text: "甜蜜的甜點", category: "comfort", intensity: "sweet" },
        { text: "麻辣鍋物", category: "spicy", intensity: "heavy" },
        { text: "溫暖的湯品", category: "comfort", intensity: "light" },
        { text: "酥脆的零食", category: "indulgent", intensity: "light" }
      ]
    },
    {
      question: "炎熱的夏天,你偏好?",
      options: [
        { text: "冰涼的冷麵", category: "healthy", intensity: "light" },
        { text: "清爽的海鮮", category: "healthy", intensity: "light" },
        { text: "多汁的水果", category: "healthy", intensity: "light" },
        { text: "冰淇淋聖代", category: "indulgent", intensity: "sweet" }
      ]
    },
    {
      question: "和朋友聚餐,你會建議?",
      options: [
        { text: "韓式烤肉", category: "social", intensity: "heavy" },
        { text: "日式料理", category: "refined", intensity: "light" },
        { text: "義式餐廳", category: "refined", intensity: "medium" },
        { text: "熱炒快炒", category: "social", intensity: "heavy" }
      ]
    },
    {
      question: "運動後,你想補充?",
      options: [
        { text: "蛋白質餐盒", category: "healthy", intensity: "light" },
        { text: "大份量便當", category: "indulgent", intensity: "heavy" },
        { text: "能量棒+水果", category: "healthy", intensity: "light" },
        { text: "香濃奶昔", category: "indulgent", intensity: "medium" }
      ]
    },
    {
      question: "寒冷的冬夜,你渴望?",
      options: [
        { text: "暖呼呼的火鍋", category: "comfort", intensity: "heavy" },
        { text: "濃郁的咖哩", category: "comfort", intensity: "heavy" },
        { text: "燉煮的湯麵", category: "comfort", intensity: "medium" },
        { text: "烤得香脆的披薩", category: "indulgent", intensity: "heavy" }
      ]
    },
    {
      question: "趕時間時,你會選?",
      options: [
        { text: "便利商店便當", category: "convenient", intensity: "medium" },
        { text: "速食漢堡", category: "convenient", intensity: "heavy" },
        { text: "簡餐套餐", category: "convenient", intensity: "medium" },
        { text: "輕食三明治", category: "convenient", intensity: "light" }
      ]
    },
    {
      question: "想犒賞自己時,你選擇?",
      options: [
        { text: "高級牛排", category: "luxury", intensity: "heavy" },
        { text: "精緻甜點", category: "luxury", intensity: "sweet" },
        { text: "創意料理", category: "refined", intensity: "medium" },
        { text: "buffet吃到飽", category: "indulgent", intensity: "heavy" }
      ]
    },
    {
      question: "平常日的晚餐,你偏好?",
      options: [
        { text: "家常便飯", category: "comfort", intensity: "medium" },
        { text: "健康餐盤", category: "healthy", intensity: "light" },
        { text: "外送美食", category: "convenient", intensity: "medium" },
        { text: "簡單料理", category: "convenient", intensity: "light" }
      ]
    },
    {
      question: "嘗試新事物時,你會?",
      options: [
        { text: "異國料理", category: "adventurous", intensity: "medium" },
        { text: "網紅美食", category: "adventurous", intensity: "medium" },
        { text: "創新融合菜", category: "refined", intensity: "medium" },
        { text: "傳統小吃", category: "comfort", intensity: "medium" }
      ]
    }
  ];

  // 食物資料庫
  const foodDatabase = {
    comfort: ["拉麵", "火鍋", "咖哩飯", "燉肉", "湯麵", "粥品", "焗烤", "燴飯"],
    healthy: ["沙拉", "輕食", "蒸魚", "水煮餐", "壽司", "生魚片", "蔬食料理", "低卡便當"],
    indulgent: ["炸雞", "披薩", "漢堡", "燒烤", "炸物", "鹽酥雞", "薯條", "熱狗"],
    spicy: ["麻辣鍋", "川菜", "泰式料理", "韓式炸雞", "麻辣燙", "辣炒年糕", "酸辣湯", "咖哩"],
    convenient: ["便當", "三明治", "飯糰", "速食", "簡餐", "便利商店", "快餐", "小吃"],
    refined: ["日本料理", "法式料理", "義大利麵", "精緻套餐", "創意料理", "無菜單", "Fine Dining", "Brunch"],
    social: ["韓式烤肉", "熱炒", "串燒", "居酒屋", "燒肉", "吃到飽", "合菜", "聚餐"],
    luxury: ["牛排", "海鮮", "龍蝦", "和牛", "高級壽司", "鐵板燒", "懷石料理", "米其林"],
    adventurous: ["異國料理", "墨西哥菜", "印度菜", "越南菜", "中東料理", "網紅店", "新開幕", "限定餐廳"]
  };

  // 根據答案生成個人輪盤
  const generateWheel = (profileData) => {
    const categories = {};
    
    profileData.answers.forEach(answer => {
      const cat = answer.category;
      categories[cat] = (categories[cat] || 0) + 1;
    });

    // 找出前3個最喜歡的類別
    const topCategories = Object.entries(categories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cat]) => cat);

    const wheelFoods = [];
    const usedFoods = new Set();

    // 根據喜好程度分配輪盤格子
    topCategories.forEach((cat, index) => {
      const count = index === 0 ? 8 : index === 1 ? 7 : 5;
      const foods = foodDatabase[cat] || [];
      
      for (let i = 0; i < count && i < foods.length; i++) {
        if (!usedFoods.has(foods[i])) {
          wheelFoods.push({ food: foods[i], category: cat });
          usedFoods.add(foods[i]);
        }
      }
    });

    // 隨機填滿到20格
    while (wheelFoods.length < 20) {
      const randomCat = Object.keys(foodDatabase)[Math.floor(Math.random() * Object.keys(foodDatabase).length)];
      const foods = foodDatabase[randomCat];
      const randomFood = foods[Math.floor(Math.random() * foods.length)];
      
      if (!usedFoods.has(randomFood)) {
        wheelFoods.push({ food: randomFood, category: randomCat });
        usedFoods.add(randomFood);
      }
    }

    return wheelFoods;
  };

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // 測驗完成
      const profile = {
        answers: newAnswers,
        date: new Date().toDateString()
      };
      setUserProfile(profile);
      const wheel = generateWheel(profile);
      setWheelItems(wheel);
      setStage('result');
    }
  };

  const spinWheel = () => {
    if (spinning) return;
    
    setSpinning(true);
    setSelectedFood(null);
    
    const spins = 5 + Math.random() * 3; // 5-8圈
    const extraDegrees = Math.random() * 360;
    const totalRotation = rotation + (360 * spins) + extraDegrees;
    
    setRotation(totalRotation);
    
    setTimeout(() => {
      const normalizedRotation = totalRotation % 360;
      const segmentAngle = 360 / 20;
      const selectedIndex = Math.floor((360 - normalizedRotation) / segmentAngle) % 20;
      setSelectedFood(wheelItems[selectedIndex]);
      setSpinning(false);
    }, 3000);
  };

  const confirmChoice = () => {
    if (!selectedFood) return;
    
    const newEntry = {
      date: new Date().toISOString(),
      food: selectedFood.food,
      category: selectedFood.category
    };
    
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('dinnerHistory', JSON.stringify(updatedHistory));
    
    // 重置選擇,可以繼續轉
    setSelectedFood(null);
  };

  const rejectChoice = () => {
    setSelectedFood(null);
    // 可以直接再轉一次
  };

  const analyzeHistory = () => {
    if (history.length === 0) {
      setAnalysis({
        message: "還沒有足夠的歷史紀錄可以分析哦!",
        stats: []
      });
      setShowAnalysis(true);
      return;
    }

    const categoryCount = {};
    const foodCount = {};
    const last7Days = history.slice(0, 7);
    
    history.forEach(entry => {
      categoryCount[entry.category] = (categoryCount[entry.category] || 0) + 1;
      foodCount[entry.food] = (foodCount[entry.food] || 0) + 1;
    });

    const topCategory = Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])[0];
    
    const topFood = Object.entries(foodCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    const categoryNames = {
      comfort: "療癒系",
      healthy: "健康取向",
      indulgent: "放縱享受",
      spicy: "辣味愛好",
      convenient: "便利快速",
      refined: "精緻料理",
      social: "社交聚餐",
      luxury: "高級享受",
      adventurous: "冒險嘗鮮"
    };

    let insights = [];
    
    if (topCategory) {
      insights.push(`你最常選擇${categoryNames[topCategory[0]] || topCategory[0]}類型的食物,選了${topCategory[1]}次!`);
    }

    if (last7Days.length >= 3) {
      const recentCategories = last7Days.map(e => e.category);
      const sameCategory = recentCategories.every(c => c === recentCategories[0]);
      if (sameCategory) {
        insights.push(`最近7天你都選擇相似類型的食物,要不要嘗試些新口味?`);
      }
    }

    if (topFood.length > 0) {
      insights.push(`你的最愛是: ${topFood.map(([food, count]) => `${food}(${count}次)`).join('、')}`);
    }

    const avgPerWeek = (history.length / Math.max(1, Math.ceil((Date.now() - new Date(history[history.length - 1]?.date).getTime()) / (7 * 24 * 60 * 60 * 1000)))).toFixed(1);
    insights.push(`平均每週使用 ${avgPerWeek} 次輪盤`);

    setAnalysis({
      message: "根據你的選擇紀錄分析:",
      stats: insights
    });
    setShowAnalysis(true);
  };

  const resetQuiz = () => {
    setStage('intro');
    setCurrentQuestion(0);
    setAnswers([]);
    setUserProfile(null);
    setWheelItems([]);
    setSelectedFood(null);
    setRotation(0);
  };

  // 介紹頁面
  if (stage === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-2 tracking-tight">
              今晚吃什麼?
            </h1>
            <div className="flex items-center justify-center gap-2 text-orange-700">
              <Sparkles className="w-5 h-5" />
              <p className="text-xl font-medium">讓AI幫你做決定</p>
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-orange-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">如何開始?</h2>
            <div className="space-y-3 text-left text-gray-700">
              <div className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</span>
                <p>回答10道關於飲食喜好的情境題</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</span>
                <p>系統根據你的答案生成專屬輪盤</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</span>
                <p>每天轉動輪盤,讓命運決定晚餐!</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setStage('quiz')}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-12 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            開始測驗
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out;
          }
        `}</style>
      </div>
    );
  }

  // 測驗頁面
  if (stage === 'quiz') {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-3xl w-full space-y-6">
          {/* 進度條 */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600 font-medium">
              <span>問題 {currentQuestion + 1} / {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-white/50 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* 問題卡片 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-orange-200 animate-slideIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              {questions[currentQuestion].question}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="bg-gradient-to-br from-orange-100 to-red-100 hover:from-orange-200 hover:to-red-200 p-6 rounded-2xl text-left transition-all duration-300 hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-orange-400 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-lg font-semibold text-gray-800 group-hover:text-orange-700 transition-colors">
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .animate-slideIn {
            animation: slideIn 0.5s ease-out;
          }
        `}</style>
      </div>
    );
  }

  // 結果頁面
  if (stage === 'result') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full text-center space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              專屬輪盤已生成! 🎉
            </h2>
            <p className="text-xl text-gray-700">
              根據你的喜好,我們準備了20種美食選項
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-orange-200">
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3 mb-6">
              {wheelItems.map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl p-3 text-center border border-orange-200">
                  <span className="text-sm font-medium text-gray-800">{item.food}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setStage('wheel')}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-12 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            開始轉輪盤
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // 輪盤頁面
  if (stage === 'wheel') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* 主要輪盤區域 */}
            <div className="flex-1 flex flex-col items-center justify-center py-8">
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
                今晚吃什麼?
              </h1>

              <div className="relative mb-8">
                {/* 指針 */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-20">
                  <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[40px] border-t-red-600 drop-shadow-lg" />
                </div>

                {/* 輪盤 */}
                <div className="relative w-[500px] h-[500px]">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full wheel-svg"
                    style={{ 
                      transform: `rotate(${rotation}deg)`,
                      transition: spinning ? 'transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none'
                    }}
                  >
                    {wheelItems.map((item, index) => {
                      const angle = (360 / 20) * index;
                      const colors = [
                        '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c',
                        '#fecaca', '#fca5a5', '#f87171', '#ef4444', '#dc2626',
                        '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c',
                        '#fecaca', '#fca5a5', '#f87171', '#ef4444', '#dc2626'
                      ];

                      return (
                        <g key={index} transform={`rotate(${angle} 100 100)`}>
                          <path
                            d="M 100 100 L 100 10 A 90 90 0 0 1 116.18 10.97 Z"
                            fill={colors[index]}
                            stroke="white"
                            strokeWidth="1"
                          />
                          <text
                            x="100"
                            y="40"
                            textAnchor="middle"
                            fontSize="6"
                            fill="#1f2937"
                            fontWeight="bold"
                            transform={`rotate(9 100 40)`}
                          >
                            {item.food}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx="100" cy="100" r="15" fill="#dc2626" stroke="white" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              {/* 結果顯示 */}
              {selectedFood && (
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-orange-200 animate-bounce-in mb-6">
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">今晚就吃</h3>
                  <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-6">
                    {selectedFood.food}
                  </p>
                  
                  {/* 確認按鈕 */}
                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={confirmChoice}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      就吃這個!!
                    </button>
                    
                    <button
                      onClick={rejectChoice}
                      className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      不要,再轉一次
                    </button>
                  </div>
                </div>
              )}

              {/* 控制按鈕 */}
              <div className="flex gap-4">
                <button
                  onClick={spinWheel}
                  disabled={spinning || selectedFood !== null}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <RefreshCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
                  {spinning ? '轉動中...' : '轉動輪盤'}
                </button>
                
                <button
                  onClick={resetQuiz}
                  className="bg-gray-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  重新測驗
                </button>
              </div>
            </div>

            {/* 歷史紀錄側邊欄 */}
            <div className="lg:w-96 space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-2 border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Calendar className="w-6 h-6" />
                    選擇紀錄
                  </h3>
                  <button
                    onClick={analyzeHistory}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-1"
                  >
                    <TrendingUp className="w-4 h-4" />
                    分析
                  </button>
                </div>

                <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {history.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">還沒有紀錄喔!</p>
                  ) : (
                    history.map((entry, index) => (
                      <div 
                        key={index} 
                        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-lg text-gray-800">{entry.food}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(entry.date).toLocaleDateString('zh-TW', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full">
                            {entry.category}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 分析結果彈窗 */}
        {showAnalysis && analysis && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl animate-bounce-in">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
                📊 飲食分析報告
              </h3>
              <p className="text-xl font-semibold text-gray-700 mb-4">{analysis.message}</p>
              <div className="space-y-3 mb-6">
                {analysis.stats.map((stat, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                    <p className="text-gray-800">{stat}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAnalysis(false)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                關閉
              </button>
            </div>
          </div>
        )}

        <style>{`
          @keyframes bounce-in {
            0% { opacity: 0; transform: scale(0.3); }
            50% { transform: scale(1.05); }
            70% { transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-bounce-in {
            animation: bounce-in 0.6s ease-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #fb923c;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #f97316;
          }
        `}</style>
      </div>
    );
  }

  return null;
};

export default DinnerRoulette;