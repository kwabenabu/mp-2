import { useEffect, useState } from "react";
import "./App.css";
import JokePreview from "./components/JokePreview";
import type { Joke } from "./type";

export default function App() {
  const [jokes, setJokes] = useState<Joke[]>([]);

  useEffect(() => {
    //https://www.freecodecamp.org/news/how-to-fetch-api-data-in-react-using-axios/?utm_source=chatgpt.com
    //same as lecture but usung fetch instead of axios 
    const fetchJokes = async () => {
      const res = await fetch("https://official-joke-api.appspot.com/random_ten");
      const data: Joke[] = await res.json();
      setJokes(data); 
    };

    void fetchJokes();
  }, []);

  return (
    <div>
      <h1>Daily Laughs</h1>
      <JokePreview data={jokes} />
    </div>
  );
}
