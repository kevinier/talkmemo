import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/navigation';
import { useMemoirStore, useCollectionStore, useUserStore } from './src/store';

export default function App() {
  const initializeMockData = React.useCallback(() => {
    const { setMemoirs } = useMemoirStore.getState();
    const { setCollections } = useCollectionStore.getState();
    const { setUser } = useUserStore.getState();

    setUser({
      id: 'user-1',
      nickname: '王德明',
      phone: '138****8888',
      storageUsed: 1288490188,
      storageLimit: 5368709120,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    setMemoirs([
      {
        id: 'memoir-1',
        userId: 'user-1',
        title: '童年的夏天',
        content: '记得那是一个夏天的午后，我和小伙伴们一起去村头的小河边玩耍。河水清澈见底，我们在水里摸鱼、打水仗，玩得不亦乐乎。太阳落山的时候，每个人都晒得黑黑的，回家还不忘带上几个摸来的小鱼。奶奶总是笑着说我像个小泥猴。那些日子虽然简单，但是真的很快乐，现在想起来心里还是暖暖的。',
        rawTranscript: '嗯... 记得那是一个夏天的午后，然后我和小伙伴们一起去村头的小河边玩耍...',
        memoirDate: '1965-07',
        recordedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        durationSeconds: 185,
        audioUrl: '',
        status: 'completed',
        eraTag: '六十年代',
        wordCount: 156,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: 'memoir-2',
        userId: 'user-1',
        title: '第一次去北京',
        content: '一九七八年的秋天，我第一次去北京。那时候我才十几岁，跟着父亲坐了整整一天一夜的绿皮火车。到了北京，第一眼看到天安门的时候，心里特别激动。我们去了故宫、颐和园，还爬了长城。那是我人生中最难忘的一次旅行。',
        rawTranscript: '然后呢，一九七八年的秋天，我第一次去北京...',
        memoirDate: '1978-10',
        recordedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
        durationSeconds: 240,
        audioUrl: '',
        status: 'completed',
        eraTag: '七十年代',
        wordCount: 128,
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
      {
        id: 'memoir-3',
        userId: 'user-1',
        title: '参加工作的第一天',
        content: '一九九二年，我从学校毕业，分配到了工厂工作。第一天上班，心里既紧张又兴奋。车间里机器轰鸣，师傅们都很热情。师傅姓王的老师傅带我熟悉环境，告诉我要我要好好干。那一天的感觉，现在还记得清清楚楚的。',
        memoirDate: '1992-08',
        recordedAt: new Date(Date.now() - 86400000).toISOString(),
        durationSeconds: 312,
        audioUrl: '',
        status: 'completed',
        eraTag: '九十年代',
        wordCount: 189,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ]);

    setCollections([
      {
        id: 'col-1',
        userId: 'user-1',
        title: '我的童年',
        description: '那些无忧无虑的童年时光',
        memoirCount: 12,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'col-2',
        userId: 'user-1',
        title: '青春岁月',
        description: '年轻时候的故事',
        memoirCount: 8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);
  }, []);

  React.useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  return (
    <SafeAreaProvider>
      <RootNavigator />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
