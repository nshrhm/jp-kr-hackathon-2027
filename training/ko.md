# 출국 전 교내 실습에서 작품 세 개 만들기

[日本語](./ja.md) · **한국어** · [English](./en.md) ｜ [제안서](../README.ko.md) · [완성 데모 안내](../guides/ko.md)

모든 학생이 세 실습에 참여합니다. 회당 60~90분, 총 3시간~4시간 30분입니다. 매회 준비와 예상 10분, 제작 30분, 조건 변경과 검산 15분, 저장과 상호 확인 5분을 배정합니다. 추가로 최대 30분을 복습이나 수정에 쓸 수 있습니다. 자기 사본에서 작업하고 수업에서 지정한 곳에 제출하세요.

브라우저가 있는 PC, 개인 Google 계정, 텍스트 편집기를 준비하세요. 3회 차에는 PC에 [uv](https://docs.astral.sh/uv/getting-started/installation/)가 필요합니다. 자료 다운로드에는 GitHub 로그인이 필요하지 않습니다. 양 대학은 수업 전에 학생 계정으로 Build와 Colab에 접속할 수 있는지 확인합니다. 수업에 API 키나 유료 배포는 필요하지 않습니다.

## 1. Colab에서 대여 인원 예측하기

[Google Colab](https://colab.research.google.com/)에서 새 노트북을 만들고 이름을 `my-bikes.ipynb`로 정하세요. 역 앞에 자전거 6대, 대학 앞에 4대가 있고 대여 희망자는 각각 4명과 6명입니다. **역에서 대학 앞으로 몇 대를 옮기면 모두 빌릴 수 있을까요?** 완성 데모와 초기 배치가 다릅니다.

1. 첫 코드 셀에 아래 내용을 입력해 실행하세요. 각 대여소에서 자전거 수와 대여 희망자 수 중 작은 값이 실제 대여 인원입니다. 희망자는 총 10명이며 반납은 없다고 가정합니다.

```python
def riders(moved, campus_demand):
    station = min(6 - moved, 10 - campus_demand)
    campus = min(4 + moved, campus_demand)
    return station + campus

print(riders(0, 6), riders(2, 6))
```

2. 새 코드 셀에 다음 내용을 입력하세요. 가로축은 이동 대수, 세로축은 대여 인원이며 주황색 점이 내가 선택한 배치입니다.

```python
import matplotlib.pyplot as plt

moved = 2 #@param {type:"slider", min:0, max:6, step:1}
campus_demand = 6 #@param {type:"slider", min:0, max:10, step:1}
moves = list(range(7))
served = [riders(n, campus_demand) for n in moves]
plt.plot(moves, served, "o-")
plt.scatter(moved, served[moved], color="orange", s=120, zorder=3)
plt.xticks(moves)
plt.xlabel("Bikes moved from station to campus")
plt.ylabel("People served")
plt.ylim(0, 11)
plt.show()
print(served[moved])
```

3. 두 번째 셀을 실행하세요. 처음에는 0대를 옮기면 8명, 2대를 옮기면 10명이 빌립니다. 상대방의 통학 경험을 듣고 대학 앞 희망자를 8명으로 가정해 재실행하세요. 2대를 옮기면 8명, 4대를 옮기면 10명입니다. 어느 배치를 제안할지 기록하세요.

**문제 해결과 제출**　슬라이더가 보이지 않으면 변수 값을 직접 고쳐 재실행하세요. `riders`가 정의되지 않았다는 메시지가 나오면 첫 셀부터 실행하세요. 저장한 노트북에서 모든 셀을 다시 실행한 뒤 자신의 `.ipynb` 파일과 조건 변경 전후의 대여 인원을 제출합니다.

## 2. AI Studio Build에서 좌석 수를 제한한 배차 앱 만들기

1. [Google AI Studio Build](https://aistudio.google.com/apps)에서 새 웹 앱을 만들고 다음과 같이 요청하세요.

   > 한국어·일본어·영어 전환이 가능한 한 화면짜리 배차 앱을 만들어 주세요. A 노선은 12명이 10분, B 노선은 5명이 40분 기다립니다. 임시 버스를 지금 보낼 노선을 선택하면 두 안의 즉시 탑승 인원과 줄어드는 총 대기 시간(탑승 인원×대기 시간, 인·분)을 표시해 주세요. 처음에는 모두 탈 수 있습니다. B 노선 대기 시간을 변경할 수 있게 하고 브라우저 안에서 계산해 주세요.

2. 미리보기에서 노선을 선택해 A는 120인·분, B는 200인·분인지 확인하세요. 이어서 “**임시 버스 좌석은 8개입니다. 바로 탈 수 있는 인원은 대기 인원과 8 중 작은 값이고 나머지는 다음 버스를 기다립니다. 이 조건을 두 안의 계산과 설명에 반영해 주세요**”라고 요청하세요.
3. 수정 후 A는 8명·80인·분, B는 5명·200인·분입니다. B를 16분으로 바꾸면 두 안 모두 80인·분입니다. 언어를 바꿔 같은 입력으로 확인하세요. 더 많은 사람을 태울지, 총 대기 시간을 줄일지 상대방의 의견을 들어 보세요.

**문제 해결과 제출**　A에 120이 남아 있으면 “A는 8×10＝80입니다. 화면과 계산을 함께 고쳐 주세요”라고 요청하고 B도 검산하세요. Build 접속이 어려우면 [완성 데모](https://jp-kr-bus.ai.studio/)에서 계산을 연습하고 담당자와 접속을 확인한 뒤 자신의 앱을 완성합니다. 프로젝트를 저장하고 내보낸 ZIP 또는 교원이 열 수 있는 링크와 변경 전후 결과를 제출하세요.

## 3. 항구 PWA에 나만의 목적지 만들기

1. [교재 ZIP](https://github.com/nshrhm/jp-kr-hackathon-2027/archive/refs/heads/main.zip)을 내려받아 압축을 풉니다. [templates/pwa](../templates/pwa/) 폴더 전체를 다른 위치에 복사하고 이름을 `my-port`로 바꾸세요. 사본의 `data.js`를 편집기로 열어 광장 행 하나를 다음 행으로 교체하세요. 세 언어 이름과 편도 7분, 체류 15분은 가상 데이터입니다.

```javascript
  { name: { ja: "港のパン屋", ko: "항구 빵집", en: "Harbor bakery" }, walk: 7, stay: 15 },
```

2. 터미널에서 `my-port` 폴더로 이동해 다음 명령을 실행하고 같은 PC에서 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)를 엽니다.

```sh
uv run python -m http.server 8000 --bind 127.0.0.1
```

3. 집합까지 30분, 5분 전 귀환으로 설정하고 빵집을 선택하세요. 7＋15＋7＝29분이므로 집합까지는 1분이 남지만 희망 귀환 시각보다는 4분 늦습니다. 언어를 바꿔 상대방이 스마트폰 너비의 화면을 조작해 보게 하세요. ‘오프라인으로 이용할 수 있어요’가 표시되면 터미널에서 Ctrl+C로 서버를 멈추고 브라우저에서 일반 새로고침을 한 후 다른 조건을 시험하세요.
4. 상대방의 제안으로 체류 시간을 10분으로 줄여 보세요. 총 24분이면 희망 귀환 시각보다 1분 일찍 도착합니다. `sw.js`의 캐시 버전을 `v1`에서 `v2`로 바꾸고 서버를 다시 시작하세요. 페이지를 열어 일반 새로고침을 하고 앱 탭을 모두 닫은 후 다시 열어 수정 사항과 오프라인 동작을 확인하세요.

**문제 해결과 제출**　파일을 직접 열면 오프라인 저장을 시험할 수 없습니다. 위의 PC용 주소를 사용하세요. 예전 화면이 계속 나오면 브라우저 설정에서 이 실습 사이트의 데이터를 지우고 온라인 상태에서 다시 여세요. 실제 휴대전화에서는 교원이 준비한 HTTPS 환경을 사용합니다. 자신의 폴더를 압축한 ZIP과 연결 상태 및 연결을 끊은 뒤의 결과를 제출하세요.

**선택 활동 · 스마트폰에서 공유하기**　개인 GitHub 계정에 공개 저장소를 새로 만들고 `my-port` 안의 파일을 최상위에 올리세요. `Settings → Pages`에서 `Deploy from a branch`, `main`, `/(root)`를 선택하고 저장하세요. 배포가 끝나면 Pages에 표시된 주소를 스마트폰에서 열고 빵집을 선택해 보세요. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 마무리

매회 만든 작품, 수정한 조건과 이유, 예상, 실제 결과를 적어 두세요. 짝과 세 작품을 보여 주고 “본 행사에서 확인할 질문에는 어떤 기술이 적합한가?”에 한 문장으로 답하세요.
