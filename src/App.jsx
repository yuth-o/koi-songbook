import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Plus,
  Music,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Download,
  Upload,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  Edit3,
  Check,
  X,
  Cloud,
  Sparkles,
  Sliders,
  ArrowUpDown,
  Moon,
  Sun,
  Lock,
  Unlock
} from 'lucide-react';

// ==========================================
// 1. 코이의 노래책 전체 원본 데이터
// 형식: 가수|곡 제목|메모
// ==========================================
const RAW_SONGS_DATA = `
10CM|Pet|부끄러움
10CM|그라데이션|
10CM|너에게 닿기를|
10CM|매트리스|
10CM|사랑은 은하수 다방에서|
10CM|스토커|
10CM|폰서트|
40mp|연애재판|
가을방학|가끔 미치도록 네가 안고 싶어질 때가 있어|
거미|친구라도 될 걸 그랬어|고음곡
거미|날 그만 잊어요|
거미|어른 아이|
김민석|사랑의 언어|
거북이|비행기|
검정치마|기다린 만큼, 더|개못함
검정치마|나랑 아니면|
경서|나의 X에게|
경서|밤 하늘의 별을|
경서|칵테일 사랑|
경서|첫 키스에 내 심장은 120BPM|고음곡
권진아|끝|고음곡
권진아|시계바늘|
권진아|씨스루|미숙곡
권진아|오늘 뭐 했는지 말해 봐|
권진아|이별 뒷 면|
권진아|뭔가 잘못됐어|미숙곡
권진아|fly away|
권진아|lonely night|
권진아|그녀가 말했다|고음곡
권진아|운이 좋았지|잠시 닫음
권진아|뭔가 잘못됐어|잠시 닫음
김나영|봄 내음보다 너를|잠시 닫음
규현|광화문에서|고음곡
김윤아|Going Home|
김필선|마마|
꿈빛 파티시엘|내 꿈은 파티시엘|부끄러움
뉴진스|Ditto|
뉴진스|Hype boy|미숙곡
디핵|오하요 마이 나이트|
다다다|마음의 날개|
다다다|내게 와 줘|
다비치|두 사랑|
달빛천사|Eternal Snow|
달빛천사|Love Chronicle|
달빛천사|Myself|
달빛천사|나의 마음을 담아|
달의 하루|염라|고음곡
디지몬|안녕! 디지몬|
딘|D|
라붐|상상더하기|고음곡
러블리즈|안녕|
러블리즈|어제처럼 굿나잇|고음곡
러블리즈|아츄|고음곡
러블리즈|카메오|
러블리즈|캔디 젤리 러브|
레드벨벳|퀸덤|
레드벨벳|싸이코|
레드벨벳|환생|
레드벨벳|Day 1|고음곡
레드벨벳|Would U|
레드벨벳|러시안 룰렛|
레드벨벳|아이스크림 케이크|
레드벨벳|장미꽃 향기는 바람에 날리고|
레드벨벳|Take It Slow|
레드벨벳|사탕|
레드벨벳|Automatic|미숙곡
레드벨벳|somethin kinda crazy|
레드벨벳|little little|
레이나|선잠|미숙곡
로이킴|그때 헤어지면 돼|
로시|구름|
로시|stars|미숙곡
로쿠데나시|그저 목소리 하나|고음곡 / 중간에 키바뀜
린|사랑했잖아|
마법의 성|Hug|
미키토P|로키|
민쇼크|약속의 꽃|80%
마골피|비행소녀|고음곡
민서|멋진 꿈|고음곡
민서|좋아|고음곡
박보영|아마도 그건|
박봄|You & I|고음곡
박혜경|Lemon Tree (레몬트리)|
박효신|눈의 꽃|고음곡
뱅크|가질 수 없는 너|+2key
백넘버|크리스마스 송|미숙곡
백넘버|해피엔드|미숙곡
백아|첫사랑|미숙곡
백아연|말해 줘|
백아연|사랑인 듯 아닌 듯|
백아연|이럴 거면 그러지 말지|고음곡
백예린|그의 바다|
백예린|산책|
백예린|왜? 날|고음곡
백예린|우주를 건너|
백예린|지켜 줄게|
백예린|한계|
백예린|스퀘어|고음곡
백예린|bye bye my blue|
백예린|Antifreeze|
백예린|POPO|
백예린|0310|
백예린|다시 난 여기|고음곡
보아|Everlasting|고음곡
보아|그런 너|미숙곡
볼빨간사춘기|너는 내 세상이었어|고음곡
볼빨간사춘기|나의 사춘기에게|고음곡
볼빨간사춘기|심술|
볼빨간사춘기|썸 탈 거야|
볼빨간사춘기|여행|
볼빨간사춘기|우주를 줄게|
볼빨간사춘기|좋다고 말해|
볼빨간사춘기|처음부터 너와 나|
볼빨간사춘기|Blue|
비비|밤양갱|
비비|불륜|
비비|신경 쓰여|
비투비|그리워하다|미숙곡
비투비|너 없인 안 된다|미숙곡
비투비|두 번째 고백|
비투비|울면 안 돼|
산나비|끝났다는 것은 다시 시작된다는 것을|고음곡
산들|취기를 빌려|
성시경|내게 오는 길|
성시경|너의 모든 순간|
성시경|좋을 텐데|
성시경|거리에서|
소녀시대|다시 만난 세계|고음곡
소녀시대|첫눈에|고음곡
소녀시대|Baby Baby|
소녀시대|Gee|
소녀시대|Kissing You|
소녀시대|Lion Heart|
소녀시대|Run Devil Run|
소녀시대|힘내|
소녀시대|별별별|
소녀시대|여자친구|
소녀시대|에뛰드|
소향|나 언젠간 떠날 거야|고음곡
스웨덴 세탁소|그래도 나 사랑하지|
스탠딩 에그|사랑한대|
스탠딩 에그|Little Star|
스텔라장|빌런|
스텔라장|우르릉 쾅쾅쾅|
스트레이|너, 너|고음곡
시유|돈만 있으면|
시유|우산|
심규선|꽃처럼 한 철만 사랑해 줄 건가요|
심규선|달과 6펜스|
심규선|소로|고음곡
심규선|수피|
심규선|아라리|
심규선|아플래|1절만 가능
심규선|파탈리테|
이하이|한숨|
이하이|Rose|살짝미숙
이하이|Only|살짝미숙
아야츠노 유니|내꺼하는 법|고음곡
아야츠노 유니|슈파도파|
아이들|나는 아픈 건 딱 질색이니까|
아이들|클락션|
아이들|Nxde|
아이들|Tomboy|미숙곡
아이리 칸나|최종화|고음곡
아이브|After Like|
아이브|Baddie|
아이브|Eleven|
아이브|Kitsch|
아이브|Love Dive|
아이브|Off The Record|
아이브|Rebel Heart|
아이유|기차를 타고|
아이유|Everything's Alright|
아이유|삼촌|
아이유|Red Queen|
아이유|Voice mail|
아이유|애타는 마음|
아이유|너랑 나|
아이유|너의 의미|
아이유|네모의 꿈|
아이유|네버엔딩스토리|고음곡
아이유|느리게 하는 일|
아이유|다섯째 손가락|
아이유|드라마|
아이유|라일락|
아이유|flu|
아이유|레옹|
아이유|마음|
아이유|마음을 드려요|
아이유|모던 타임즈|고음곡
아이유|무릎|
아이유|미아|고음곡
아이유|밤편지|
아이유|복숭아|
아이유|분홍신|
아이유|rain drop|고음곡
아이유|비밀|고음곡
아이유|비밀의 화원|
아이유|삐삐|
아이유|빨간 운동화|
아이유|싫은 날|
아이유|셀러브리티|
아이유|얼음꽃|고음곡
아이유|어푸|
아이유|우울시계|
아이유|을의 연애|
아이유|이런 엔딩|
아이유|있잖아|고음곡
아이유|잊어야 한다는 마음으로|
아이유|자장가|
아이유|졸업하는 날|
아이유|크레파스|
아이유|하루 끝|고음곡
아이유|하바나 (HAVANA)|
아이유|Love poem|고음곡
아이유|Someday|
아이유|Coin|
아이유|Obliviate|고음곡
아이유|Strawberry Moon|고음곡
아이유|내 꿈은 파티시엘|고음곡
아이유|내 손을 잡아|고음곡
아이유|겨울잠|
아이유|벽지 무늬|
아이유|혼자 있는 방|
아일릿|빌려온 고양이|
아일릿|cherish|
아이오아이|소나기|고음곡
우즈|tide|
유성은|집으로 데려가줘|고음곡
원모어챈스|널 생각해|
악뮤|오랜 날 오랜 밤|
악뮤|어떻게 이별까지 사랑하겠어 널 사랑하는거지|
악뮤 (AKMU)|후라이의 꿈|
악뮤 (AKMU)|200%|
악뮤 (AKMU)|Give Love (기브 러브)|
악뮤 (AKMU)|Re-bye (리바이)|미숙곡
안예은|문어의 꿈|
안예은|상사화|
안예은|홍연|고음곡
양방언|기억해요|
박혜경|카누를 타고 파라다이스에 갈 때|미숙곡
박혜경|Lemon Tree|
어구스틱 콜라보|묘해, 너와|고음곡
어반자카파|널 사랑하지 않아|
이적|빨래|
이아람|엔딩크레딧|
위아더나잇|티라미수케이크|
에코|행복한 나를|
에스파|드라마|
에스파|도깨비불|
에스파|수퍼노바|
에스파|Spicy|고음곡
에이프릴|봄의 나라 이야기|
에이핑크|Remember|고음곡
에이핑크|My My|
에이핑크|Mr. Chu|
에이핑크|No No No|
에이핑크|U You|
에일리|저녁 하늘|고음곡
에일리|첫눈처럼 너에게 가겠다|고음곡
에일리|Heaven (헤븐)|고음곡
에프엑스|라차타|
에프엑스|일렉트릭쇼크|
에프엑스|제트별|
에프엑스|첫사랑니|
에프엑스|피노키오|
에프엑스|All Night|
에프엑스|Airplane|
에프엑스|NU 예삐오|졸업
에프엑스|좋아해도 되나요?|
예나|너만 아니면 돼|
예나|착하다는 말이 제일 싫어|
오마이걸|다섯 번째 계절|
오마이걸|돌핀|
오마이걸|불꽃놀이|
오마이걸|비밀정원|
오마이걸|한 발짝 두 발짝|
오마이걸|번지 (Bungee)|
오마이걸|Dun Dun Dance|
오마이걸|Real Love|
오마이걸|내 얘기를 들어 봐 (아잉)|부끄러움
오오츠카 아이|사쿠란보|고음곡
오쿠 하나코|가넷|
오쿠 하나코|변하지 않는 것|
옥상달빛|달리기|
옥상달빛|수고했어 오늘도|
요루시카|그저 네게 맑아라|
요루시카|그래서 나는 음악을 그만두었다|고음곡
요루시카|비와 카푸치노|
요루시카|좌우맹|
요루시카|사양|
요아소비|아마도|미숙곡
요아소비|조금만 더|미숙곡
우예린|붉은 장미|
우효|민들레|
원위|야행성|미숙곡
유미|별|
윤종신|오르막길|
윤종신|좋니|고음곡
윤하|기다리다|
윤하|내 남자친구를 부탁해|고음곡
윤하|비밀번호 486|고음곡
윤하|서른 밤째|
윤하|사건의 지평선|고음곡
윤하|오르트구름|미숙곡
윤하|혜성|고음곡
윤하|그 거리|고음곡
윤하|말도 안 돼|
음율|반비례|
음율|월담소녀|
음율|피차일반|
이누야샤|Grip|고음곡
이누야샤|장난스러운 키스|
이무진|신호등|
이무진|청춘만화|미숙곡
이문세|깊은 밤을 날아서|
이선희|여우비|
이소라|나를 사랑하지 않는 그대에게|
이소라|내 곁에서 떠나가지 말아요|
이소라|바람이 분다|고음곡
이소라|시시콜콜한 이야기|
이소라|처음 느낌 그대로|
이수영|시대를 초월한 마음|고음곡
임영웅|사랑은 늘 도망가|미숙곡
임재범|이 밤이 지나면|미숙곡
잔나비|주저하는 연인들을 위해|
잔나비|사랑하긴 했었나요 스쳐가는 인연이었나요 짧지않는 우리 함께했던 시간들이 자꾸 내 마음을 가둬두네|미숙곡
장나라|나도 여자랍니다|
장나라|Sweet Dream|
장범준|노래방에서|
장범준|흔들리는 꽃들 속에서 네 샴푸향이 느껴진거야|
정승환|너였다면|
정승환|눈사람|
정승환|사랑에 빠지고 싶다|+4key
정은지|하늘바라기|
제이레빗|선잠|
제이레빗|웃으며 넘길래|
제이레빗|바람이 불어오는 곳|
제이레빗|Happy Things|
조유리|LOVE shhh!|
조이|여우야|
조이|안녕|고음곡
조이|좋은 사람 있으면 소개시켜 줘|
조이|Day By Day|
조이|Happy Birthday to You|
조이|Je T'aime (쥬뗌므)|
조이|좋을 텐데|
주니엘|Illa Illa (일라일라)|
주니엘|Everlasting Sunset|
정준일|안아줘|5key / F
츄|일과 이분의 일|
츄|별 (원곡: 유미)|
치즈|좋아해|
치즈|퇴근 시간|Mood Indigo (무드 인디고)
치즈|사랑인가요|
치즈|Madeleline Love (마들렌 러브)|
치즈|Mango (망고)|
치즈|Mood Indigo (무드 인디고)|고음곡
최유리|동그라미|
최유리|숲|
최유리|밤, 바다|
최유리|잘 지내자, 우리|미숙곡
최유리|생각을 멈추다보면|
카노|세상에서 가장 가까이 있는데도|고음곡
카드캡터체리|Catch You Catch Me|
카라|루팡|
카라|미스터|
카라|점핑|
카라|STEP|고음곡
케로로|사랑을 주세요|
케이시|사실말야내가말야그게그러니까말이야|고음곡
코레사와|연인 실격|
코레사와|타바코|고음곡
트와이스|우아하게|
트와이스|merry & happy (메리 앤 해피)|
트와이스|what is love?|
트와이스|치얼업|
트와이스|라이키|
트와이스|dance the night away|
태연|11:11|
태연|그대라는 시|
태연|그래비티|고음곡
태연|너를 그리는 시간|고음곡
태연|들리나요|
태연|만약에|
태연|weekend|
태연|U R|고음곡
태연|INVU|고음곡
태연|불티|
태연|time lapse|고음곡
태연|rain (레인)|고음곡
태연|커튼콜|
태연|서커스|
태연|To. X|
태연|Happy|
태연|스트레스|아직 안 받음
태연|수채화|
태연|make me love you|
태연|when i was young|
태연|Lonely|
태연|Blue|
태티서|안녕|
플라이투더스카이|너를 너를 너를|
플라이투더스카이|Missing You|
페노메코|걘 아니야 Part.2|
하츠투하츠|Style|미숙곡
하데스|메가피스하모니|
하이수현|나는 달라|
한로로|사랑하게 될 거야|
한로로|자처|고음곡
한로로|0+0|
허회경|김철수씨 이야기|
허회경|그렇게 살아가는 것|살짝 미숙
허니웍스|세계는 사랑에 빠져 있어|KO / JP [일어미숙] / 고음
허니웍스|팬서비스|KO / JP / 고음곡
헤이즈|비가 오는 날엔|
헤이즈|비도 오고 그래서|
헤이즈|저 별|
헤이즈|널 너무 모르고|
헤이즈|돌아오지 마|
헤이즈|And July|
헤이즈|Jenga (젠가)|
호시노 겐|코이|
호시마치 스이세이|비비디바|고음곡
화요비|그런 일은|고음곡
화요비|이런 밤|
Aimer|별무리비너스|
Aimer|카타오모이|
B1A4|이게 무슨 일이야|
B1A4|잘 자요 굿나잇|
Day6 (데이식스)|사랑 이게 맞나 봐|
Day6 (데이식스)|놓아 놓아 놓아|
Day6 (데이식스)|한 페이지가 될 수 있게|고음곡
Day6 (데이식스)|HAPPY|졸업…
Day6 (데이식스)|congratulations|
DECO*27|모니터링|미숙곡
eill|피날레|
Ex|잘 부탁드립니다|고음곡
GD (지디)|Heart Breaker|부끄러움
GD (지디)|This love|
Hebi (헤비)|Be I|고음곡
Hebi (헤비)|늘|고음곡
LISA|증표|고음곡
LOVE LIVE!|Snow halation|고음곡
LOVE LIVE!|START:DASH|
LOVE LIVE!|우리들은 하나의 빛|
Lucy|히어로|미숙곡
QWER|고민중독|
QWER|내 이름 맑음|
QWER|별의 하모니|고음곡
QWER|안녕 나의 슬픔|고음곡
QWER|행복해져라|
Teshima Aoi|숲 속의 작은 레스토랑|
Vaundy|불가행력|미숙곡
Vaundy|무희|미숙곡
YUI|Cherry|
`;

const INITIAL_SONGS = RAW_SONGS_DATA.trim()
  .split('\n')
  .filter((line) => line.trim())
  .map((line, index) => {
    const [artist = '', title = '', memo = ''] = line.split('|');
    return {
      id: `koi-song-${String(index + 1).padStart(3, '0')}`,
      artist: artist.trim(),
      title: title.trim(),
      memo: memo.trim(),
      originalKey: '다장조',
      favorite: false,
      createdAt: index + 1,
      content: ''
    };
  });

const STORAGE_KEY = 'koi_songbook_v5_456songs';
const GUIDE_STORAGE_KEY = 'koi_songbook_guide_board_v2';
const THEME_STORAGE_KEY = 'koi_songbook_theme_v1';
const ADMIN_AUTH_KEY = 'koi_songbook_admin_unlocked_v1';
const ADMIN_PASSCODE = '0216';

const SUPABASE_URL = 'https://iyrzunppvureeisutght.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_PN2geANl2WMM_WX7IL_5_Q_RBnkznWk';
const IS_CLOUD_ENABLED = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('xxxxxxxxxxxx')
);

async function fetchCloudState() {
  if (!IS_CLOUD_ENABLED) return null;
  const cleanUrl = SUPABASE_URL.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '');
  const res = await fetch(
    `${cleanUrl}/rest/v1/koi_songbook_state?id=eq.main&select=songs,guide_data`,
    {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`
      }
    }
  );
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || '클라우드 데이터를 불러오지 못했습니다.');
  }
  const rows = await res.json();
  return rows[0] || null;
}

async function saveCloudState(songsPayload, guidePayload) {
  if (!IS_CLOUD_ENABLED) return;
  const cleanUrl = SUPABASE_URL.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '');
  const res = await fetch(
    `${cleanUrl}/rest/v1/koi_songbook_state?on_conflict=id`,
    {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        id: 'main',
        songs: songsPayload,
        guide_data: guidePayload,
        updated_at: new Date().toISOString()
      })
    }
  );
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || '클라우드 저장 중 오류가 발생했습니다.');
  }
}

const DEFAULT_GUIDE_DATA = {
  sectionLabel: '신청 안내',
  sectionTitle: '신청 기준 및 숙제 현황',
  categoryHeader: '🎤 구분',
  balloonHeader: '🎈 기준',
  completedHeader: '숙제 완료',
  inProgressHeader: '숙제 현황',
  tempClosedHeader: '임시 닫음 (0/3)',
  rows: [
    {
      id: 'general',
      category: '일반곡',
      balloon: '100개',
      balloonColor: 'text-sky-500',
      completed: '',
      inProgress: '사랑의 방식',
      tempClosed: '70%',
      locked: false
    },
    {
      id: 'high',
      category: '고음곡',
      balloon: '192개',
      balloonColor: 'text-amber-500',
      completed: '',
      inProgress: '',
      tempClosed: '',
      locked: false
    },
    {
      id: 'shy',
      category: '부끄러움곡',
      balloon: '300개',
      balloonColor: 'text-rose-500',
      completed: '',
      inProgress: '',
      tempClosed: '',
      locked: false
    },
    {
      id: 'hw-kr',
      category: '숙제 곡 (한국)',
      balloon: '500개',
      balloonColor: 'text-slate-700',
      completed: '',
      inProgress: '',
      tempClosed: '',
      locked: true
    },
    {
      id: 'hw-foreign',
      category: '숙제 곡 (외국)',
      balloon: '1,500개',
      balloonColor: 'text-slate-700',
      completed: '',
      inProgress: '',
      tempClosed: '',
      locked: true
    }
  ],
  notices: [
    {
      id: 'notice-1',
      text: '목 상태나 당일 컨디션에 따라 거절 또는 순서 조정될 수 있습니다. 도전 미션으로 부탁드려요 !'
    },
    {
      id: 'notice-2',
      text: "'미숙' 태그가 붙은 곡은 약 70~80% 정도 숙지된 상태입니다. 하지만 '미숙' 태그가 없어도 오랜만에 부르면 틀릴 수 있습니다. ㅠ.ㅠ 헷"
    },
    {
      id: 'notice-3',
      text: '원하는 곡이나 가수가 있다면 단축키(모바일은 위쪽 돋보기)를 눌러서 편하게 찾아보세요!'
    },
    {
      id: 'notice-4',
      text: '아이돌노래/아이유/태연 노래는 노래책에 없어도 알 수 있습니다! (채팅으로 물어봐 주세요!)'
    }
  ]
};

const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_TO_SHARP = {
  Db: 'C#',
  Eb: 'D#',
  Gb: 'F#',
  Ab: 'G#',
  Bb: 'A#'
};

function transposeSingleChord(chord, semitones) {
  const match = chord.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return chord;

  let [, root, suffix] = match;
  if (FLAT_TO_SHARP[root]) {
    root = FLAT_TO_SHARP[root];
  }

  const currentIndex = NOTES_SHARP.indexOf(root);
  if (currentIndex === -1) return chord;

  const newIndex = (currentIndex + semitones + 120) % 12;
  return `${NOTES_SHARP[newIndex]}${suffix}`;
}

function transposeText(text, semitones) {
  if (!semitones || semitones === 0) return text;
  return text.replace(/\[([^\]]+)\]/g, (_, inside) => {
    const isSection = /^(도입|절|후렴|브릿지|아웃트로|간주|전주|1절|2절|무반주)/i.test(
      inside.trim()
    );
    if (isSection) return `[${inside}]`;
    return `[${transposeSingleChord(inside.trim(), semitones)}]`;
  });
}

function LyricsChordRenderer({ content, transpose, fontSize, showChords, isDark }) {
  const transposedContent = useMemo(
    () => transposeText(content || '', transpose),
    [content, transpose]
  );

  if (!transposedContent.trim()) {
    return (
      <div className={`py-10 text-center text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        <p className={`font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          아직 등록된 가사나 악보 메모가 없습니다.
        </p>
        <p className="text-xs mt-1">
          오른쪽 위쪽의 <span className={`font-bold ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>수정</span> 단추를 눌러 가사나
          화음을 자유롭게 입력해 보세요!
        </p>
      </div>
    );
  }

  const lines = transposedContent.split('\n');

  return (
    <div
      className="space-y-3 leading-relaxed transition-all duration-150 select-text"
      style={{ fontSize: `${fontSize}px` }}
    >
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={lineIdx} className="h-3" />;
        }

        const sectionMatch = trimmed.match(
          /^\[(도입|절|후렴|브릿지|아웃트로|간주|전주|1절|2절|무반주)[^\]]*\]$/i
        );
        if (sectionMatch) {
          return (
            <div key={lineIdx} className="pt-3 pb-1">
              <span
                className={`inline-block px-2.5 py-0.5 text-xs font-bold tracking-wider rounded-md border ${
                  isDark
                    ? 'bg-sky-950/80 text-sky-300 border-sky-800'
                    : 'bg-sky-100 text-sky-800 border-sky-200'
                }`}
              >
                {trimmed.replace(/^\[|\]$/g, '')}
              </span>
            </div>
          );
        }

        const tokens = [];
        const regex = /\[([^\]]+)\]/g;
        let match;

        const firstMatch = regex.exec(line);
        if (!firstMatch) {
          return (
            <p
              key={lineIdx}
              className={`whitespace-pre-wrap font-normal ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {line}
            </p>
          );
        }

        if (firstMatch.index > 0) {
          tokens.push({
            chord: '',
            text: line.slice(0, firstMatch.index)
          });
        }

        regex.lastIndex = 0;
        const matches = [];
        while ((match = regex.exec(line)) !== null) {
          matches.push({
            chord: match[1],
            index: match.index,
            length: match[0].length
          });
        }

        for (let i = 0; i < matches.length; i++) {
          const current = matches[i];
          const next = matches[i + 1];
          const textStart = current.index + current.length;
          const textEnd = next ? next.index : line.length;
          const lyricSegment = line.slice(textStart, textEnd);

          tokens.push({
            chord: current.chord,
            text: lyricSegment
          });
        }

        return (
          <div key={lineIdx} className="flex flex-wrap items-end leading-snug">
            {tokens.map((token, idx) => (
              <span key={idx} className="inline-flex flex-col justify-end">
                {showChords && (
                  <span
                    className={`font-mono font-bold select-none pr-1.5 ${
                      isDark ? 'text-sky-400' : 'text-sky-600'
                    } ${token.chord ? 'min-h-[1.25em]' : 'min-h-[1.25em] opacity-0'}`}
                    style={{ fontSize: `${Math.max(12, fontSize - 2)}px` }}
                  >
                    {token.chord || '.'}
                  </span>
                )}
                <span className={`whitespace-pre ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {token.text || (token.chord ? '   ' : '')}
                </span>
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function getMemoBadgeStyle(memo, isDark) {
  if (!memo) return '';
  if (memo.includes('고음')) {
    return isDark
      ? 'bg-sky-950/80 text-sky-300 border-sky-800/80'
      : 'bg-sky-50 text-sky-700 border-sky-200';
  }
  if (memo.includes('미숙') || memo.includes('개못함')) {
    return isDark
      ? 'bg-amber-950/70 text-amber-300 border-amber-800/80'
      : 'bg-amber-50/90 text-amber-700 border-amber-200/80';
  }
  if (memo.includes('잠시 닫음') || memo.includes('졸업') || memo.includes('안 받음')) {
    return isDark
      ? 'bg-slate-800 text-slate-400 border-slate-700'
      : 'bg-slate-100 text-slate-500 border-slate-200';
  }
  if (memo.includes('부끄러움')) {
    return isDark
      ? 'bg-pink-950/70 text-pink-300 border-pink-800/80'
      : 'bg-pink-50 text-pink-600 border-pink-200/80';
  }
  if (memo.toLowerCase().includes('key') || memo.includes('키')) {
    return isDark
      ? 'bg-indigo-950/70 text-indigo-300 border-indigo-800/80'
      : 'bg-indigo-50 text-indigo-600 border-indigo-200/80';
  }
  return isDark
    ? 'bg-sky-950/60 text-sky-300 border-sky-800/60'
    : 'bg-sky-50/90 text-sky-700 border-sky-100';
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  const handleAdminUnlock = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setIsAdmin(true);
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } catch (err) {
        console.error(err);
      }
      setAdminModalOpen(false);
      setPasscodeInput('');
      setPasscodeError('');
      showToast('관리자 편집 모드가 켜졌습니다.');
    } else {
      setPasscodeError('비밀번호가 맞지 않습니다.');
    }
  };

  const handleAdminLock = () => {
    setIsAdmin(false);
    setIsEditingGuide(false);
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch (err) {
      console.error(err);
    }
    showToast('읽기 전용 모드로 잠겼습니다.');
  };

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      console.error('Failed to save theme:', e);
    }
  }, [isDark]);

  const [guideData, setGuideData] = useState(() => {
    try {
      const saved = localStorage.getItem(GUIDE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.rows)) {
          return {
            ...DEFAULT_GUIDE_DATA,
            ...parsed,
            rows: parsed.rows,
            notices: Array.isArray(parsed.notices) ? parsed.notices : DEFAULT_GUIDE_DATA.notices
          };
        }
      }
    } catch (e) {
      console.error('Failed to load guide board:', e);
    }
    return DEFAULT_GUIDE_DATA;
  });
  const [isEditingGuide, setIsEditingGuide] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify(guideData));
    } catch (e) {
      console.error('Failed to save guide board:', e);
    }
  }, [guideData]);

  const handleGuideRowChange = (rowId, field, value) => {
    setGuideData((prev) => ({
      ...prev,
      rows: prev.rows.map((row) => (row.id === rowId ? { ...row, [field]: value } : row))
    }));
  };

  const handleAddGuideRow = () => {
    setGuideData((prev) => ({
      ...prev,
      rows: [
        ...prev.rows,
        {
          id: `custom-row-${Date.now()}`,
          category: '새 항목',
          balloon: '100개',
          balloonColor: 'text-sky-500',
          completed: '',
          inProgress: '',
          tempClosed: '',
          locked: false
        }
      ]
    }));
  };

  const handleRemoveGuideRow = (rowId) => {
    setGuideData((prev) => ({
      ...prev,
      rows: prev.rows.filter((row) => row.id !== rowId)
    }));
  };

  const handleNoticeChange = (noticeId, value) => {
    setGuideData((prev) => ({
      ...prev,
      notices: prev.notices.map((item) =>
        item.id === noticeId ? { ...item, text: value } : item
      )
    }));
  };

  const handleAddNotice = () => {
    setGuideData((prev) => ({
      ...prev,
      notices: [
        ...prev.notices,
        {
          id: `notice-${Date.now()}`,
          text: ''
        }
      ]
    }));
  };

  const handleRemoveNotice = (noticeId) => {
    setGuideData((prev) => ({
      ...prev,
      notices: prev.notices.filter((item) => item.id !== noticeId)
    }));
  };

  const [songs, setSongs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load songs:', e);
    }
    return INITIAL_SONGS;
  });

  const [cloudSyncStatus, setCloudSyncStatus] = useState(
    IS_CLOUD_ENABLED ? 'syncing' : 'local'
  );
  const isInitialCloudLoadDone = useRef(!IS_CLOUD_ENABLED);
  const isSavingToCloud = useRef(false);

  const applyCloudPayload = (cloud) => {
    if (!cloud) return;
    if (Array.isArray(cloud.songs) && cloud.songs.length > 0) {
      setSongs((prev) => {
        const serializedPrev = JSON.stringify(prev);
        const serializedNext = JSON.stringify(cloud.songs);
        if (serializedPrev === serializedNext) return prev;
        try {
          localStorage.setItem(STORAGE_KEY, serializedNext);
        } catch (e) {
          console.error('Failed to cache cloud songs:', e);
        }
        return cloud.songs;
      });
    }
    if (cloud.guide_data && Array.isArray(cloud.guide_data.rows)) {
      const nextGuide = {
        ...DEFAULT_GUIDE_DATA,
        ...cloud.guide_data,
        rows: cloud.guide_data.rows,
        notices: Array.isArray(cloud.guide_data.notices)
          ? cloud.guide_data.notices
          : DEFAULT_GUIDE_DATA.notices
      };
      setGuideData((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(nextGuide)) return prev;
        try {
          localStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify(nextGuide));
        } catch (e) {
          console.error('Failed to cache cloud guide:', e);
        }
        return nextGuide;
      });
    }
  };

  useEffect(() => {
    if (!IS_CLOUD_ENABLED) return;
    let active = true;

    (async () => {
      try {
        setCloudSyncStatus('syncing');
        const cloud = await fetchCloudState();
        if (!active) return;

        if (cloud) {
          applyCloudPayload(cloud);
        } else {
          await saveCloudState(songs, guideData);
        }

        isInitialCloudLoadDone.current = true;
        setCloudSyncStatus('synced');
      } catch (err) {
        console.error('Cloud initial fetch failed:', err);
        if (active) {
          isInitialCloudLoadDone.current = true;
          setCloudSyncStatus('error');
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!IS_CLOUD_ENABLED) return;

    const pullLatest = async () => {
      if (!isInitialCloudLoadDone.current || isSavingToCloud.current) return;
      try {
        const cloud = await fetchCloudState();
        if (cloud && !isSavingToCloud.current) {
          applyCloudPayload(cloud);
          setCloudSyncStatus('synced');
        }
      } catch (err) {
        console.error('Cloud live poll failed:', err);
      }
    };

    const intervalId = setInterval(pullLatest, 5000);
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        pullLatest();
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  const syncToCloud = async (nextSongs, nextGuide) => {
    if (!IS_CLOUD_ENABLED || !isInitialCloudLoadDone.current) return;
    isSavingToCloud.current = true;
    try {
      setCloudSyncStatus('syncing');
      await saveCloudState(nextSongs, nextGuide);
      setCloudSyncStatus('synced');
    } catch (err) {
      console.error('Cloud save failed:', err);
      setCloudSyncStatus('error');
      showToast('클라우드 동기화 중 오류가 발생했습니다.');
    } finally {
      setTimeout(() => {
        isSavingToCloud.current = false;
      }, 400);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch (e) {
      console.error('Failed to save songs:', e);
    }
  }, [songs]);

  const [selectedSongId, setSelectedSongId] = useState(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#/songs/')) {
      return hash.replace('#/songs/', '');
    }
    return null;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtist, setSelectedArtist] = useState('전체보기');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [showAllArtists, setShowAllArtists] = useState(false);
  const [sortOrder, setSortOrder] = useState('alphabetical');

  const [transpose, setTranspose] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const [showChords, setShowChords] = useState(true);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(2);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSong, setEditingSong] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/songs/')) {
        setSelectedSongId(hash.replace('#/songs/', ''));
      } else {
        setSelectedSongId(null);
      }
    };

    if (!window.location.hash) {
      window.location.hash = '#/songs';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToSong = (id) => {
    setTranspose(0);
    setAutoScroll(false);
    if (id) {
      window.location.hash = `#/songs/${id}`;
      setSelectedSongId(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = '#/songs';
      setSelectedSongId(null);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  useEffect(() => {
    if (!autoScroll || !selectedSongId) return;

    const intervalMs = Math.max(20, 75 - scrollSpeed * 12);
    const timer = setInterval(() => {
      window.scrollBy({ top: 1, behavior: 'auto' });
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        setAutoScroll(false);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [autoScroll, scrollSpeed, selectedSongId]);

  const artistStats = useMemo(() => {
    const map = new Map();
    songs.forEach((song) => {
      const name = (song.artist || '기타').trim();
      map.set(name, (map.get(name) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ko'));
  }, [songs]);

  const MAX_VISIBLE_ARTISTS = 10;
  const visibleArtists = showAllArtists
    ? artistStats
    : artistStats.slice(0, MAX_VISIBLE_ARTISTS);
  const hiddenArtistCount = Math.max(0, artistStats.length - MAX_VISIBLE_ARTISTS);

  const filteredSongs = useMemo(() => {
    const filtered = songs.filter((song) => {
      if (onlyFavorites && !song.favorite) return false;
      if (selectedArtist !== '전체보기' && song.artist !== selectedArtist) {
        return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        (song.artist || '').toLowerCase().includes(q) ||
        (song.title || '').toLowerCase().includes(q) ||
        (song.memo || '').toLowerCase().includes(q) ||
        (song.content || '').toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortOrder === 'newest') {
        const timeA = typeof a.createdAt === 'number' ? a.createdAt : 0;
        const timeB = typeof b.createdAt === 'number' ? b.createdAt : 0;
        return timeB - timeA;
      }
      const artistDiff = (a.artist || '').localeCompare(b.artist || '', 'ko', {
        sensitivity: 'base'
      });
      if (artistDiff !== 0) return artistDiff;
      return (a.title || '').localeCompare(b.title || '', 'ko', {
        sensitivity: 'base'
      });
    });
  }, [songs, searchQuery, selectedArtist, onlyFavorites, sortOrder]);

  const currentSong = useMemo(
    () => songs.find((s) => s.id === selectedSongId) || null,
    [songs, selectedSongId]
  );

  const handleSaveSong = (formData) => {
    let nextSongs;
    if (editingSong) {
      nextSongs = songs.map((s) => (s.id === editingSong.id ? { ...s, ...formData } : s));
      setSongs(nextSongs);
      showToast('곡 정보가 수정되었습니다.');
    } else {
      const newSong = {
        ...formData,
        id: `koi-song-${Date.now()}`,
        favorite: false,
        createdAt: Date.now()
      };
      nextSongs = [newSong, ...songs];
      setSongs(nextSongs);
      showToast('새 곡이 코이의 노래책에 추가되었습니다.');
    }
    syncToCloud(nextSongs, guideData);
    setIsModalOpen(false);
    setEditingSong(null);
  };

  const confirmDeleteSong = (id) => {
    const nextSongs = songs.filter((song) => song.id !== id);
    setSongs(nextSongs);
    syncToCloud(nextSongs, guideData);
    setDeleteConfirmId(null);
    if (selectedSongId === id) {
      navigateToSong(null);
    }
    showToast('곡이 삭제되었습니다.');
  };

  const handleExportJson = () => {
    try {
      const payload = {
        appName: '코이의 노래책',
        exportedAt: new Date().toISOString(),
        guideData,
        songs
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `koi-songbook-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('노래책 백업 파일이 내려받아졌습니다.');
    } catch (e) {
      console.error('Export failed:', e);
      showToast('백업 파일 생성 중 오류가 발생했습니다.');
    }
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(String(event.target?.result || ''));
        const importedSongs = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.songs)
          ? parsed.songs
          : null;

        if (!importedSongs) {
          showToast('올바른 노래책 백업 파일 형식이 아닙니다.');
          return;
        }

        setSongs(importedSongs);
        let nextGuide = guideData;
        if (parsed && !Array.isArray(parsed) && parsed.guideData) {
          nextGuide = {
            ...DEFAULT_GUIDE_DATA,
            ...parsed.guideData,
            rows: Array.isArray(parsed.guideData.rows)
              ? parsed.guideData.rows
              : DEFAULT_GUIDE_DATA.rows,
            notices: Array.isArray(parsed.guideData.notices)
              ? parsed.guideData.notices
              : DEFAULT_GUIDE_DATA.notices
          };
          setGuideData(nextGuide);
        }
        syncToCloud(importedSongs, nextGuide);
        showToast('백업 자료를 불러왔습니다.');
      } catch (err) {
        console.error('Import failed:', err);
        showToast('파일을 읽는 중 오류가 발생했습니다.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetToInitial = () => {
    setSongs(INITIAL_SONGS);
    setGuideData(DEFAULT_GUIDE_DATA);
    syncToCloud(INITIAL_SONGS, DEFAULT_GUIDE_DATA);
    setSelectedArtist('전체보기');
    setSearchQuery('');
    setOnlyFavorites(false);
    setResetConfirmOpen(false);
    showToast('초기 곡 목록과 안내판으로 되돌렸습니다.');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDark
          ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100'
          : 'bg-gradient-to-b from-sky-100/85 via-sky-50/70 to-white text-slate-800'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        onChange={handleImportJson}
        className="hidden"
      />

      <header
        className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors duration-200 ${
          isDark
            ? 'bg-slate-900/85 border-slate-800'
            : 'bg-white/85 border-sky-100/90'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateToSong(null)}
            className="flex items-center gap-2.5 text-left group min-w-0"
          >
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform shrink-0 ${
                isDark
                  ? 'bg-gradient-to-br from-slate-800 via-slate-900 to-sky-950/70 border-slate-700'
                  : 'bg-gradient-to-br from-sky-50 via-white to-pink-50/70 border-sky-100'
              }`}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="bubbleGrad1" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#f0f9ff" stopOpacity="0.45" />
                    <stop offset="82%" stopColor="#bae6fd" stopOpacity="0.65" />
                    <stop offset="94%" stopColor="#fbcfe8" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.85" />
                  </radialGradient>
                  <radialGradient id="bubbleGrad2" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="58%" stopColor="#f8fafc" stopOpacity="0.45" />
                    <stop offset="84%" stopColor="#fbcfe8" stopOpacity="0.65" />
                    <stop offset="95%" stopColor="#bae6fd" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.85" />
                  </radialGradient>
                  <radialGradient id="bubbleGrad3" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="60%" stopColor="#f0f9ff" stopOpacity="0.5" />
                    <stop offset="88%" stopColor="#bae6fd" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.9" />
                  </radialGradient>
                </defs>

                <circle
                  cx="23"
                  cy="26"
                  r="15.5"
                  fill="url(#bubbleGrad1)"
                  stroke="#bae6fd"
                  strokeWidth="1.2"
                />
                <path
                  d="M14.5 18.5C17 15.2 21.5 14 25.5 15"
                  stroke="#f9a8d4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <ellipse
                  cx="18.5"
                  cy="19.5"
                  rx="4.2"
                  ry="2.2"
                  transform="rotate(-32 18.5 19.5)"
                  fill="#ffffff"
                  opacity="0.9"
                />
                <path
                  d="M14 34.5C18.5 38.5 26.5 38.8 31.5 34.5"
                  stroke="#7dd3fc"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.8"
                />

                <circle
                  cx="43.5"
                  cy="13.5"
                  r="6.2"
                  fill="url(#bubbleGrad3)"
                  stroke="#bae6fd"
                  strokeWidth="1"
                />
                <ellipse
                  cx="41.5"
                  cy="11.3"
                  rx="1.8"
                  ry="1"
                  transform="rotate(-30 41.5 11.3)"
                  fill="#ffffff"
                  opacity="0.9"
                />

                <circle
                  cx="43"
                  cy="44"
                  r="11.5"
                  fill="url(#bubbleGrad2)"
                  stroke="#bae6fd"
                  strokeWidth="1.1"
                />
                <path
                  d="M36.5 38.5C38.5 36 42 35 45 35.8"
                  stroke="#f9a8d4"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <ellipse
                  cx="39.5"
                  cy="39.2"
                  rx="3.1"
                  ry="1.6"
                  transform="rotate(-32 39.5 39.2)"
                  fill="#ffffff"
                  opacity="0.9"
                />
                <path
                  d="M36.5 50.5C40 53.3 45.8 53.3 49.5 50.3"
                  stroke="#7dd3fc"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h1
                className={`text-base sm:text-lg font-extrabold tracking-tight truncate ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                코이의 노래책
              </h1>
              <p
                className={`text-[11px] font-medium truncate flex items-center gap-1.5 ${
                  isDark ? 'text-sky-400' : 'text-sky-600'
                }`}
              >
                <span>총 {songs.length}곡 · 노래 목록</span>
                {IS_CLOUD_ENABLED && (
                  <span
                    className={`inline-flex items-center px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      cloudSyncStatus === 'synced'
                        ? isDark
                          ? 'bg-emerald-950 text-emerald-300'
                          : 'bg-emerald-100 text-emerald-700'
                        : cloudSyncStatus === 'error'
                        ? 'bg-rose-100 text-rose-600'
                        : 'bg-sky-100 text-sky-700'
                    }`}
                  >
                    {cloudSyncStatus === 'synced'
                      ? '실시간 동기화됨'
                      : cloudSyncStatus === 'error'
                      ? '동기화 오류'
                      : '동기화 중...'}
                  </span>
                )}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              title={isDark ? '밝은 화면으로 전환' : '어두운 화면으로 전환'}
              aria-label={isDark ? '밝은 화면으로 전환' : '어두운 화면으로 전환'}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-white border-sky-100 text-slate-600 hover:bg-sky-50 hover:text-sky-600'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition-colors ${
                    isDark
                      ? 'text-slate-200 bg-slate-800 border-slate-700 hover:bg-slate-700'
                      : 'text-slate-600 bg-white border-sky-100 hover:bg-sky-50'
                  }`}
                >
                  <Download className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                  <span>백업 저장</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition-colors ${
                    isDark
                      ? 'text-slate-200 bg-slate-800 border-slate-700 hover:bg-slate-700'
                      : 'text-slate-600 bg-white border-sky-100 hover:bg-sky-50'
                  }`}
                >
                  <Upload className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                  <span>불러오기</span>
                </button>

                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(true)}
                  className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border rounded-xl transition-colors ${
                    isDark
                      ? 'text-slate-300 bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white'
                      : 'text-slate-500 bg-white border-sky-100 hover:bg-sky-50 hover:text-slate-700'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingSong(null);
                    setIsModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 rounded-xl shadow-xs shadow-sky-500/20 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>새 곡 추가</span>
                </button>

                <button
                  type="button"
                  onClick={handleAdminLock}
                  title="편집 잠그기"
                  className={`inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold border rounded-xl transition-colors ${
                    isDark
                      ? 'bg-emerald-950/70 border-emerald-800 text-emerald-300 hover:bg-emerald-900/70'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">편집중</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPasscodeInput('');
                  setPasscodeError('');
                  setAdminModalOpen(true);
                }}
                title="관리자 잠금 해제"
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition-colors ${
                  isDark
                    ? 'text-slate-300 bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-sky-300'
                    : 'text-slate-500 bg-white border-sky-100 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>관리자</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {!currentSong ? (
          <div className="space-y-5">
            <section
              className={`backdrop-blur-xs border rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 transition-colors ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800'
                  : 'bg-white/95 border-sky-100/90'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                  {isEditingGuide ? (
                    <>
                      <input
                        type="text"
                        value={guideData.sectionLabel}
                        onChange={(e) =>
                          setGuideData((prev) => ({ ...prev, sectionLabel: e.target.value }))
                        }
                        placeholder="분류 이름"
                        className={`px-2.5 py-1 border rounded-lg text-xs font-extrabold tracking-wider focus:outline-none focus:border-sky-400 ${
                          isDark
                            ? 'bg-slate-800 border-slate-700 text-sky-400'
                            : 'bg-sky-50/70 border-sky-200 text-sky-700'
                        }`}
                      />
                      <input
                        type="text"
                        value={guideData.sectionTitle}
                        onChange={(e) =>
                          setGuideData((prev) => ({ ...prev, sectionTitle: e.target.value }))
                        }
                        placeholder="현황판 제목"
                        className={`flex-1 min-w-[160px] px-2.5 py-1 border rounded-lg text-xs font-bold focus:outline-none focus:border-sky-400 ${
                          isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-200'
                            : 'bg-sky-50/70 border-sky-200 text-slate-700'
                        }`}
                      />
                    </>
                  ) : (
                    <>
                      <span
                        className={`text-xs font-extrabold tracking-wider ${
                          isDark ? 'text-sky-400' : 'text-sky-600'
                        }`}
                      >
                        {guideData.sectionLabel}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {guideData.sectionTitle}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isAdmin && isEditingGuide && (
                    <button
                      type="button"
                      onClick={handleAddGuideRow}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        isDark
                          ? 'text-sky-300 bg-sky-950/80 border-sky-800 hover:bg-sky-900'
                          : 'text-sky-700 bg-sky-50 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>줄 추가</span>
                    </button>
                  )}

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isEditingGuide) {
                          setIsEditingGuide(false);
                          syncToCloud(songs, guideData);
                          showToast('숙제 현황과 안내 문구가 저장되었습니다.');
                        } else {
                          setIsEditingGuide(true);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        isEditingGuide
                          ? 'bg-sky-500 text-white border-sky-500 shadow-xs'
                          : isDark
                          ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-sky-300'
                          : 'bg-white text-slate-600 border-sky-100 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      {isEditingGuide ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>수정 완료</span>
                        </>
                      ) : (
                        <>
                          <Edit3 className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                          <span>현황 수정</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div
                className={`overflow-x-auto rounded-xl border ${
                  isDark ? 'border-slate-800' : 'border-sky-100'
                }`}
              >
                <table className="w-full min-w-[580px] border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr
                      className={`border-b ${
                        isDark
                          ? 'bg-slate-800/90 text-slate-200 border-slate-700'
                          : 'bg-sky-50/80 text-slate-700 border-sky-100'
                      }`}
                    >
                      <th
                        className={`py-2.5 px-3 text-left font-extrabold border-r w-[20%] ${
                          isDark ? 'border-slate-700' : 'border-sky-100'
                        }`}
                      >
                        {isEditingGuide ? (
                          <input
                            type="text"
                            value={guideData.categoryHeader}
                            onChange={(e) =>
                              setGuideData((prev) => ({ ...prev, categoryHeader: e.target.value }))
                            }
                            className={`w-full px-2 py-1 border rounded-lg text-xs font-extrabold focus:outline-none ${
                              isDark
                                ? 'bg-slate-900 border-sky-700 text-slate-100'
                                : 'bg-white border-sky-300 text-slate-800'
                            }`}
                          />
                        ) : (
                          <span>{guideData.categoryHeader}</span>
                        )}
                      </th>
                      <th
                        className={`py-2.5 px-3 text-left font-extrabold border-r w-[15%] ${
                          isDark ? 'border-slate-700' : 'border-sky-100'
                        }`}
                      >
                        {isEditingGuide ? (
                          <input
                            type="text"
                            value={guideData.balloonHeader}
                            onChange={(e) =>
                              setGuideData((prev) => ({ ...prev, balloonHeader: e.target.value }))
                            }
                            className={`w-full px-2 py-1 border rounded-lg text-xs font-extrabold focus:outline-none ${
                              isDark
                                ? 'bg-slate-900 border-sky-700 text-slate-100'
                                : 'bg-white border-sky-300 text-slate-800'
                            }`}
                          />
                        ) : (
                          <span>{guideData.balloonHeader}</span>
                        )}
                      </th>
                      <th
                        className={`py-2.5 px-3 text-left font-extrabold border-r w-[20%] ${
                          isDark ? 'border-slate-700' : 'border-sky-100'
                        }`}
                      >
                        {isEditingGuide ? (
                          <input
                            type="text"
                            value={guideData.completedHeader}
                            onChange={(e) =>
                              setGuideData((prev) => ({ ...prev, completedHeader: e.target.value }))
                            }
                            className={`w-full px-2 py-1 border rounded-lg text-xs font-extrabold focus:outline-none ${
                              isDark
                                ? 'bg-slate-900 border-sky-700 text-slate-100'
                                : 'bg-white border-sky-300 text-slate-800'
                            }`}
                          />
                        ) : (
                          <span>{guideData.completedHeader}</span>
                        )}
                      </th>
                      <th
                        className={`py-2.5 px-3 text-left font-extrabold border-r w-[22%] ${
                          isDark ? 'border-slate-700' : 'border-sky-100'
                        }`}
                      >
                        {isEditingGuide ? (
                          <input
                            type="text"
                            value={guideData.inProgressHeader}
                            onChange={(e) =>
                              setGuideData((prev) => ({ ...prev, inProgressHeader: e.target.value }))
                            }
                            className={`w-full px-2 py-1 border rounded-lg text-xs font-extrabold focus:outline-none ${
                              isDark
                                ? 'bg-slate-900 border-sky-700 text-slate-100'
                                : 'bg-white border-sky-300 text-slate-800'
                            }`}
                          />
                        ) : (
                          <span>{guideData.inProgressHeader}</span>
                        )}
                      </th>
                      <th className="py-2.5 px-3 text-left font-extrabold w-[23%]">
                        <div className="flex items-center justify-between gap-1">
                          {isEditingGuide ? (
                            <input
                              type="text"
                              value={guideData.tempClosedHeader}
                              onChange={(e) =>
                                setGuideData((prev) => ({
                                  ...prev,
                                  tempClosedHeader: e.target.value
                                }))
                              }
                              className={`w-full px-2 py-1 border rounded-lg text-xs font-extrabold focus:outline-none ${
                                isDark
                                  ? 'bg-slate-900 border-sky-700 text-slate-100'
                                  : 'bg-white border-sky-300 text-slate-800'
                              }`}
                            />
                          ) : (
                            <span>{guideData.tempClosedHeader}</span>
                          )}
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody
                    className={`divide-y ${
                      isDark ? 'divide-slate-800 bg-slate-900/70' : 'divide-sky-100/80 bg-white'
                    }`}
                  >
                    {guideData.rows.map((row) => (
                      <tr
                        key={row.id}
                        className={`transition-colors ${
                          isDark ? 'hover:bg-slate-800/50' : 'hover:bg-sky-50/30'
                        }`}
                      >
                        <td
                          className={`py-2 px-3 font-extrabold border-r ${
                            isDark
                              ? 'text-slate-100 border-slate-800'
                              : 'text-slate-800 border-sky-100/80'
                          }`}
                        >
                          {isEditingGuide ? (
                            <input
                              type="text"
                              value={row.category}
                              onChange={(e) =>
                                handleGuideRowChange(row.id, 'category', e.target.value)
                              }
                              placeholder="구분 이름"
                              className={`w-full px-2 py-1 border rounded-lg text-xs font-bold focus:outline-none focus:border-sky-400 ${
                                isDark
                                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                                  : 'bg-sky-50/50 border-sky-200 text-slate-800'
                              }`}
                            />
                          ) : (
                            <span>{row.category}</span>
                          )}
                        </td>

                        <td
                          className={`py-2 px-3 font-extrabold border-r ${
                            isDark ? 'border-slate-800' : 'border-sky-100/80'
                          } ${
                            isDark && row.balloonColor === 'text-slate-700'
                              ? 'text-slate-200'
                              : row.balloonColor
                          }`}
                        >
                          {isEditingGuide ? (
                            <input
                              type="text"
                              value={row.balloon}
                              onChange={(e) =>
                                handleGuideRowChange(row.id, 'balloon', e.target.value)
                              }
                              placeholder="예: 100개"
                              className={`w-full px-2 py-1 border rounded-lg text-xs font-bold focus:outline-none focus:border-sky-400 ${
                                isDark
                                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                                  : 'bg-sky-50/50 border-sky-200 text-slate-800'
                              }`}
                            />
                          ) : (
                            <span>{row.balloon}</span>
                          )}
                        </td>

                        <td
                          className={`py-2 px-3 border-r ${
                            isDark
                              ? 'border-slate-800 text-slate-300'
                              : 'border-sky-100/80 text-slate-700'
                          }`}
                        >
                          {isEditingGuide ? (
                            <input
                              type="text"
                              value={row.completed}
                              onChange={(e) =>
                                handleGuideRowChange(row.id, 'completed', e.target.value)
                              }
                              placeholder="완료 곡 입력"
                              className={`w-full px-2 py-1 border rounded-lg text-xs focus:outline-none focus:border-sky-400 ${
                                isDark
                                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                                  : 'bg-sky-50/50 border-sky-200 text-slate-800'
                              }`}
                            />
                          ) : (
                            <span className="font-medium">{row.completed}</span>
                          )}
                        </td>

                        <td
                          className={`py-2 px-3 border-r ${
                            isDark
                              ? 'border-slate-800 text-slate-300'
                              : 'border-sky-100/80 text-slate-700'
                          }`}
                        >
                          {isEditingGuide ? (
                            <input
                              type="text"
                              value={row.inProgress}
                              onChange={(e) =>
                                handleGuideRowChange(row.id, 'inProgress', e.target.value)
                              }
                              placeholder={row.locked ? '비워두면 가림 처리' : '진행 곡 입력'}
                              className={`w-full px-2 py-1 border rounded-lg text-xs focus:outline-none focus:border-sky-400 ${
                                isDark
                                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                                  : 'bg-sky-50/50 border-sky-200 text-slate-800'
                              }`}
                            />
                          ) : row.inProgress ? (
                            <span
                              className={`font-semibold ${
                                isDark ? 'text-slate-100' : 'text-slate-800'
                              }`}
                            >
                              {row.inProgress}
                            </span>
                          ) : row.locked ? (
                            <span
                              className={`inline-block w-24 h-4 rounded align-middle ${
                                isDark ? 'bg-slate-800' : 'bg-slate-200/80'
                              }`}
                            />
                          ) : null}
                        </td>

                        <td className={`py-2 px-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <div className="flex items-center gap-1.5">
                            {isEditingGuide ? (
                              <>
                                <input
                                  type="text"
                                  value={row.tempClosed}
                                  onChange={(e) =>
                                    handleGuideRowChange(row.id, 'tempClosed', e.target.value)
                                  }
                                  placeholder={row.locked ? '비워두면 가림 처리' : '예: 70%'}
                                  className={`w-full px-2 py-1 border rounded-lg text-xs focus:outline-none focus:border-sky-400 ${
                                    isDark
                                      ? 'bg-slate-800 border-slate-700 text-slate-100'
                                      : 'bg-sky-50/50 border-sky-200 text-slate-800'
                                  }`}
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveGuideRow(row.id)}
                                  title="줄 삭제"
                                  className={`p-1 text-slate-400 hover:text-rose-500 rounded-lg shrink-0 transition-colors ${
                                    isDark ? 'hover:bg-rose-950/60' : 'hover:bg-rose-50'
                                  }`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : row.tempClosed ? (
                              <span
                                className={`font-bold ${
                                  isDark ? 'text-sky-400' : 'text-sky-700'
                                }`}
                              >
                                {row.tempClosed}
                              </span>
                            ) : row.locked ? (
                              <span
                                className={`inline-block w-20 h-4 rounded align-middle ${
                                  isDark ? 'bg-slate-800' : 'bg-slate-200/80'
                                }`}
                              />
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {isEditingGuide ? (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      안내 문구 편집
                    </span>
                    <button
                      type="button"
                      onClick={handleAddNotice}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                        isDark
                          ? 'text-sky-300 bg-sky-950/80 border-sky-800 hover:bg-sky-900'
                          : 'text-sky-700 bg-sky-50 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      <span>문구 추가</span>
                    </button>
                  </div>

                  {guideData.notices.map((notice, idx) => (
                    <div key={notice.id} className="flex items-center gap-2">
                      <span className="text-xs font-bold text-sky-500 w-4 shrink-0">
                        {idx + 1}.
                      </span>
                      <input
                        type="text"
                        value={notice.text}
                        onChange={(e) => handleNoticeChange(notice.id, e.target.value)}
                        placeholder="안내 문구를 입력하세요"
                        className={`flex-1 px-3 py-1.5 border rounded-xl text-xs sm:text-[13px] focus:outline-none focus:border-sky-400 ${
                          isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-100'
                            : 'bg-sky-50/50 border-sky-200 text-slate-700'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveNotice(notice.id)}
                        title="문구 삭제"
                        className={`p-1.5 text-slate-400 hover:text-rose-500 rounded-lg shrink-0 transition-colors ${
                          isDark ? 'hover:bg-rose-950/60' : 'hover:bg-rose-50'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <ul
                  className={`space-y-1.5 pt-1 text-xs sm:text-[13px] leading-relaxed list-disc pl-5 ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {guideData.notices.map(
                    (notice) =>
                      notice.text && (
                        <li key={notice.id} className="whitespace-pre-line">
                          {notice.text}
                        </li>
                      )
                  )}
                </ul>
              )}
            </section>

            <section
              className={`backdrop-blur-xs border rounded-2xl p-4 sm:p-5 shadow-xs transition-colors ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800'
                  : 'bg-white/90 border-sky-100/90'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-extrabold tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    가수별 보기
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isDark ? 'text-sky-400' : 'text-sky-600'
                    }`}
                  >
                    가수 {artistStats.length}명
                  </span>
                </div>

                {artistStats.length > MAX_VISIBLE_ARTISTS && (
                  <button
                    onClick={() => setShowAllArtists((prev) => !prev)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border border-dashed transition-colors ${
                      isDark
                        ? 'text-slate-300 bg-slate-800/80 border-slate-700 hover:border-sky-500 hover:text-sky-300'
                        : 'text-slate-500 bg-white border-sky-200 hover:border-sky-400 hover:text-sky-600'
                    }`}
                  >
                    <span>{showAllArtists ? '접기' : '전체보기'}</span>
                    {showAllArtists ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setSelectedArtist('전체보기')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    selectedArtist === '전체보기'
                      ? isDark
                        ? 'bg-sky-500 text-white shadow-xs'
                        : 'bg-slate-800 text-white shadow-xs'
                      : isDark
                      ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-sky-500 hover:bg-slate-700'
                      : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300 hover:bg-sky-50/60'
                  }`}
                >
                  전체보기
                </button>

                {visibleArtists.map(({ name, count }) => {
                  const isActive = selectedArtist === name;
                  return (
                    <button
                      key={name}
                      onClick={() =>
                        setSelectedArtist((prev) => (prev === name ? '전체보기' : name))
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-sky-500 text-white shadow-xs'
                          : isDark
                          ? 'bg-slate-800 text-slate-200 border border-slate-700 hover:border-sky-500 hover:bg-slate-700'
                          : 'bg-white text-slate-700 border border-sky-100 hover:border-sky-300 hover:bg-sky-50/70'
                      }`}
                    >
                      <span>{name}</span>
                      <span
                        className={`text-[11px] font-bold ${
                          isActive
                            ? 'text-sky-100'
                            : isDark
                            ? 'text-sky-400'
                            : 'text-sky-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}

                {!showAllArtists && hiddenArtistCount > 0 && (
                  <button
                    onClick={() => setShowAllArtists(true)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border border-dashed transition-colors ${
                      isDark
                        ? 'text-slate-300 bg-slate-800/70 border-slate-700 hover:border-sky-500 hover:text-sky-300'
                        : 'text-slate-500 bg-sky-50/60 border-sky-200 hover:border-sky-400 hover:text-sky-700'
                    }`}
                  >
                    외 {hiddenArtistCount}명
                  </button>
                )}
              </div>
            </section>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="가수, 곡 제목, 메모(고음곡, 미숙곡, 잠시 닫음 등) 검색..."
                  className={`w-full pl-10 pr-9 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 transition-all shadow-2xs ${
                    isDark
                      ? 'bg-slate-900/95 border-slate-800 text-slate-100 placeholder:text-slate-500'
                      : 'bg-white/95 border-sky-100 text-slate-800 placeholder:text-slate-400'
                  }`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <section className="space-y-2">
              <div className="flex items-center justify-between gap-2 pt-1 pb-0.5">
                <div
                  className={`flex items-center gap-1.5 text-xs font-bold ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  <ArrowUpDown className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                  <span>정렬 기준</span>
                </div>

                <div
                  className={`inline-flex items-center p-1 border rounded-xl shadow-2xs ${
                    isDark
                      ? 'bg-slate-900/90 border-slate-800'
                      : 'bg-white/90 border-sky-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSortOrder('alphabetical')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      sortOrder === 'alphabetical'
                        ? 'bg-sky-500 text-white shadow-2xs'
                        : isDark
                        ? 'text-slate-400 hover:text-sky-300 hover:bg-slate-800'
                        : 'text-slate-600 hover:text-sky-600 hover:bg-sky-50/60'
                    }`}
                  >
                    가나다순
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortOrder('newest')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      sortOrder === 'newest'
                        ? 'bg-sky-500 text-white shadow-2xs'
                        : isDark
                        ? 'text-slate-400 hover:text-sky-300 hover:bg-slate-800'
                        : 'text-slate-600 hover:text-sky-600 hover:bg-sky-50/60'
                    }`}
                  >
                    최신 추가순
                  </button>
                </div>
              </div>

              <div
                className={`hidden md:grid md:grid-cols-12 items-center px-5 py-2.5 text-[11px] font-extrabold tracking-wider ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                <div className="col-span-1">번호</div>
                <div className="col-span-3">가수</div>
                <div className="col-span-4">곡 제목</div>
                <div className="col-span-4">메모</div>
              </div>

              {filteredSongs.length > 0 ? (
                <div className="space-y-2">
                  {filteredSongs.map((song, index) => {
                    const formattedNo = String(index + 1).padStart(
                      filteredSongs.length >= 100 ? 3 : 2,
                      '0'
                    );
                    return (
                      <div
                        key={song.id}
                        onClick={() => navigateToSong(song.id)}
                        className={`group border rounded-2xl px-4 py-3.5 md:px-5 md:py-3.5 shadow-2xs transition-all cursor-pointer ${
                          isDark
                            ? 'bg-slate-900/90 hover:bg-slate-800/90 border-slate-800 hover:border-sky-600/70 hover:shadow-md hover:shadow-slate-950/60'
                            : 'bg-white/95 hover:bg-white border-sky-100/90 hover:border-sky-300 hover:shadow-md hover:shadow-sky-100/60'
                        }`}
                      >
                        <div className="hidden md:grid md:grid-cols-12 items-center gap-3">
                          <div
                            className={`col-span-1 text-xs font-bold tabular-nums ${
                              isDark ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          >
                            {formattedNo}
                          </div>

                          <div className="col-span-3 pr-2">
                            <span
                              className={`text-sm font-bold transition-colors line-clamp-1 ${
                                isDark
                                  ? 'text-slate-300 group-hover:text-sky-300'
                                  : 'text-slate-700 group-hover:text-sky-700'
                              }`}
                            >
                              {song.artist}
                            </span>
                          </div>

                          <div className="col-span-4 flex items-center gap-3 pr-2 min-w-0">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                isDark
                                  ? 'bg-sky-950/90 text-sky-400 group-hover:bg-sky-500 group-hover:text-white'
                                  : 'bg-sky-100/80 text-sky-500 group-hover:bg-sky-500 group-hover:text-white'
                              }`}
                            >
                              <Music className="w-4 h-4" />
                            </div>
                            <span
                              className={`text-sm font-extrabold transition-colors truncate ${
                                isDark
                                  ? 'text-slate-100 group-hover:text-sky-400'
                                  : 'text-slate-900 group-hover:text-sky-600'
                              }`}
                            >
                              {song.title}
                            </span>
                          </div>

                          <div className="col-span-4 flex items-center justify-between gap-2 min-w-0">
                            {song.memo ? (
                              <span
                                className={`inline-block px-2.5 py-1 rounded-lg border text-xs font-semibold truncate ${getMemoBadgeStyle(
                                  song.memo,
                                  isDark
                                )}`}
                              >
                                {song.memo}
                              </span>
                            ) : (
                              <span className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>
                                -
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex md:hidden items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`text-xs font-bold w-6 shrink-0 tabular-nums ${
                                isDark ? 'text-slate-500' : 'text-slate-400'
                              }`}
                            >
                              {formattedNo}
                            </span>
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                isDark
                                  ? 'bg-sky-950/90 text-sky-400'
                                  : 'bg-sky-100/80 text-sky-500'
                              }`}
                            >
                              <Music className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-xs font-bold truncate ${
                                    isDark ? 'text-sky-400' : 'text-sky-600'
                                  }`}
                                >
                                  {song.artist}
                                </span>
                              </div>
                              <p
                                className={`text-sm font-extrabold truncate ${
                                  isDark ? 'text-slate-100' : 'text-slate-900'
                                }`}
                              >
                                {song.title}
                              </p>
                              {song.memo && (
                                <span
                                  className={`inline-block mt-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold truncate max-w-full ${getMemoBadgeStyle(
                                    song.memo,
                                    isDark
                                  )}`}
                                >
                                  {song.memo}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={`border border-dashed rounded-2xl p-12 text-center ${
                    isDark
                      ? 'bg-slate-900/80 border-slate-700'
                      : 'bg-white/90 border-sky-200'
                  }`}
                >
                  <Cloud
                    className={`w-10 h-10 mx-auto mb-3 ${
                      isDark ? 'text-slate-600' : 'text-sky-300'
                    }`}
                  />
                  <p className={`font-bold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                    조건에 맞는 곡이 없습니다.
                  </p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    검색어나 가수 선택을 초기화하거나 기본 곡 목록을 불러와 보세요.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    {(searchQuery || selectedArtist !== '전체보기' || onlyFavorites) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedArtist('전체보기');
                          setOnlyFavorites(false);
                        }}
                        className="px-3.5 py-2 text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 rounded-xl"
                      >
                        검색·선택 초기화
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleResetToInitial}
                      className={`px-3.5 py-2 text-xs font-bold rounded-xl border ${
                        isDark
                          ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                          : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      기본 곡 목록 불러오기
                    </button>
                  </div>
                </div>
              )}
            </section>

            {isAdmin && (
              <div className="flex sm:hidden items-center justify-center gap-2.5 pt-2">
                <button
                  onClick={handleExportJson}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold border rounded-xl ${
                    isDark
                      ? 'text-slate-300 bg-slate-900 border-slate-800'
                      : 'text-slate-600 bg-white/90 border-sky-100'
                  }`}
                >
                  <Download className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                  <span>백업 저장</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold border rounded-xl ${
                    isDark
                      ? 'text-slate-300 bg-slate-900 border-slate-800'
                      : 'text-slate-600 bg-white/90 border-sky-100'
                  }`}
                >
                  <Upload className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                  <span>불러오기</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-5 pb-24">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigateToSong(null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border rounded-xl transition-colors ${
                  isDark
                    ? 'text-slate-300 hover:text-sky-300 bg-slate-900 border-slate-800'
                    : 'text-slate-600 hover:text-sky-700 bg-white/90 border-sky-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>노래책 목록으로</span>
              </button>

              {isAdmin && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSong(currentSong);
                      setIsModalOpen(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition-colors ${
                      isDark
                        ? 'text-slate-200 bg-slate-900 border-slate-800 hover:bg-slate-800'
                        : 'text-slate-700 bg-white/90 border-sky-100 hover:bg-sky-50'
                    }`}
                  >
                    <Edit3 className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-sky-600'}`} />
                    <span>수정</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(currentSong.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition-colors ${
                      isDark
                        ? 'text-rose-400 bg-slate-900 border-rose-900/60 hover:bg-rose-950/60'
                        : 'text-rose-600 bg-white/90 border-rose-100 hover:bg-rose-50'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>삭제</span>
                  </button>
                </div>
              )}
            </div>

            <div
              className={`border rounded-2xl p-5 sm:p-7 shadow-xs transition-colors ${
                isDark
                  ? 'bg-slate-900/95 border-slate-800'
                  : 'bg-white/95 border-sky-100'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-extrabold rounded-md ${
                        isDark
                          ? 'bg-sky-950 text-sky-300'
                          : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {currentSong.artist}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-xs font-bold rounded-md ${
                        isDark
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      음높이: {currentSong.originalKey || '다장조'}
                      {transpose !== 0 &&
                        ` → ${transposeSingleChord(currentSong.originalKey || 'C', transpose)} (${
                          transpose > 0 ? `+${transpose}` : transpose
                        })`}
                    </span>
                  </div>

                  <h2
                    className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {currentSong.title}
                  </h2>

                  {currentSong.memo && (
                    <div className="pt-1">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-bold ${getMemoBadgeStyle(
                          currentSong.memo,
                          isDark
                        )}`}
                      >
                        <span>메모:</span>
                        <span>{currentSong.memo}</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`mt-6 pt-5 border-t grid grid-cols-1 sm:grid-cols-3 gap-3 ${
                  isDark ? 'border-slate-800' : 'border-sky-100/80'
                }`}
              >
                <div
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border ${
                    isDark
                      ? 'bg-slate-800/70 border-slate-700'
                      : 'bg-sky-50/60 border-sky-100'
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    음높이 조절
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setTranspose((t) => t - 1)}
                      className={`w-7 h-7 rounded-lg border text-xs font-bold ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-sky-100 hover:bg-sky-50'
                      }`}
                    >
                      -1
                    </button>
                    <button
                      onClick={() => setTranspose(0)}
                      title="원래 음높이로 되돌리기"
                      className={`px-2 h-7 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-sky-100 text-slate-700 hover:bg-sky-50'
                      }`}
                    >
                      <span>{transpose > 0 ? `+${transpose}` : transpose}</span>
                      {transpose !== 0 && <RotateCcw className="w-3 h-3 text-sky-500" />}
                    </button>
                    <button
                      onClick={() => setTranspose((t) => t + 1)}
                      className={`w-7 h-7 rounded-lg border text-xs font-bold ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-sky-100 hover:bg-sky-50'
                      }`}
                    >
                      +1
                    </button>
                  </div>
                </div>

                <div
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border ${
                    isDark
                      ? 'bg-slate-800/70 border-slate-700'
                      : 'bg-sky-50/60 border-sky-100'
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    글자·화음 표시
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setFontSize((s) => Math.max(13, s - 1))}
                      className={`px-2 h-7 rounded-lg border text-xs font-bold ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-sky-100 hover:bg-sky-50'
                      }`}
                    >
                      가-
                    </button>
                    <button
                      onClick={() => setFontSize((s) => Math.min(26, s + 1))}
                      className={`px-2 h-7 rounded-lg border text-xs font-bold ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-sky-100 hover:bg-sky-50'
                      }`}
                    >
                      가+
                    </button>
                    <button
                      onClick={() => setShowChords((v) => !v)}
                      className={`px-2.5 h-7 rounded-lg border text-xs font-bold transition-colors ${
                        showChords
                          ? 'bg-sky-500 text-white border-sky-500'
                          : isDark
                          ? 'bg-slate-900 text-slate-300 border-slate-700'
                          : 'bg-white text-slate-600 border-sky-100'
                      }`}
                    >
                      화음 {showChords ? '켜짐' : '꺼짐'}
                    </button>
                  </div>
                </div>

                <div
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border ${
                    isDark
                      ? 'bg-slate-800/70 border-slate-700'
                      : 'bg-sky-50/60 border-sky-100'
                  }`}
                >
                  <button
                    onClick={() => setAutoScroll((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-bold transition-colors ${
                      autoScroll
                        ? 'bg-emerald-500 text-white'
                        : isDark
                        ? 'bg-slate-900 text-slate-200 border border-slate-700 hover:bg-slate-700'
                        : 'bg-white text-slate-700 border border-sky-100 hover:bg-sky-50'
                    }`}
                  >
                    {autoScroll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>자동 내림</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-slate-400" />
                    {[1, 2, 3, 4, 5].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setScrollSpeed(spd)}
                        className={`w-5 h-6 rounded text-[11px] font-bold ${
                          scrollSpeed === spd
                            ? isDark
                              ? 'bg-sky-500 text-white'
                              : 'bg-slate-800 text-white'
                            : isDark
                            ? 'bg-slate-900 text-slate-400 border border-slate-700'
                            : 'bg-white text-slate-500 border border-sky-100'
                        }`}
                      >
                        {spd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`border rounded-2xl p-6 sm:p-9 shadow-xs transition-colors ${
                isDark
                  ? 'bg-slate-900/95 border-slate-800'
                  : 'bg-white/95 border-sky-100'
              }`}
            >
              <LyricsChordRenderer
                content={currentSong.content}
                transpose={transpose}
                fontSize={fontSize}
                showChords={showChords}
                isDark={isDark}
              />
            </div>
          </div>
        )}
      </main>

      {isModalOpen && (
        <SongFormModal
          initialData={editingSong}
          isDark={isDark}
          onClose={() => {
            setIsModalOpen(false);
            setEditingSong(null);
          }}
          onSave={handleSaveSong}
        />
      )}

      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-2xl max-w-sm w-full p-6 shadow-xl border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-sky-100'
            }`}
          >
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              이 곡을 지울까요?
            </h3>
            <p className={`text-sm mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              지운 곡은 되돌릴 수 없습니다. 계속 진행할까요?
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className={`px-4 py-2 text-sm font-semibold rounded-xl ${
                  isDark
                    ? 'text-slate-300 bg-slate-800 hover:bg-slate-700'
                    : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                취소
              </button>
              <button
                onClick={() => confirmDeleteSong(deleteConfirmId)}
                className="px-4 py-2 text-sm font-bold text-white bg-rose-500 rounded-xl hover:bg-rose-600"
              >
                지우기
              </button>
            </div>
          </div>
        </div>
      )}

      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-2xl max-w-sm w-full p-6 shadow-xl border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-sky-100'
            }`}
          >
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              초기 곡 목록으로 되돌릴까요?
            </h3>
            <p className={`text-sm mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              직접 고치거나 더한 내용이 지워지고 처음 등록된 목록으로 돌아갑니다.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setResetConfirmOpen(false)}
                className={`px-4 py-2 text-sm font-semibold rounded-xl ${
                  isDark
                    ? 'text-slate-300 bg-slate-800 hover:bg-slate-700'
                    : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                취소
              </button>
              <button
                onClick={handleResetToInitial}
                className="px-4 py-2 text-sm font-bold text-white bg-sky-500 rounded-xl hover:bg-sky-600"
              >
                되돌리기
              </button>
            </div>
          </div>
        </div>
      )}

      {adminModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-2xl max-w-xs w-full p-6 shadow-xl border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-sky-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className={`w-4 h-4 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  관리자 잠금 해제
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAdminModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className={`text-xs mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              비밀번호를 넣으면 곡 추가·수정과 현황판 편집 단추가 열립니다.
            </p>

            <form onSubmit={handleAdminUnlock} className="mt-4 space-y-3">
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="비밀번호 입력 (기본: 1004)"
                autoFocus
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:border-sky-400 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500'
                    : 'bg-sky-50/50 border-sky-200 text-slate-800'
                }`}
              />
              {passcodeError && (
                <p className="text-xs font-bold text-rose-500">{passcodeError}</p>
              )}
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl ${
                    isDark
                      ? 'text-slate-300 bg-slate-800 hover:bg-slate-700'
                      : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-sky-500 rounded-xl hover:bg-sky-600"
                >
                  잠금 해제
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-lg flex items-center gap-2 border ${
            isDark
              ? 'bg-slate-800 text-white border-slate-700'
              : 'bg-slate-800 text-white border-transparent'
          }`}
        >
          <Check className="w-4 h-4 text-sky-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

function SongFormModal({ initialData, isDark, onClose, onSave }) {
  const [artist, setArtist] = useState(initialData?.artist || '');
  const [title, setTitle] = useState(initialData?.title || '');
  const [memo, setMemo] = useState(initialData?.memo || '');
  const [originalKey, setOriginalKey] = useState(initialData?.originalKey || '다장조');
  const [content, setContent] = useState(initialData?.content || '');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!artist.trim() || !title.trim()) {
      setErrorMsg('가수와 곡 제목은 꼭 입력해 주세요.');
      return;
    }

    onSave({
      artist: artist.trim(),
      title: title.trim(),
      memo: memo.trim(),
      originalKey: originalKey.trim() || '다장조',
      content
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border my-8 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-sky-100'
        }`}
      >
        <div
          className={`flex items-center justify-between pb-4 border-b ${
            isDark ? 'border-slate-800' : 'border-sky-100'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className={`w-5 h-5 ${isDark ? 'text-sky-400' : 'text-sky-500'}`} />
            <h3 className={`text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {initialData ? '곡 정보 고치기' : '새 곡 더하기'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg text-slate-400 ${
              isDark ? 'hover:text-slate-200 hover:bg-slate-800' : 'hover:text-slate-700 hover:bg-sky-50'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {errorMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-bold ${
                isDark ? 'bg-rose-950/80 text-rose-300' : 'bg-rose-50 text-rose-600'
              }`}
            >
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                className={`block text-xs font-extrabold mb-1 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                가수 *
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="예: 아이유"
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:border-sky-400 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500'
                    : 'bg-white border-sky-100 text-slate-800'
                }`}
              />
            </div>

            <div>
              <label
                className={`block text-xs font-extrabold mb-1 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                곡 제목 *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 밤편지"
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:border-sky-400 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500'
                    : 'bg-white border-sky-100 text-slate-800'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <label
                className={`block text-xs font-extrabold mb-1 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                메모
              </label>
              <input
                type="text"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="예: 고음곡, 미숙곡, +2반음, 잠시 닫음 등"
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:border-sky-400 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500'
                    : 'bg-white border-sky-100 text-slate-800'
                }`}
              />
            </div>

            <div>
              <label
                className={`block text-xs font-extrabold mb-1 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                원곡 음높이
              </label>
              <select
                value={originalKey}
                onChange={(e) => setOriginalKey(e.target.value)}
                className={`w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-sky-400 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-white border-sky-100 text-slate-800'
                }`}
              >
                {[
                  { label: '다장조 (C)', value: '다장조' },
                  { label: '올림다장조 (C#)', value: '올림다장조' },
                  { label: '라장조 (D)', value: '라장조' },
                  { label: '내림마장조 (Eb)', value: '내림마장조' },
                  { label: '마장조 (E)', value: '마장조' },
                  { label: '바장조 (F)', value: '바장조' },
                  { label: '올림바장조 (F#)', value: '올림바장조' },
                  { label: '사장조 (G)', value: '사장조' },
                  { label: '내림가장조 (Ab)', value: '내림가장조' },
                  { label: '가장조 (A)', value: '가장조' },
                  { label: '내림나장조 (Bb)', value: '내림나장조' },
                  { label: '나장조 (B)', value: '나장조' }
                ].map((k) => (
                  <option key={k.value} value={k.value}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                className={`block text-xs font-extrabold ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                가사 및 화음 메모 (선택)
              </label>
              <span className={`text-[11px] font-semibold ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                화음은 [C], [Am7]처럼 대괄호로 감싸면 음높이 조절이 됩니다
              </span>
            </div>
            <textarea
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="필요한 경우 가사나 노래 메모를 편하게 적어주세요."
              className={`w-full p-3.5 border rounded-xl text-sm font-mono leading-relaxed focus:outline-none focus:border-sky-400 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500'
                  : 'bg-white border-sky-100 text-slate-800'
              }`}
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl ${
                isDark
                  ? 'text-slate-300 bg-slate-800 hover:bg-slate-700'
                  : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
              }`}
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-bold text-white bg-sky-500 rounded-xl hover:bg-sky-600 shadow-sm shadow-sky-500/20"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
