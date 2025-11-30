import { useState, useEffect } from 'react';
import {
  Sword,
  Star,
  Coins,
  ShoppingBag,
  Plus,
  Trash2,
  Check,
  X,
  Settings,
  BookOpen,
  Trophy
} from 'lucide-react';

function App() {
  // State Management
  const [view, setView] = useState('quests'); // 'quests' or 'rewards'
  const [parentMode, setParentMode] = useState(false);
  const [gold, setGold] = useState(0);
  const [xp, setXp] = useState(0);
  const [quests, setQuests] = useState([
    { id: 1, title: 'Math Worksheet', xp: 50, gold: 25, completed: false },
    { id: 2, title: 'Read 20 Minutes', xp: 40, gold: 20, completed: false },
    { id: 3, title: 'Clean Room', xp: 30, gold: 15, completed: false },
    { id: 4, title: 'Practice Piano', xp: 35, gold: 18, completed: false },
  ]);
  const [rewards, setRewards] = useState([
    { id: 1, title: '30 Mins iPad', cost: 50 },
    { id: 2, title: '1 Hour Gaming', cost: 100 },
    { id: 3, title: 'Movie Night', cost: 75 },
    { id: 4, title: 'Ice Cream', cost: 40 },
    { id: 5, title: 'Sleepover', cost: 200 },
    { id: 6, title: 'Toy Prize', cost: 150 },
  ]);

  // Form states for adding new items
  const [newQuest, setNewQuest] = useState({ title: '', xp: '', gold: '' });
  const [newReward, setNewReward] = useState({ title: '', cost: '' });

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('heroschool');
    if (savedData) {
      const data = JSON.parse(savedData);
      setGold(data.gold || 0);
      setXp(data.xp || 0);
      setQuests(data.quests || quests);
      setRewards(data.rewards || rewards);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    const data = { gold, xp, quests, rewards };
    localStorage.setItem('heroschool', JSON.stringify(data));
  }, [gold, xp, quests, rewards]);

  // Calculate level from XP
  const level = Math.floor(xp / 100) + 1;
  const xpForNextLevel = level * 100;
  const xpProgress = (xp % 100) / 100 * 100;

  // Complete Quest
  const completeQuest = (questId) => {
    const quest = quests.find(q => q.id === questId);
    if (quest && !quest.completed) {
      setXp(xp + quest.xp);
      setGold(gold + quest.gold);
      setQuests(quests.map(q =>
        q.id === questId ? { ...q, completed: true } : q
      ));
    }
  };

  // Buy Reward
  const buyReward = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (reward && gold >= reward.cost) {
      setGold(gold - reward.cost);
    }
  };

  // Add Quest (Parent Mode)
  const addQuest = () => {
    if (newQuest.title && newQuest.xp && newQuest.gold) {
      const quest = {
        id: Date.now(),
        title: newQuest.title,
        xp: parseInt(newQuest.xp),
        gold: parseInt(newQuest.gold),
        completed: false
      };
      setQuests([...quests, quest]);
      setNewQuest({ title: '', xp: '', gold: '' });
    }
  };

  // Delete Quest (Parent Mode)
  const deleteQuest = (questId) => {
    setQuests(quests.filter(q => q.id !== questId));
  };

  // Add Reward (Parent Mode)
  const addReward = () => {
    if (newReward.title && newReward.cost) {
      const reward = {
        id: Date.now(),
        title: newReward.title,
        cost: parseInt(newReward.cost)
      };
      setRewards([...rewards, reward]);
      setNewReward({ title: '', cost: '' });
    }
  };

  // Delete Reward (Parent Mode)
  const deleteReward = (rewardId) => {
    setRewards(rewards.filter(r => r.id !== rewardId));
  };

  // Reset Daily Quests (Parent Mode)
  const resetQuests = () => {
    setQuests(quests.map(q => ({ ...q, completed: false })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Sword className="w-10 h-10 text-purple-600" />
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                HeroSchool
              </h1>
            </div>

            {/* Parent Mode Toggle */}
            <div className="flex items-center gap-3">
              <Settings className={`w-5 h-5 ${parentMode ? 'text-orange-600' : 'text-gray-400'}`} />
              <button
                onClick={() => setParentMode(!parentMode)}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                  parentMode ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    parentMode ? 'translate-x-9' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${parentMode ? 'text-orange-600' : 'text-gray-500'}`}>
                {parentMode ? 'Parent' : 'Kid'}
              </span>
            </div>
          </div>

          {/* Level & Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="text-2xl font-bold text-purple-700">Level {level}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-blue-500" />
                  <span className="text-xl font-bold text-blue-700">{xp} XP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Coins className="w-6 h-6 text-yellow-500" />
                  <span className="text-xl font-bold text-yellow-700">{gold} Gold</span>
                </div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 text-right mt-1">
              {xp % 100}/{xpForNextLevel - (level - 1) * 100} XP to Level {level + 1}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <button
              onClick={() => setView('quests')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                view === 'quests'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <BookOpen className="w-5 h-5 inline mr-2" />
              Quest Board
            </button>
            <button
              onClick={() => setView('rewards')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                view === 'rewards'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <ShoppingBag className="w-5 h-5 inline mr-2" />
              Reward Store
            </button>
          </div>
        </div>

        {/* Quest Board View */}
        {view === 'quests' && (
          <div>
            {parentMode && (
              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-4">
                <h3 className="text-lg font-bold text-orange-700 mb-3">Add New Quest</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Quest Title"
                    value={newQuest.title}
                    onChange={(e) => setNewQuest({ ...newQuest, title: e.target.value })}
                    className="flex-1 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="number"
                    placeholder="XP"
                    value={newQuest.xp}
                    onChange={(e) => setNewQuest({ ...newQuest, xp: e.target.value })}
                    className="w-24 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="number"
                    placeholder="Gold"
                    value={newQuest.gold}
                    onChange={(e) => setNewQuest({ ...newQuest, gold: e.target.value })}
                    className="w-24 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                  <button
                    onClick={addQuest}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={resetQuests}
                  className="mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                >
                  Reset All Quests
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quests.map((quest) => (
                <div
                  key={quest.id}
                  className={`bg-white rounded-xl shadow-lg p-5 transition-all ${
                    quest.completed
                      ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300'
                      : 'hover:shadow-xl'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3
                        className={`text-xl font-bold mb-2 ${
                          quest.completed ? 'line-through text-green-700' : 'text-gray-800'
                        }`}
                      >
                        {quest.title}
                      </h3>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 text-blue-500" />
                          <span className="font-semibold text-blue-700">{quest.xp} XP</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Coins className="w-5 h-5 text-yellow-500" />
                          <span className="font-semibold text-yellow-700">{quest.gold} Gold</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {!quest.completed && (
                        <button
                          onClick={() => completeQuest(quest.id)}
                          className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg transition-colors"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      )}
                      {quest.completed && (
                        <div className="bg-green-500 text-white p-3 rounded-lg">
                          <Check className="w-5 h-5" />
                        </div>
                      )}
                      {parentMode && (
                        <button
                          onClick={() => deleteQuest(quest.id)}
                          className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {quests.length === 0 && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-500">No quests available. Add some quests in Parent Mode!</p>
              </div>
            )}
          </div>
        )}

        {/* Reward Store View */}
        {view === 'rewards' && (
          <div>
            {parentMode && (
              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-4">
                <h3 className="text-lg font-bold text-orange-700 mb-3">Add New Reward</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Reward Title"
                    value={newReward.title}
                    onChange={(e) => setNewReward({ ...newReward, title: e.target.value })}
                    className="flex-1 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="number"
                    placeholder="Cost"
                    value={newReward.cost}
                    onChange={(e) => setNewReward({ ...newReward, cost: e.target.value })}
                    className="w-32 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                  <button
                    onClick={addReward}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition-all"
                >
                  <div className="flex flex-col h-full">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 flex-1">
                      {reward.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-6 h-6 text-yellow-500" />
                        <span className="text-2xl font-bold text-yellow-700">{reward.cost}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => buyReward(reward.id)}
                          disabled={gold < reward.cost}
                          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                            gold >= reward.cost
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          Buy
                        </button>
                        {parentMode && (
                          <button
                            onClick={() => deleteReward(reward.id)}
                            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {rewards.length === 0 && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-500">No rewards available. Add some rewards in Parent Mode!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
