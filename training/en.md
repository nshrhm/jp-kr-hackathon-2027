# Make three apps before you travel

[日本語](./ja.md) · [한국어](./ko.md) · **English** ｜ [Proposal](../README.en.md) · [Guide to the finished demos](../guides/en.md)

Everyone completes all three workshops. Allow 60–90 minutes each, or 3 to 4½ hours in total. In each session, spend 10 minutes preparing and predicting, 30 building, 15 changing a condition and checking the result, and 5 saving and exchanging work. Allow up to 30 extra minutes for review or an extension. Work in your own copy and use the course submission channel.

Bring a computer with a browser, a personal Google account and a text editor. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) on the computer for session 3. Downloading the materials does not require a GitHub login. Both universities should check student access to Build and Colab before class. The exercises require no API key or paid deployment.

## 1. Predict bike rentals in Colab

Create a new notebook in [Google Colab](https://colab.research.google.com/) and name it `my-bikes.ipynb`. The station has six bikes and campus has four. Four people want a bike at the station and six on campus. **How many bikes would you move to campus so everyone can rent one?** Record a prediction. The starting allocation differs from the finished demo.

1. Enter and run the following in the first code cell. Each stop can serve the smaller of its stock and demand. There are ten requests in total and no returns.

```python
def riders(moved, campus_demand):
    station = min(6 - moved, 10 - campus_demand)
    campus = min(4 + moved, campus_demand)
    return station + campus

print(riders(0, 6), riders(2, 6))
```

2. Add a second code cell. The horizontal axis counts bikes moved and the vertical axis counts riders served. The orange dot marks your proposed allocation.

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

3. Run the second cell. At the initial demand, moving zero bikes serves eight people and moving two serves ten. Ask about your partner’s commute, try a campus demand of eight and rerun. Now moving two serves eight and moving four serves ten. Record which move you recommend.

**Recovery and submission.** If the sliders do not appear, edit the two variable values and rerun the cell. If `riders` is undefined, run the cells from the top. Save your notebook, rerun all cells and submit your own `.ipynb` plus the rider counts before and after your change.

## 2. Make a capacity-limited dispatch app with AI Studio Build

1. Start a new web app in [Google AI Studio Build](https://aistudio.google.com/apps) and give it this prompt.

   > Build a one-screen bus dispatch app with Japanese, Korean and English controls. Twelve people on route A face a ten-minute wait; five on B face a forty-minute wait. Let me choose which route gets one extra bus immediately. Show both options: immediate riders and total waiting time saved (immediate riders times minutes of waiting, in person-minutes). Initially everyone fits. Let me change B’s wait. Do the arithmetic in the browser.

2. Pick a route in the preview and check the totals: A saves 120 person-minutes and B saves 200. Then ask: **“The extra bus has eight seats. Immediate riders are the smaller of the waiting group and eight; the rest wait for the scheduled bus. Apply this rule to the calculations and explanations for both options.”**
3. A should now board eight and save 80 person-minutes; B should board five and save 200. Set B’s wait to 16 minutes. Both should save 80. Switch languages and verify the same inputs. Ask your partner whether they would board more people or save more total waiting time.

**Recovery and submission.** If A still shows 120, ask Build to fix both the display and the calculation so A saves 8 × 10 = 80. Recheck B too. If you cannot access Build, practice the calculation with the [finished demo](https://jp-kr-bus.ai.studio/), then work with your instructor to regain access and complete your own app. Save your project. Submit an exported ZIP or an instructor-accessible project link and your before/after results.

## 3. Add your own destination to a harbor PWA

1. Download and extract the [course ZIP](https://github.com/nshrhm/jp-kr-hackathon-2027/archive/refs/heads/main.zip). Copy the entire [templates/pwa](../templates/pwa/) folder to a new location and name your copy `my-port`. Open its `data.js` in a text editor. Replace just the seaside plaza row with this one. The three names, seven-minute walk each way and fifteen-minute visit are fictional.

```javascript
  { name: { ja: "港のパン屋", ko: "항구 빵집", en: "Harbor bakery" }, walk: 7, stay: 15 },
```

2. In a terminal, change to your `my-port` folder and run the command below. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) on that same computer.

```sh
uv run python -m http.server 8000 --bind 127.0.0.1
```

3. Choose the bakery with 30 minutes until the meetup and a five-minute buffer. The trip takes 7 + 15 + 7 = 29 minutes. You are one minute early for the meetup but four minutes late for the return target. Switch languages and let your partner operate the page at phone width. Wait for “Available offline,” press Ctrl+C in the terminal to stop the server, reload normally in the browser, and try another setting.
4. At your partner’s suggestion, shorten the visit to ten minutes. The new total is 24 minutes, one minute ahead of your return target. Change the cache version in `sw.js` from `v1` to `v2` and restart the server. Open and reload the page normally, close all tabs for this app, then reopen it and verify the change and offline behavior.

**Recovery and submission.** Opening the HTML file directly does not exercise offline saving. Use the local address above. If the old version persists, clear this exercise site's data in browser settings and reopen while connected. For a physical phone, use an HTTPS site prepared by your instructor. Submit a ZIP of your folder plus the results when connected and after disconnecting.

**Optional phone demo.** Create a public repository with your personal GitHub account. Upload the contents of `my-port` at its root. In `Settings → Pages`, select `Deploy from a branch`, `main` and `/(root)`, then save. Once published, open the URL shown in Pages on your phone and select the bakery. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Debrief

For each session record what you built, the condition you changed and why, your prediction and the observed result. Show your three artifacts to a partner and explain in one sentence which tool fits the question you want to test at the hackathon.
