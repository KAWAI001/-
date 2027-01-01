export type Agent = {
  name: string; role: string; origin: string; image: string; accent: string;
  personality: string; story: string; quote: string; dossier: string;
}
const img = (id: string) => `https://media.valorant-api.com/agents/${id}/fullportrait.png`
export const agents: Agent[] = [
  { name:'FADE', role:'INITIATOR', origin:'TÜRKIYE', image:img('dade69b4-4f5a-8528-247b-219e5a1facd6'), accent:'#8b9a9e', personality:'沉著、敏銳，習慣從恐懼裡找線索。', story:'來自土耳其的賞金獵人，曾以掌握的祕密追查 VALORANT Protocol。她能將恐懼化為實體般的力量，讓藏起來的真相無處可逃。', quote:'「每個人都有不想面對的夢。」', dossier:'NIGHTMARE / CASE 04' },
  { name:'JETT', role:'DUELIST', origin:'KOREA', image:img('add6443a-41bd-e414-f6ad-e58d267f4e95'), accent:'#b8d6dc', personality:'俐落、愛開玩笑，想到就做。', story:'來自韓國的風之特務。她的速度與自信讓她總是衝在最前面，但她也曾因過去事件而被誤解。', quote:'「來追我啊。」', dossier:'WIND / CASE 07' },
  { name:'OMEN', role:'CONTROLLER', origin:'UNKNOWN', image:img('8e253930-4c05-31dd-1b6c-968525494517'), accent:'#6875a0', personality:'寡言、神祕，記憶像破碎的影子。', story:'一位被過去撕裂的存在。他的記憶殘缺，身分與曾經發生的事仍有許多謎團，只能在陰影之中尋找答案。', quote:'「我曾經是誰？」', dossier:'SHADOW / CASE 00' },
  { name:'REYNA', role:'DUELIST', origin:'MEXICO', image:img('a3bfb853-43b2-7238-a4f1-ad90e9e46bcc'), accent:'#b96b58', personality:'強勢、自信，對重要的人有很深的牽掛。', story:'來自墨西哥的 Radiant。她的力量與生命連結，對妹妹 Lucia 的保護是她許多選擇背後的原因。', quote:'「我為自己而戰。」', dossier:'EMPRESS / CASE 02' },
  { name:'SAGE', role:'SENTINEL', origin:'CHINA', image:img('569fdd95-4d10-43ab-ca70-79becc718b46'), accent:'#a9c8b9', personality:'溫柔、可靠，也有堅定的一面。', story:'來自中國的 Radiant，擁有治癒與生命相關的能力。她是隊伍裡穩定的支柱，但守護他人也意味著承擔責任。', quote:'「保持冷靜，還有希望。」', dossier:'LIFE / CASE 05' },
]
export const praise = [
  '妳真的很可愛。','今天的妳也很值得被喜歡。','不用每天都很有精神也沒關係。','妳不需要完美才值得被珍惜。',
  '妳的存在本身就很特別。','今天辛苦了。','如果累了就休息一下吧。','希望妳今天可以多笑一點。',
  '妳認真做自己的樣子，很好看。','就算今天普通，也不代表今天沒有價值。','妳可以慢慢來，真的沒關係。','記得把一點溫柔也留給自己。'
]
export const comfort: Record<string,string[]> = {
  HAPPY:['那就讓今天的快樂持續久一點吧！','把今天的小確幸偷偷收藏起來。'],
  NORMAL:['平凡的一天也值得被好好珍惜。','普通也很好，妳不必每天都很精彩。'],
  TIRED:['辛苦了，今天可以先休息。','不用把所有事情今天做完，慢慢來。'],
  SAD:['不用急著開心起來，妳值得被溫柔對待。','現在的心情也值得被接住，不必假裝沒事。'],
  "DON'T WANT TO TALK":['那就什麼都不說，安靜待一會也很好。','不用解釋。這裡可以只是安靜的一頁。']
}
export const duoLines = ['這局可以輸，但不能不跟妳雙排。','妳負責復活，我負責再次倒地。','我每次都死，但妳每次都救我。','這次我保證……好啦，先別相信我。','CHAMBER：我是不是該重新評估隊友？']
