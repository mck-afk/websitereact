import React, { useContext } from "react";
import PostItNote from "./PostItNote";
import { motion } from "framer-motion";
import { NoteNavContext } from "../providers/NoteNavProvider";
import { image } from "framer-motion/client";

// Article data array
const articlesData = [
  {
    id: "articleWN-MFH",
    color: "orange",
    title: "Monstrous for Home",
    text: "publication with WhyNot",
    date: "23 November 2026",
    themes: ["homemaking", "capitalism", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/youth-leadership/unfiltered-thoughts-housing-social/#:~:text=Monstrous%20for%20Home",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleWN-TBTWM",
    color: "orange",
    title: "The Blue Tsunami Within Me",
    text: "publication with WhyNot",
    date: "23 November 2026",
    themes: ["politics", "capitalism", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/mental-wellbeing/unfiltered-thoughts-facing-the-future/#:~:text=The%20Blue%20Tsunami%20Within%20Me",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleWN-TMOF",
    color: "orange",
    title: "Three Mothers, One Future",
    text: "publication with WhyNot",
    date: "23 November 2026",
    themes: ["mother", "capitalism", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/mental-wellbeing/unfiltered-thoughts-facing-the-future/#:~:text=Three%20Mothers,%20One%20Future",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleWN-HYTYM",
    color: "orange",
    title: "Have You Thanked Your Mother?",
    text: "publication with WhyNot",
    date: "07 November 2026",
    themes: ["mother", "capitalism", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/have-you-thanked-your-mother/",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleATBC",
    color: "green",
    title: "After 'The Beginning Comes After the End'",
    text: "reflections on Rebecca Solnit's latest work",
    date: "20 September 2026",
    themes: ["literature", "feminism", "narrative"],
    redirectPath: "/Blog_ATBC",
    image: "https://storage.googleapis.com/circlesoft/document/photos/004/646/775/large_temp_img.jpg20260819-39-xot2b9?1787098217"
  },{
    id: "articleGZSA",
    color: "purple",
    title: "Why did Gen Z's play pretend as Secret Agents?",
    text: "longing to be acknowledged for bridging worlds",
    date: "20 September 2026",
    themes: ["gen z", "work", "astrology"],
    redirectPath: "/Blog_GZSA",
    image: ""
  },{
    id: "articleTUBC",
    color: "yellow",
    title: "Misdirected Longings for Body Literacy",
    text: "anorexia and bodybuilding come from the same wound",
    date: "19 September 2026",
    themes: ["body", "feminism", "capitalism"],
    redirectPath: "/Blog_TBUC"
  },{
    id: "articleALCT",
    color: "green",
    title: "The Carrier Bag during Cancer Season",
    text: "The Mother within the Moon, Food, Cocoon, Book, Cockatoo, Soothsaying, Room",
    date: "22 July 2026",
    themes: ["astrology", "technology", "mother"],
    redirectPath: "/Blog_ALCT",
  },{
    id: "articleHIWW",
    color: "pink",
    title: "History is Written by the Writers",
    text: "so write",
    date: "13 July 2026",
    themes: ["literature", "technology", "literacy"],
    redirectPath: "/Blog_HIWW",
  },{
    id: "articleRBSS",
    color: "yellow",
    title: "Guinness World Record Holder Sexualised Again",
    text: "Regressing Back to Smooth and Skinny",
    date: "10 July 2026",
    themes: ["feminism", "videogame", "body"],
    redirectPath: "/Blog_RBSS",
    image: "https://pbs.twimg.com/media/Eq14XSJVoAAYnAP.jpg"
  },{
    id: "articleWN-TPOW",
    color: "orange",
    title: "The Promise of Work",
    text: "publication with WhyNot",
    date: "07 July 2026",
    themes: ["work", "capitalism", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/youth-leadership/unfiltered-thoughts-future-of-work/#:~:text=The%20Promise%20of%20Work",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleWN-RHBC",
    color: "orange",
    title: "A Relationship to Hope when there’s Bread and Circuses",
    text: "publication with WhyNot",
    date: "21 June 2026",
    themes: ["hope", "change", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/youth-leadership/unfiltered-thoughts-hope/#:~:text=A%20Relationship%20to%20Hope%20When%20There's%20bread%20and%20circuses",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleWN-HIH",
    color: "orange",
    title: "Hope Is Here",
    text: "publication with WhyNot",
    date: "21 June 2026",
    themes: ["hope", "change", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/youth-leadership/unfiltered-thoughts-hope/#:~:text=Hope%20Is%20Here",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },
  {
    id: "articleWN-CTMBM",
    color: "orange",
    title: "Caring to Make Big Money",
    text: "publication with WhyNot",
    date: "08 June 2026",
    themes: ["economic", "family", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/community-connection/caring-to-make-big-money/",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleCOOR",
    color: "green",
    title: "cooperative reality",
    text: "a short story from a dream",
    date: "04 June 2026",
    themes: ["shortstory", "technology", "narrative"],
    redirectPath: "/Blog_COOR",
    image: ""
  },{
    id: "articleSPMA",
    color: "yellow",
    title: "imagination fight",
    text: "the normalisation of media consumption trains acceptance of disjointed narratives of reality",
    date: "27 May 2026",
    themes: ["technology", "capitalism", "narrative"],
    redirectPath: "/Blog_SPMA",
    image: ""
  },{
    id: "articleTRMR",
    color: "blue",
    title: "Tumblr Mother",
    text: "bringing back mummy blogging",
    date: "10 February 2026",
    themes: ["internet", "mother", "health"],
    redirectPath: "/Blog_TRMR",
    image: "https://64.media.tumblr.com/f3e9641d017c09807cec4551aaff036f/tumblr_inline_p6mjwiePKI1rnzqup_1280.pnj"
  },
  {
    id: "article26PS",
    color: "purple",
    title: "2026+ Predictions",
    text: "astrology & technology forecast",
    date: "13 January 2026",
    themes: ["astrology", "technology", "predictions"],
    redirectPath: "/Blog_26PS"
  },
  {
    id: "articleWN-DFD",
    color: "orange",
    title: "Dear Future Daughter",
    text: "publication with WhyNot",
    date: "01 December 2025",
    themes: ["capitalism", "mother", "external"],
    external: "true",
    redirectPath: "https://www.whynot.org.au/voice/community-connection/dear-future-what-would-you-say-if-the-future-was-listeningdear-future/#:~:text=Dear%20Future%20Daughter",
    image: "https://www.whynot.org.au/wp-content/uploads/2023/11/WN_Logo_NEW_Crop-2.png"
  },{
    id: "articleAICR",
    color: "blue",
    title: "Could AI coding assistants be privatising code repair?",
    text: "I wonder whose labour they are training on?",
    date: "10 November 2025",
    themes: ["coding", "technology", "work"],
    redirectPath: "/Blog_AICR"
  }, {
    id: "articleWITC",
    color: "pink",
    title: "Where's that Computer?",
    text: "She's right behind you - Hidden Figures (2016)",
    date: "01 November 2025",
    themes: ["feminism", "technology", "colophon"],
    redirectPath: "/Blog_WITC"
  },
  {
    id: "articleTGAC",
    color: "blue",
    title: "cyber goose on the digital commons",
    text: "till they go and steal it back",
    date: "20 October 2025",
    themes: ["capitalism", "technology", "literature"],
    redirectPath: "/Blog_TGAC",
    image: "http://www.thegoosesmother.com/sitebuildercontent/sitebuilderpictures/.pond/Maggiecomputer.jpg.w300h232.jpg"
  },
  {
    id: "articleBYDH",
    color: "green",
    title: "build your own digital home",
    text: "heal your relationship to the digital world",
    date: "25 September 2025",
    themes: ["internet", "technology", "homemaking"],
    redirectPath: "/Blog_BYDH"
  },
  {
    id: "articleWWWW",
    color: "blue",
    title: "the loom walked so computers could run",
    text: "world-wide word-weaving",
    date: "13 August 2025",
    themes: ["internet", "technology", "weaving"],
    redirectPath: "/Blog_WWWW",
    image: "images/why_have_diary.png"
  },
  {
    id: "articleFWFM",
    color: "yellow",
    title: "fifth wave feminism: motherwork",
    text: "motherwork is the root of all capital",
    date: "07 August 2025",
    themes: ["mother", "work", "feminism"],
    redirectPath: "/Blog_FWFM"
  },
  {
    id: "articleSCSJ",
    color: "yellow",
    title: "stem cells and spiritual journeys",
    text: "a brief overview of woman's life phases",
    date: "02 July 2025",
    themes: ["body", "spirit", "health"],
    redirectPath: "/Blog_SCSJ"
  }
];

// Utility to extract year from date string
const getYear = (date) => date.split(" ").pop();

const Articles = ({ filterTheme = null, filterYear = null, filterColor = null }) => {
  const { movingNoteId, handleNoteClick } = useContext(NoteNavContext);
  // Filter logic
  const filtered = articlesData.filter((a) => {
    const matchesTheme = !filterTheme || a.themes.includes(filterTheme);
    const matchesYear = !filterYear || getYear(a.date) === filterYear;
    const matchesColor = !filterColor || a.color === filterColor;
    return matchesTheme && matchesYear && matchesColor;
  });

  // Sort by date descending (latest first)
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", justifyContent: "center" }}>
      {sorted.map((article) => (
        <motion.div
          key={article.id}
          initial={{ x: 0, y: -50 }}
          animate={movingNoteId === article.id ? { x: typeof window !== 'undefined' ? window.innerWidth : 900, y: 600 } : { x: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          style={{ cursor: "pointer", margin: "auto", zIndex: 1000, position: "relative" }}
          whileHover={{ rotate: -5 }}
          onClick={() => handleNoteClick(article.id, article.redirectPath, article.external)}
        >
          <PostItNote
            id={article.id}
            className={`note ${article.color}`}
            title={article.title}
          >
            <p>{article.text}</p>
            <p className="articleMetadata">
              {article.date} | {article.themes.join(", ")}
            </p>
            <img src={article.image} style={{ maxWidth: "300px", maxHeight: "100px" }}/>
          </PostItNote>
        </motion.div>
      ))}
    </div>
  );
};

export default Articles;
