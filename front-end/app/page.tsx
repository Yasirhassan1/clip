"use client"

import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
const [value, setValue] = useState("");


useEffect(() => {
  const fetchTexts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/");
     
       setValue(res.data.data[0]?.text || "");
    } catch (error) {
      console.error("Fetnch error", error);
    }
  };

  fetchTexts();
}, []);


  async function submit(data: FormData) {
    const text = data.get("text") as string;


    if (!text) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/text",
        { text },
        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      if (response.data.success) {
        alert("Saved: " + response.data.data.text);
      }
    } catch (error) {
      console.error("Axios error:", error);
      alert("Something went wrong");
    }
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form className="flex flex-col items-center justify-center w-full" action={submit}>
        <textarea onChange={(e) => setValue(e.target.value)} value={value} placeholder="Enter your text here" name="text" rows={6} id="" className="w-full max-w-md border border-zinc-300 rounded-md p-4 shadow-md"></textarea>
        <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer">Save</button>
      </form>
    </div>
  );
}
