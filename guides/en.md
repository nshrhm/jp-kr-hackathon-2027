# Hands-on guide to the three demos

[日本語](./ja.md) · [한국어](./ko.md) · **English**　｜　[Back to the proposal](../README.en.md)

Make individual predictions and tell your partner why before using each demo. Record your first choice, the condition you changed and why, the result, and your final choice. All three demos have Japanese, Korean and English controls.

## 1. Where should we send the extra bus?

[Open the AI Studio demo](https://jp-kr-bus.ai.studio/)

1. On route A, 12 people face a ten-minute wait. On route B, five people face a 40-minute wait. Tell the pair, “You can send one bus right now,” and ask each person to vote. The extra bus and the next scheduled bus each have room for everyone waiting on their route.
2. Select either route to reveal both outcomes. On A, 12 people board immediately, saving 120 person-minutes. On B, five board immediately, saving 200 person-minutes. A person-minute is one minute of waiting saved for one passenger.
3. Ask about your partner’s commute and try a 24-minute wait on B. Both choices now save 120 person-minutes. At 20 minutes, B saves 100. Choose a route again and explain whether you prioritized boarding more people or reducing total waiting time.

**For teams building a prototype:** Ask Build to change one condition and check its output by hand. For example, if the extra bus has only eight seats, what changes in the number boarding and the time saved?

## 2. Ten bikes. How many people can rent one?

[Open the Colab notebook](https://colab.research.google.com/drive/1M6pPl2IX6B_Okoh9EHyhRWUtDFFONHa7)

1. Open the notebook with a personal Google account and save a copy in your Drive if needed. Connect to a runtime, run all cells from the top, and select English in the output.
2. Eight bikes are at the station and two at campus. Four people want a bike at the station and six at campus. Predict how many bikes to move from the station to campus, set the slider, then reveal the graph. The horizontal axis counts bikes moved and the vertical axis counts people who can rent. Moving zero serves six people, moving four serves ten, and moving all eight serves six.
3. Ask where your partner would need a bike in the morning. Change campus demand to three. Station demand becomes seven, keeping the total at ten. Your original four-bike move now serves seven people. Moving one serves all ten. The dashed curve shows the original morning, the solid curve the changed morning, and the circle your selected move.

**For teams building a prototype:** In the first calculation cell, check how the model takes the smaller of supply and demand at each stop and adds the two results. Discuss what else you would need to know about a real town, given that this model leaves out returns and walking to another stop.

## 3. A 45-minute harbor visit. Is there time for the market?

[Open the PWA on a phone](https://nshrhm.github.io/jp-kr-hackathon-2027/harbor-walk/)

1. Open the app while connected. Start with 45 minutes until the meetup and a target of returning five minutes early. Select the market. The walk takes 12 minutes each way and the visit takes 15, for a total of 39. Six minutes remain before the meetup, so you beat your return target by one minute.
2. Hand the phone to your partner, switch to their language, and ask how early they would want to return in an unfamiliar port. Try ten minutes early. The market puts you four minutes behind your target but still six minutes ahead of the meetup. The plaza takes 26 minutes and puts you nine minutes ahead of the target.
3. Wait for “Available offline,” disconnect, then reload the same page. Starting from the defaults, try changing the language, buffer and destination again.

**For teams building a prototype:** Ask whether your partner could distinguish missing a personal return target from missing the meetup. Revise one display element and invite them to make the choice again under the same conditions.
