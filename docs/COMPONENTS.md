# 컴포넌트 트리 (D6 React 연습장)

```
App  [state: completedIds, filter]
│    상수: QUESTS (샘플 데이터, 변하지 않음 → state 아님)
│    계산: totalXp = 완료한 퀘스트의 xp 합
│          visibleQuests = filter를 적용한 QUESTS
│    화면: 필터 버튼 3개 (전체 / 미완료 / 완료)
│
├─ CharacterPanel  (props: totalXp)
│  │   계산: level = calculateLevel(totalXp), 남은 XP = xpToNextLevel(totalXp)
│  └─ XpBar        (props: current, max)   ← <progress>로 접근성 확보
│
└─ QuestList       (props: quests, completedIds, onComplete)
   └─ QuestCard    (props: quest, completed, onComplete)   key = quest.id
```

## 데이터 흐름 (완료 클릭)
QuestCard의 완료 버튼 → onComplete(quest.id) → QuestList가 그대로 전달
→ App이 setCompletedIds로 state 변경 → 리렌더링
→ totalXp 다시 계산 → CharacterPanel·XpBar 갱신