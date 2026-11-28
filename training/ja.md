# 渡航前に3本作る学内研修

**日本語** · [한국어](./ko.md) · [English](./en.md) ｜ [提案書](../README.md) · [完成デモの手引き](../guides/ja.md)

全員が全3回を受講します。各回60～90分、合計3～4時間30分です。各回の目安は、予想と準備10分、制作30分、条件変更と検算15分、保存と相互確認5分。残り最大30分は復習や改造に使います。自分のコピーで作業し、成果物は授業の指定先に提出します。

準備物はPC、ブラウザ、個人のGoogleアカウント、PWA用のテキストエディタです。第3回ではPCに[uv](https://docs.astral.sh/uv/getting-started/installation/)を用意してください。GitHubへのログインは資料のダウンロードには不要です。授業前に両大学でBuildとColabにアクセスできるか確認します。以下の制作にAPIキーや有料公開は必要ありません。

## 1. Colabで貸出人数を予測する

[Google Colab](https://colab.research.google.com/)で新しいNotebookを作り、名前を `my-bikes.ipynb` にします。駅前に6台・大学前に4台あり、駅前4人・大学前6人が希望する朝です。**何台移せば全員が借りられるか**を先に記録しましょう。完成デモとは初期配置が異なります。

1. 最初のコードセルに次を入力して実行します。各拠点で「自転車数」と「借りたい人数」の小さい方が実際の貸出人数です。希望者は計10人、返却はありません。

```python
def riders(moved, campus_demand):
    station = min(6 - moved, 10 - campus_demand)
    campus = min(4 + moved, campus_demand)
    return station + campus

print(riders(0, 6), riders(2, 6))
```

2. コードセルをもう一つ追加します。下のコードで横軸を移動台数、縦軸を貸出人数として全配置を比較します。オレンジの点が自分の案です。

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

3. 2番目のセルを実行します。初期条件では0台移動で8人、2台で10人。相手の通学経験を聞き、仮に大学前の希望者を8人にして再実行すると、2台では8人、4台なら10人です。どの配置を提案するか記録してください。

**復帰・提出**　スライダーが表示されなければ変数の数値を書き換えて再実行できます。`riders` の未定義エラーは最初のセルから実行して解消します。Notebookを保存し、全セルを再実行してから自分の `.ipynb` と条件変更前後の人数を提出します。

## 2. AI Studio Buildで座席に上限のある増便アプリを作る

1. [Google AI Studio Build](https://aistudio.google.com/apps)で自分のWebアプリを新規作成し、次の指示を入力します。

   > 日本語・韓国語・英語を切り替えられる1画面の増便アプリを作ってください。Aは12人が10分待ち、Bは5人が40分待ちます。臨時バスを今すぐ出す路線を選ぶと、両案について、すぐに乗れる人数と短縮時間の合計（人数×待ち時間、人・分）を表示してください。最初は全員乗れます。Bの待ち時間を変えられるようにし、ブラウザ内で計算してください。

2. プレビューで1路線を選び、Aが120人・分、Bが200人・分になることを確かめます。次に「**臨時便は8席です。すぐ乗れる人数は待ち人数と8の小さい方です。残りの人は次便を待ちます。この条件を両案の計算と説明に反映してください**」と指示します。
3. 更新後、Aは8人・80人・分、Bは5人・200人・分。Bを16分にすると両案が80人・分で並びます。言語を替えて同じ入力で照合してください。相手に、多く乗れる案と待ち時間を減らす案のどちらを選ぶか聞きます。

**復帰・提出**　Aに120が残った場合は「Aでは8×10＝80。表示と計算の両方を直して」と再指示し、Bも再検算します。Buildが開けない場合は[完成デモ](https://jp-kr-bus.ai.studio/)で計算を練習し、教員とアクセスを確認して自分の版を完成させます。自分のプロジェクトを保存し、書き出したZIPまたは教員が閲覧できるリンクと、変更前後の結果を提出します。

## 3. 港のPWAに自分の立ち寄り先を作る

1. [教材のZIP](https://github.com/nshrhm/jp-kr-hackathon-2027/archive/refs/heads/main.zip)をダウンロードして展開します。[templates/pwa](../templates/pwa/)をフォルダごと別の場所にコピーし、`my-port` と名付けます。自分のコピーの `data.js` をエディタで開き、広場の行だけを次の行に置き換えます。名前3つ、片道7分、滞在15分は仮想データです。

```javascript
  { name: { ja: "港のパン屋", ko: "항구 빵집", en: "Harbor bakery" }, walk: 7, stay: 15 },
```

2. 端末で `my-port` フォルダに移動して次のコマンドを実行し、同じPCで [http://127.0.0.1:8000/](http://127.0.0.1:8000/) を開きます。

```sh
uv run python -m http.server 8000 --bind 127.0.0.1
```

3. 集合まで30分、5分前帰着でパン屋を選びます。7＋15＋7＝29分。集合には1分余り、希望の帰着時刻には4分遅れます。言語を替えて相手にスマホ幅の画面を操作してもらいます。「オフラインで利用できます」の表示後、端末でCtrl+Cを押してサーバーを停止し、ブラウザで通常の再読み込みをして、別の条件も試してください。
4. 相手の提案で滞在を10分に変えます。計24分なら5分前の希望より1分早いはずです。`sw.js` のキャッシュ版を `v1` から `v2` に変え、サーバーを再起動します。ページを開いて通常の再読み込みをし、このアプリのタブをすべて閉じてから再度開き、変更とオフライン動作を確認します。

**復帰・提出**　ファイルの直接表示ではオフライン保存を試せません。上のPC用URLを使い、古い表示が続く場合はこの教材サイトのデータをブラウザ設定から消してオンラインで読み直します。スマホ実機で試す場合は教員が用意したHTTPS環境を使います。自分のフォルダのZIPと、接続時・切断後の結果を提出します。

**発展・スマホで共有**　個人のGitHubアカウントで公開用リポジトリを新規作成し、`my-port` の中身を直下に置きます。`Settings → Pages` で `Deploy from a branch`、`main`、`/(root)` を選んで保存します。公開後、Pagesに表示されたURLをスマホで開き、パン屋を選んでみましょう。 [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 振り返り

各回とも「作ったもの／変更した条件と理由／予想／実際の結果」を残します。最後にペアで3作品を紹介し、「本番で確かめたい問いにはどの技術が合うか」を一文で説明してください。
