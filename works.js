/* 작업 목록: 여기만 고치면 메인, 목록, 상세 화면이 모두 바뀌어요.
   id       주소에 쓰이는 영문 이름 (겹치지 않게)
   category "web" / "video" / "graphic"
   thumb    목록 이미지, wide: true면 16:9 큰 카드
   youtube  유튜브 주소의 v= 뒤 글자. 비워 두면 main 이미지가 대신 보여요.
   images   상세의 이미지들. 적은 순서대로 3장씩 자동으로 배치돼요 (4:3, wide 작품은 16:9 비율)
   draft    true면 아직 누를 수 없는 임시 카드 */
const CATEGORIES = [
  { id: "web", name: "Web·UI", soon: true },
  { id: "video", name: "Video" },
  { id: "graphic", name: "Graphic", soon: true }, // 작업이 생기면 soon: true를 지우세요
];

const WORKS = [
  { id: "angel-bite", category: "video", title: "Angel Bite", period: "2026.11.18 - 2026.11.19", wide: true, thumb: "https://i.ytimg.com/vi/GKmaY3AUnUo/maxresdefault.jpg", youtube: "GKmaY3AUnUo", about: "보이넥스트도어(BOYNEXTDOOR) 태산 에딧 영상", tool: "Adobe Premiere Pro, Figma" },
  { id: "girl-x-friend", category: "video", title: "Girl X Friend", period: "2026.11.25 - 2026.12.03", wide: true, thumb: "img/girl.jpg", youtube: "xWcWxYhRNmg", about: "보이넥스트도어(BOYNEXTDOOR) 태산 에딧 영상", tool: "Adobe Premiere Pro, Figma",
    images: [
      "img/girl-01.webp", "img/girl-02.webp", "img/girl-03.webp",
      "img/girl-04.webp", "img/girl-05.webp",
    ] },
  { id: "look-here", category: "video", title: "여기 봐", period: "2026.12.17 - 2026.12.18", thumb: "img/look.jpg", youtube: "-dTV5jC-R5I", about: "보이넥스트도어(BOYNEXTDOOR) 태산 에딧 영상", tool: "Adobe Premiere Pro, Figma",
    images: [
      "img/look-01.webp", "img/look-02.webp", "img/look-03.webp",
      "img/look-04.jpg", "img/look-05.webp", "img/look-06.webp",
      "img/look-07.webp", "img/look-08.webp", "img/look-09.webp",
      "img/look-10.webp", "img/look-11.webp",
    ] },
  { id: "first-love-killer", category: "video", title: "첫사랑 킬러 (初恋キラー)", period: "2026.12.20 - 2026.12.21", thumb: "img/killer.jpg", youtube: "yHj-i79F7ms", about: "보이넥스트도어(BOYNEXTDOOR) 성호, 재현, 태산 에딧 영상", tool: "Adobe Premiere Pro, Figma",
    images: ["img/killer-03.webp", "img/killer-01.webp", "img/killer-02.webp"] },
  {
    id: "merry-happy", category: "video", title: "Merry & Happy", period: "2026.12.23 - 2026.12.24",
    thumb: "img/merry-a.jpg",
    about: "보이넥스트도어(BOYNEXTDOOR) 태산 에딧 영상",
    tool: "Adobe Premiere Pro, Figma",
    youtube: "tM1rxpxThK0",
    main: "img/merry-main.jpg",
    images: [
      "img/merry-01.webp", "img/merry-02.webp", "img/merry-03.webp",
      "img/merry-04.webp", "img/merry-05.webp",
    ],
  },
];
