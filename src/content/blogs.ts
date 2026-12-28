import type { Collection } from "./types";

export const blogs: Collection = {
  path: "/blogs",
  title: "Blogs",
  intro: "Things I've written down.",
  description:
    "Blog posts by Somesh Kumar on software engineering, debugging, small tools and finishing side projects.",
  allLabel: "All posts",
  items: [
    {
      slug: "notebook-debugging",
      title: "The notebook that fixed my debugging",
      label: "Dec 2026",
      summary: "I started writing down what I expected before I ran anything.",
      image: "/images/blogs/notebook-debugging.jpg",
      imageAlt: "An open laptop beside a handwritten notebook on a wooden desk.",
      body: [
        "For years my debugging had one step: change something and see. When it stopped working, I had a pile of changes and no idea which of them mattered.",
        "Now I write one line before I run anything, saying what I think will happen. If I'm wrong, I've just found out where my understanding stops.",
        "I've filled two notebooks so far, and I've never gone back to read either.",
      ],
    },
    {
      slug: "latency-from-a-lake",
      title: "Latency, as seen from a lake",
      label: "Nov 2026",
      summary: "A weekend with no signal, and what it taught me about waiting.",
      image: "/images/blogs/latency-from-a-lake.jpg",
      imageAlt: "Snowy mountains reflected in a still lake under dark clouds.",
      body: [
        "The nearest bar of signal was a twenty minute walk away, so every message had a forty minute round trip.",
        "You get very good at putting everything you need into one request.",
      ],
    },
    {
      slug: "quiet-server",
      title: "Notes from a very quiet server",
      label: "Aug 2026",
      summary: "Three months of logs. Most of it was nothing, which was the point.",
      image: "/images/blogs/quiet-server.jpg",
      imageAlt: "A person in a hooded jacket looking out at a grey sea.",
      body: [
        "There is a small server in my cupboard. For three months I read its logs every Sunday.",
        "Most weeks nothing had happened. That turned out to be the best thing it could tell me.",
      ],
    },
    {
      slug: "the-long-table",
      title: "Working from the long table",
      label: "Mar 2026",
      summary: "One plug, and strong opinions about laptops.",
      image: "/images/blogs/the-long-table.jpg",
      imageAlt: "A long wooden café table with a coffee and a phone on it.",
      body: [
        "The best office I've had was a café with one plug socket and a sign asking people not to stay all day.",
        "I got more done in two hours there than in most afternoons at home.",
      ],
    },
    {
      slug: "small-tools",
      title: "Small tools, sharp edges",
      label: "Jan 2026",
      summary: "In defence of the forty-line script.",
      image: "/images/blogs/small-tools.jpg",
      imageAlt: "A desk with a leather notebook, a set square and a pen, beside an orange chair.",
      body: [
        "I have a script that renames files. It is forty lines long, it does one thing, and it has never been refactored.",
        "Every few months I think about improving it. Then I use it, and it works, and I go back to what I was doing.",
      ],
    },
    {
      slug: "the-end-of-the-pier",
      title: "The end of the pier",
      label: "Oct 2025",
      summary: "On finishing side projects, mostly.",
      image: "/images/blogs/the-end-of-the-pier.jpg",
      imageAlt: "A wooden pier reaching into a green lake, with mountains behind.",
      body: [
        "Most of my side projects stop about three planks short of the water. The interesting part is done, and what's left is the part other people would notice.",
        "This year I tried finishing one before starting the next. I managed it twice.",
      ],
    },
  ],
};
