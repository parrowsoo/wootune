const fortunes = [
 "커피든 뭐든 어쨌든 음료수 샀다면 정윤이에게 인증샷을 보내봅시다.",
 "저녁은 정윤이가 좋아하는 떡볶이 어떠세요?", 
 "오늘의 미션, 길 가다 자만추 강아지 3마리 사진 찍기.",
 "내일은 검은 옷 말고 색깔잇는 상의 입어보세요.",
 "셀카 5장 찍고 제일 잘나온거 정윤이에게 보내기.",
 "muse의 starlight 노래 추천.",
 "지하철에서 시발 몇 번 하는지 세어보기.",
 "(절대 갖고싶어서 넣은 문장은 아님)깜짝 선물로 포켓몬 카드팩 추천합니다.",
 "그림판을 켜서 노란 고양이를 한 마리 그린 후 정윤이에게 보내봅시다.",
 "눈 뜨고 출근한 나 자신, 이건 정말 대단한 일이야, 칭찬해드립니다.",
 "의외의 tmi, 우정윤은 초밥을 먼저 먹으러가자하진않지만 먹자하면 따라갑니다."
];

document.getElementById("btn").addEventListener("click", () => {
  const i = Math.floor(Math.random() * fortunes.length);
  document.getElementById("result").textContent = fortunes[i];
});
