> **The one line answer:** an AI agent is a language model that can use tools, running in a loop until the job is done.

Everyone is talking about AI agents, but if you ask what an agent actually is, most answers are vague. So this guide starts from the very beginning: one box that reads and writes text. By the end, we'll have built a small agent together in Python, and you'll have watched it think out loud.

You don't need to have watched the video. Every term gets explained the first time it shows up. And honestly, I'm learning this too.

Chapters in the video  
- 0:00 Intro  
- 0:18 What an LLM is  
- 0:35 Why it doesn't know recent things  
- 1:42 Giving it context  
- 2:32 The second box  
- 3:12 Opening the box: APIs  
- 3:52 Tools  
- 5:42 The agent  
- 6:28 In code  
- 7:10 Let's build one  
- 8:41 What's next

## The picture to keep in your head

The whole guide uses one picture, so here it is up front.

| The real thing | The picture |
| --- | --- |
| LLM (the model) | A **reader** who has read a lot of books and sits at a desk |
| Training cutoff | His **book list was closed** before he started reading |
| Context | You **hand him an article** and he reads it |
| The fetcher box | A **runner** who goes out and fetches things for him |
| API | The **counter** the runner asks at, where someone hands it over |
| Tool | A **sticky note** on his desk, one per helper, saying what that helper does |
| The app | The **messenger** carrying notes back and forth |
| Agent | The reader **keeps sending notes out until he has enough**, then writes his answer |

## What an LLM is

To understand an agent, you first need to understand one box: a **large language model**, or **LLM**. ChatGPT, Claude and Gemini all have one inside.

All it does is this: **text goes in, text comes out.** That's it.

## Why it doesn't know recent things

So where does the text it gives back come from?

An LLM is **trained** on a huge amount of text: books, websites, articles. From all of that, it learns how language works, and it picks up a lot of facts along the way.

Collecting the data and training the model takes months, so the data has to stop at some date. That date is called the **cutoff**. Anything before the cutoff, it can answer. Anything after it, it has no idea about.

Ask about something after the cutoff and it either says it doesn't know, or it makes something up and sounds really sure about it.

It also doesn't keep the text it learned from. It can't go back and check a page. That's why it sometimes gets details wrong, even about things before the cutoff.

> **The reader:** think of someone who has read 15 books, all about physics. Ask him a physics question and he can answer it. Ask about chemistry and he knows some of it, but might mix things up. Ask about history and he shrugs, or guesses. And his book list was closed before he started reading, so a new physics paper from last week? He has never seen it. That's the cutoff.

## Giving it context

Here's a small experiment you can try in [Google AI Studio](https://aistudio.google.com). AI Studio is the model on its own, with no extras. It looks like a normal chat, but nothing is helping it behind the scenes.

1. Ask it: *"Was November 2026 the hottest November on record?"*
2. It doesn't know, because that happened after its cutoff.
3. Try the same question in ChatGPT and it will probably answer. Hold that thought; the reason comes a little later.
4. Now find a fresh article about it, paste the article in along with the question, and ask again.
5. This time it answers correctly.

That's called **context**: any text you send along with your question. The model didn't learn anything new. Whatever text you send with your question, it can read and use.

> **The reader:** hand him an article, and he can read it. So now he can answer.

But notice: I had to find that article and paste it in myself.

## The second box

What if the model could go and get that information on its own? Let's add a **second box**. The LLM still just takes text in and gives text out. The new box can go out and fetch information.

Here's how it flows:

1. I ask my question.
2. The LLM sees it, realises it needs fresh information, and asks the second box.
3. The second box fetches it and sends it back to the LLM.
4. The LLM puts it all together and answers me, now with the recent information in it.

> **The reader:** he can't leave his desk, so he gets a **runner** who goes out and fetches things for him.

## Opening the box: APIs

So what's actually inside that second box? An **API**.

An API is a way for one program to ask another service for something and get it back. In real life, it's like googling something, except instead of you reading the results page, your program gets the results back as plain text.

You ask, it brings something back. That's all an API is.

> **The reader:** the runner doesn't search the shelves himself. He asks at a **counter**, and someone hands it over. That counter is the API.

## Tools

Here's the problem: the LLM has no idea this box exists. It doesn't know what it does, or when to use it.

So we give it a **label**: a name, and a short description of what it does. For example:

> **web_search:** searches the internet for recent information.

That's all a **tool** is: **an API with a label the model can read.**

You can give it more than one, say web search, weather and a calculator. The model reads all the labels and picks the one that fits the question. That's why the description matters so much: it's how the model chooses.

> **The reader:** sticky notes on his desk, one for each helper.

### How does the model know it doesn't know?

It isn't magic. It's still text in, text out.

When you ask something, the tool labels are sent along with your question, as text. The model reads both together. These models have been trained to spot when a question probably needs fresh information: words like "latest", "today" or "this week", or anything after the cutoff. So instead of answering, it writes something like *"use web_search: look this up"*.

It's a judgment call, so sometimes it gets it wrong and answers confidently from what it learned. A clear description helps a lot.

### The third box: the app

The LLM can't call the tool. It can't really *do* anything; it can only write text. So who runs the tool?

There was a third box the whole time: **the app**.

1. When the model needs a tool, it writes a short request. Not code, more like a filled in form: *tool: web_search, query: whatever it needs*. This is called a **function call**.
2. The app reads that form, runs the search, and sends the result back to the model as more text.
3. Then the model writes the final answer.

> **The reader:** he can only write notes. The app is the **messenger** carrying them back and forth.

And that's why ChatGPT could answer earlier: ChatGPT's app has tools like this built in. Same with the Claude and Gemini apps. The bare model in AI Studio had none.

## The agent

Here's where it gets interesting. What if one search isn't enough?

Ask something bigger. The model searches, reads the results, and realises it needs more. So it asks for another search. The app runs it, the model reads again, and it keeps going round like this until it decides it has enough. Then it writes the answer.

**That loop is the agent:** a model, some tools, and an app running them over and over until the job is done.

> **The reader:** he keeps sending notes out until he has enough, then writes his answer.

We started with one box that could only take text in and give text out. An agent is the same box, with tools around it, going round in a loop.

## In code

It's way smaller than you think. In plain English:

1. The app sends my question to the model, along with the tool labels.
2. If the model writes one of those "please search for this" forms, the app runs the search.
3. The results go back to the model as more text.
4. Keep going round until the model writes a normal answer instead of a form.

Four lines. That's an agent. The real Python version of those four steps is the `research()` function in the build below.

## Let's build one

We're building a **research agent**. You give it a topic. It searches the web, reads a few pages, decides when it has enough, and writes a short brief with sources. Very much like Perplexity, if you've heard of it.

What we're using:

- **Gemini** for the model.
- **Tavily** for search. Tavily is a search API made for agents: you send it a question and it gives back clean results, with the page text already pulled out, so you don't have to scrape websites yourself.
- Both have **free tiers**, so you can try this without paying anything.

Gemini actually has Google Search built in, but we're not using it, because then you wouldn't see the tool being called. Seeing the loop is the whole point.

All the code is on GitHub: [kumarsomeshunos/what-are-agents-yt](https://github.com/kumarsomeshunos/what-are-agents-yt).

### Step 0: What you need

- **Python 3.10 or newer.** Check with `python3 --version`.
- **A free Gemini API key** from [Google AI Studio](https://aistudio.google.com/apikey). Sign in with a Google account and click "Create API key".
- **A free Tavily API key** from [app.tavily.com](https://app.tavily.com). Sign up, and the key is on the dashboard.
- A terminal and a code editor.

### Step 1: Set up the project

Make a folder for it, and a virtual environment (a private set of packages just for this project):

```bash
mkdir ai-research-agent
cd ai-research-agent
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
```

Create a file called `requirements.txt` with the three packages we need:

```text
google-genai
tavily-python
python-dotenv
```

Then install them:

```bash
pip install -r requirements.txt
```

### Step 2: Put the keys in a .env file

Create a file called `.env` next to your code:

```env
GEMINI_API_KEY=paste_your_gemini_key_here
TAVILY_API_KEY=paste_your_tavily_key_here
```

A few rules worth sticking to: never paste keys straight into the code, never share your `.env`, and if you use git, add `.env` to `.gitignore`. The repository comes with a `.env.example` with empty values, so you know which keys are needed.

### Step 3: The tool (the fetcher box)

A small Python function that sends a search to Tavily and returns the top three results, each with a title, a URL and the page text:

```python
def web_search(query):
    results = tavily.search(query, max_results=3)["results"]
    return [{"title": r["title"], "url": r["url"],
             "content": r["content"]} for r in results]
```

### Step 4: The label (the sticky note)

The tool's name and description, written for the model. The model reads the description to decide when to use the tool:

```python
search_label = types.FunctionDeclaration(
    name="web_search",
    description="Searches the internet for recent information. "
                "Use it for news or anything after your cutoff.",
    parameters={"type": "object",
                "properties": {"query": {"type": "string"}},
                "required": ["query"]},
)
```

We also give the model a short **system instruction** (search up to three times, then write a brief under 150 words with sources), and we switch **off** automatic function calling. That way, *our* code runs the tool, and we get to see every call.

### Step 5: The loop (the app)

The four steps from earlier, in Python:

```python
def research(topic):
    history = [types.Content(role="user", parts=[types.Part(text=topic)])]
    response = ask(history)                      # 1. ask, with the labels
    while response.function_calls:               # 4. keep going round
        history.append(response.candidates[0].content)
        for call in response.function_calls:
            print(f"searching: {call.args['query']}")
            results = web_search(call.args["query"])   # 2. run the tool
            print("reading results...")
            history.append(types.Content(role="user", parts=[
                types.Part.from_function_response(
                    name=call.name, response={"results": results})]))  # 3. results back as text
        response = ask(history)
    print("writing the brief...\n")
    return response.text
```

`history` is the conversation so far. Each round adds the model's form and the search results, so the model always sees everything it has read.

`ask()` is a tiny wrapper that calls the model, and tries again (up to five times) if the server is busy.

### Step 6: Run it

```bash
python research_agent.py
```

Or give it your own topic:

```bash
python research_agent.py "Your topic here"
```

The topic I used in the video was: **"Why was the global deal to cut shipping emissions delayed again?"**

You can watch it go round the loop live: it searches, reads, decides it needs more, and searches again. That's exactly the loop we drew.

### The complete code

Here's all of `research_agent.py`, in one piece:

```python
# A tiny research agent.
# Gemini is the reader, Tavily is the runner, the loop is the app.
import os, sys, time
from dotenv import load_dotenv
from google import genai
from google.genai import types
from tavily import TavilyClient

# 1. Setup: keys come from .env, never pasted into the code.
load_dotenv()
gemini = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
tavily = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
MODEL = "gemini-4-hydrogen"


# 2. The tool: the fetcher box. Send a search to Tavily.
def web_search(query):
    results = tavily.search(query, max_results=3)["results"]
    return [{"title": r["title"], "url": r["url"],
             "content": r["content"]} for r in results]


# 3. The label: what the model reads to decide when to use it.
search_label = types.FunctionDeclaration(
    name="web_search",
    description="Searches the internet for recent information. "
                "Use it for news or anything after your cutoff.",
    parameters={"type": "object",
                "properties": {"query": {"type": "string"}},
                "required": ["query"]},
)
config = types.GenerateContentConfig(
    tools=[types.Tool(function_declarations=[search_label])],
    automatic_function_calling=types.AutomaticFunctionCallingConfig(
        disable=True),
    system_instruction="You are a research agent. Search up to three "
        "times, then write a short brief (under 150 words) with a list "
        "of sources. Plain sentences, no dashes.",
)


def ask(history):
    for attempt in range(5):  # the model is sometimes busy: try again
        try:
            return gemini.models.generate_content(
                model=MODEL, contents=history, config=config)
        except genai.errors.ServerError:
            time.sleep(5 * (attempt + 1))
    raise RuntimeError("model unavailable")


# 4. The loop: the app. Ask, run the tool, give back the results, repeat.
def research(topic):
    history = [types.Content(role="user", parts=[types.Part(text=topic)])]
    response = ask(history)
    while response.function_calls:
        history.append(response.candidates[0].content)
        for call in response.function_calls:
            print(f"searching: {call.args['query']}")
            results = web_search(call.args["query"])
            print("reading results...")
            history.append(types.Content(role="user", parts=[
                types.Part.from_function_response(
                    name=call.name, response={"results": results})]))
        response = ask(history)
    print("writing the brief...\n")
    return response.text


# 5. Run it on a topic.
if __name__ == "__main__":
    topic = " ".join(sys.argv[1:]) or \
        "Why was the global deal to cut shipping emissions delayed again?"
    print(research(topic))
```

### What it prints

This is a real run from the recording session. Yours will be different: the model decides what to search for every time.

```text
searching: global deal to cut shipping emissions delayed
reading results...
searching: IMO shipping emissions deal delayed October 2027
reading results...
searching: "October 2027" IMO shipping emissions Washington Saudi
reading results...
writing the brief...

The International Maritime Organization (IMO) delayed formal adoption of its global shipping emissions deal, originally scheduled for October 2025, until October 2027 amid ongoing diplomatic deadlock.

Key reasons for the postponement include:
* **Opposition to carbon pricing:** A Washington-led pushback, alongside resistance from Saudi Arabia and Russia, blocked consensus over introducing a proposed emissions pricing mechanism.
* **Competing proposals:** Technical talks ended without a breakthrough as governments split on alternatives, China and Norway proposed cleaner-fuel incentives, while Japan and several Middle Eastern states favored letting shipowners directly finance maritime decarbonization projects.
* **Unresolved framework rules:** Member states remain divided over emissions reduction targets, fuel certification requirements, and transition timelines, pushing expected implementation to 2030.

**Sources**
* [AFP](https://www.afp.com/en/maritime-sectors-decarbonisation-deal-delayed-again)
* [Environmental Defense Fund](https://www.edf.org/media/imo-agreement-delayed-further-countries-seek-path-global-framework-decarbonize-shipping)
* [Cyprus Mail](https://cyprus-mail.com/2026/12/01/imo-emissions-deal-slips-towards-2027-as-cyprus-shipowners-are-left-waiting)
* [Hylios](https://www.hylios.com/intelligence/imo-delays-shipping-decarbonization-rules-until-2027)
```

Three searches, then a brief with sources. That's the loop, going round three times and stopping when it had enough.

### Optional: run it with Docker

If you'd rather not install Python packages on your machine, here's a small `Dockerfile`:

```dockerfile
FROM python:3.12-slim
COPY requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt
ENV PYTHONUNBUFFERED=1
WORKDIR /agent
```

Build it, then run the agent inside it:

```bash
docker build -t research-agent .
docker run --rm --env-file .env -v "$PWD":/agent research-agent python research_agent.py
```

## When something goes wrong

| Problem | Fix |
| --- | --- |
| `KeyError: 'GEMINI_API_KEY'` or `'TAVILY_API_KEY'` | The `.env` file is missing, in the wrong folder, or the key name is misspelled. |
| `ModuleNotFoundError: No module named 'google'` | Activate the virtual environment, and run `pip install -r requirements.txt` again. |
| "model not found" | Model names change. Set `MODEL` at the top of the file to a current Gemini model from [the list of models](https://ai.google.dev/gemini-api/docs/models). |
| Server busy, or 503 errors | `ask()` already tries five times. Wait a minute and run it again. |
| It answers without searching | The model made a judgment call. Make the tool's description clearer, or ask about something clearly recent. |
| It searches many times | That's the loop working. The system instruction keeps it to about three searches. |

## The words, in one place

- **LLM (large language model):** a program trained on huge amounts of text that takes text in and gives text out.
- **Training:** the months long process of the model learning from that text.
- **Cutoff:** the date the training data stops. The model knows nothing after it.
- **Context:** any text you send along with your question, which the model can read and use.
- **API:** a way for one program to ask another service for something and get it back.
- **Tool:** an API with a label (a name and a description) the model can read.
- **Function call:** the "filled in form" the model writes when it wants a tool used.
- **App:** the code around the model that reads the form, runs the tool and sends the results back.
- **Agent:** a model with tools, run by an app in a loop until the job is done.
- **Tavily:** a search API made for AI agents, which gives back clean page text.
- **MCP (Model Context Protocol):** the standard way to plug lots of tools into AI apps. That's the next video.

## What's next

So, the recap: an agent is a reader who can only write notes, an app carrying them, a few helpers with labels, and a loop.

Every app plugging in its own tools by hand gets messy fast. The standard way to plug lots of tools into an AI app is called **MCP**, the Model Context Protocol, and that's the next video.

If something didn't click, or I got something wrong, tell me in the comments on YouTube. I'm learning this too.
