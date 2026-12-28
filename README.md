<p align="center">
  <a href="https://synapse.mohak.codes"><img src="docs/readme/race.svg" width="100%" alt="An animated replay of GPT-2 finishing a sentence. Its leading guess moves from much, to close, to small, and only at the last of twelve layers to big."></a>
</p>

<h1 align="center">Synapse</h1>

<p align="center"><b>A language model gives you one word. Synapse shows you the argument it had first.</b></p>

<p align="center"><a href="https://synapse.mohak.codes"><b>Give it a sentence →</b></a></p>

---

### What it nearly said

*“The trophy didn’t fit in the suitcase because it was too ___”*

GPT-2 small says **big**. Here is the same model, asked at each of its twelve layers what it would say if it had to stop there:

| layer | best guess | how sure | |
|:-:|:--|--:|:--|
| 0 | much | 40% | |
| 1 | much | 40% | |
| 2 | much | 73% | *very sure, about a word that means nothing here* |
| 3 | much | 53% | |
| 4 | much | 32% | |
| 5 | much | 34% | |
| 6 | close | 27% | *first change of lead* |
| 7 | close | 64% | |
| 8 | close | 49% | |
| 9 | close | 36% | |
| 10 | **small** | 38% | *second. This is the opposite of the right answer* |
| 11 | **big** | 32% | *third, at the last possible moment* |

At layer 9, “big” had a probability of 0.6%. The answer you would have been shown was one layer from being wrong, and nothing in the output says so.

That is the whole project: not *“what word won?”* but ***“did it actually know?”***

### Three ways to be right, or not

![Three recorded runs. Oxygen wins by 29 points. London edges Paris by one point. Fox peaks at 63 percent and falls to 4 percent.](docs/readme/fates.webp)

**Knew.** Water is made of hydrogen and *oxygen*, 29 points clear of helium.<br>
**Leaned.** The Eiffel Tower is in the city of *London*. Wrong, and by its own account only one point surer of that than of Paris.<br>
**Collapsed.** The quick brown fox jumps over the lazy… *fox*? It was 63% sure at layer 9, and 4% sure by the end.

### The instrument

![The full instrument on the trophy sentence: twelve layers across, one line per candidate word, and a panel listing what the model believes at the current layer.](docs/readme/instrument.webp)

Every line is a candidate word. Drag through the layers and the panel re-ranks itself, so you can watch one belief overtake another. The gap at the end is drawn at its true size: wide when the model knew, a hair when it guessed.

The page opens by replaying recorded runs. The moment you type, it is running the real model on your words.

### How you read a mind halfway through

Each layer of GPT-2 passes a working state to the next. The [logit lens](https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens) (nostalgebraist, 2020) takes the model’s own final step, the one that turns that state into words, and applies it early. Synapse does this at all twelve layers of **one** forward pass, follows the strongest candidates through every layer, and measures how undecided the model is at each.

At the last layer the reading matches what the model really outputs, to about five decimal places. That is the check that the lens is honest.

```
your sentence ─► FastAPI ─► GPT-2 small, once ─► 12 readings ─► D3, in your browser
                            (TransformerLens)     words · probabilities · entropy
```

<details>
<summary><b>Run it yourself</b></summary>

<br>

Two processes. A CPU is enough; the first start downloads GPT-2 (about 500 MB).

```bash
cd backend
python -m venv .venv && source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
uvicorn main:app --port 8000
```

```bash
cd frontend
npm install
npm run dev                                              # http://localhost:5173
```

</details>

<details>
<summary><b>Put it online</b></summary>

<br>

The page is on Firebase Hosting; the model is on Cloud Run, asleep when nobody is using it.

```bash
gcloud run deploy synapse-api --source backend --region asia-south1 --allow-unauthenticated \
  --cpu 2 --memory 4Gi --concurrency 4 --min-instances 0 --max-instances 1 --cpu-boost \
  --set-env-vars "^;^ALLOWED_ORIGINS=https://synapse.mohak.codes,https://synapse.mohak.codes,http://localhost:5173"
cd frontend && VITE_API_URL=<the service URL> npm run build && cd ..
npx firebase-tools deploy --only hosting --project <firebase project>
```

</details>

<details>
<summary><b>Find your way around</b></summary>

<br>

| | |
|---|---|
| `backend/logit_lens.py` | The lens, the trajectories and the entropy |
| `backend/extract.py` | One forward pass in, one small JSON answer out |
| `frontend/src/components/ClimbView.tsx` | The chart |
| `frontend/src/components/climbEvents.ts` | Who led, when it changed, and the sentence under the chart. Words and picture come from the same place, so they cannot disagree |
| `frontend/src/landing/` | The page around it |
| `frontend/public/traces.json` | The recorded runs the page replays |

</details>

### What it won’t do

It never writes text; it looks at one decision at a time. The lens is a way of reading the early layers, not a transcript of thought: a layer was never asked to have an opinion, so treat the early rows as hints. And GPT-2 small is a 2019 model, chosen because it is small enough to understand completely.

<br>

<p align="center"><sub>Made by <a href="https://mohak.codes">Mohak Mandwani</a> · try <code>The capital of France is the city of</code>, and see how close it came to Marseille</sub></p>
